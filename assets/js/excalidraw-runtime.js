const EXCALIDRAW_MODULE =
  "https://esm.sh/@excalidraw/excalidraw@0.18.0/dist/dev/index.js?external=react,react-dom";
const EXCALIDRAW_ASSET_PATH =
  "https://esm.sh/@excalidraw/excalidraw@0.18.0/dist/prod/";

let excalidrawPromise;

export function loadExcalidraw() {
  window.EXCALIDRAW_ASSET_PATH = EXCALIDRAW_ASSET_PATH;
  excalidrawPromise ??= import(EXCALIDRAW_MODULE);
  return excalidrawPromise;
}

export function getSceneUrl(value) {
  const sceneUrl = new URL(value, document.baseURI);
  const diagramsPath = new URL("diagrams/", document.baseURI).pathname;

  if (
    sceneUrl.origin !== window.location.origin ||
    !sceneUrl.pathname.startsWith(diagramsPath) ||
    !sceneUrl.pathname.endsWith(".excalidraw")
  ) {
    throw new Error("Diagram source must be an .excalidraw file in the diagrams folder.");
  }

  return sceneUrl;
}

export async function fetchScene(value) {
  const sceneUrl = getSceneUrl(value);
  const response = await fetch(sceneUrl.href, { credentials: "same-origin" });

  if (!response.ok) {
    throw new Error(`Diagram source could not be loaded (${response.status}).`);
  }

  const scene = await response.json();
  if (!Array.isArray(scene.elements)) {
    throw new Error("Diagram source is not a valid Excalidraw scene.");
  }

  return { sceneUrl, scene };
}

export async function renderSceneSvg(scene) {
  const { exportToSvg } = await loadExcalidraw();
  return exportToSvg({
    elements: scene.elements,
    appState: {
      ...scene.appState,
      exportBackground: true,
      exportWithDarkMode: false,
    },
    files: scene.files ?? {},
    exportPadding: 8,
  });
}
