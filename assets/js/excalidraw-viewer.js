import React from "react";
import { createRoot } from "react-dom/client";
import { fetchScene, loadExcalidraw } from "./excalidraw-runtime.js";

const titleElement = document.querySelector("#diagram-title");
const statusElement = document.querySelector("#viewer-status");
const sourceLink = document.querySelector("#diagram-source");
const shareButton = document.querySelector("#copy-diagram-link");
const shareStatus = document.querySelector("#share-status");
const file = new URLSearchParams(window.location.search).get("file");
let shareStatusTimeout;

shareButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    shareStatus.textContent = "Viewer link copied to clipboard.";
  } catch (error) {
    console.error("Could not copy the viewer link.", error);
    shareStatus.textContent =
      "Could not copy the link. Copy it from your browser's address bar.";
  }

  shareStatus.hidden = false;
  window.clearTimeout(shareStatusTimeout);
  shareStatusTimeout = window.setTimeout(() => {
    shareStatus.hidden = true;
  }, 4000);
});

function showError(error) {
  console.error("Could not load the Excalidraw viewer.", error);
  statusElement.textContent = sourceLink.hasAttribute("href")
    ? "This diagram could not be loaded. Check your connection and try again, or download the source file."
    : "Choose a diagram from the gallery to open it here.";
  statusElement.setAttribute("role", "alert");
}

async function startViewer() {
  try {
    if (!file) {
      throw new Error("No diagram source was provided.");
    }

    const { scene, sceneUrl } = await fetchScene(file);
    const filename = decodeURIComponent(sceneUrl.pathname.split("/").pop());
    const title = filename.replace(/\.excalidraw$/i, "");
    titleElement.textContent = title;
    document.title = `${title} | Explainers`;
    sourceLink.href = sceneUrl.href;
    sourceLink.download = filename;
    sourceLink.hidden = false;
    shareButton.hidden = false;

    const { Excalidraw } = await loadExcalidraw();
    const root = createRoot(document.querySelector("#excalidraw-root"));
    const appState = { openSidebar: null };
    if (typeof scene.appState?.viewBackgroundColor === "string") {
      appState.viewBackgroundColor = scene.appState.viewBackgroundColor;
    }

    root.render(
      React.createElement(Excalidraw, {
        initialData: {
          elements: scene.elements,
          appState,
          files: scene.files ?? {},
        },
        viewModeEnabled: true,
        zenModeEnabled: true,
        excalidrawAPI: (api) => {
          requestAnimationFrame(() => {
            api.scrollToContent(undefined, {
              fitToViewport: true,
              animate: false,
            });
          });
        },
      }),
    );
    statusElement.hidden = true;
  } catch (error) {
    showError(error);
  }
}

startViewer();
