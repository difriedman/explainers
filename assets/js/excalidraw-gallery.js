import { fetchScene, renderSceneSvg } from "./excalidraw-runtime.js";

const viewerPath = "diagram.html";
const previews = [];
const pendingPreviews = [];
let renderingPreview = false;

for (const row of document.querySelectorAll(".readme-content tbody tr")) {
  const previewLink = row.querySelector("td:first-child a");
  const image = previewLink?.querySelector("img");
  const sourceLink = row.querySelector('a[href$=".excalidraw"]');

  if (!previewLink || !image || !sourceLink) {
    continue;
  }

  const sourceUrl = new URL(sourceLink.href, document.baseURI);
  const viewerUrl = new URL(viewerPath, document.baseURI);
  viewerUrl.searchParams.set("file", sourceUrl.href);

  const titleLink = row.querySelector("td:nth-child(2) a");
  const title = titleLink?.textContent.trim() || image.alt || "Diagram";
  const preview = document.createElement("div");
  preview.className = "excalidraw-preview";
  preview.setAttribute("role", "img");
  preview.setAttribute("aria-label", `${title} preview`);
  preview.setAttribute("aria-busy", "true");
  preview.dataset.source = sourceUrl.href;
  preview.dataset.fallback = previewLink.href;
  image.removeAttribute("src");
  previewLink.replaceChildren(preview);

  previewLink.href = viewerUrl.href;
  previewLink.setAttribute("aria-label", `View ${title}`);
  if (titleLink) {
    titleLink.href = viewerUrl.href;
  }

  const sourceDownload = document.createElement("a");
  sourceDownload.className = "diagram-source-link";
  sourceDownload.href = sourceUrl.href;
  sourceDownload.download = sourceUrl.pathname.split("/").pop();
  sourceDownload.textContent = "Download source";
  row.querySelector("td:nth-child(3)")?.append(" ", sourceDownload);

  previews.push(preview);
}

function showFallback(preview, error) {
  console.error(`Could not render ${preview.dataset.source}`, error);

  const image = document.createElement("img");
  image.src = preview.dataset.fallback;
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
  image.onerror = () => {
    const message = document.createElement("span");
    message.className = "diagram-preview-error";
    message.textContent = "Preview unavailable";
    preview.replaceChildren(message);
  };
  preview.replaceChildren(image);
  preview.setAttribute("aria-busy", "false");
}

async function renderPreview(preview) {
  try {
    const { scene } = await fetchScene(preview.dataset.source);
    const svg = await renderSceneSvg(scene);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    preview.replaceChildren(svg);
    preview.setAttribute("aria-busy", "false");
  } catch (error) {
    showFallback(preview, error);
  }
}

async function renderPendingPreviews() {
  if (renderingPreview) {
    return;
  }

  renderingPreview = true;
  while (pendingPreviews.length) {
    await renderPreview(pendingPreviews.shift());
  }
  renderingPreview = false;
}

function enqueuePreview(preview) {
  pendingPreviews.push(preview);
  renderPendingPreviews();
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          enqueuePreview(entry.target);
        }
      }
    },
    { rootMargin: "100px" },
  );

  previews.forEach((preview) => observer.observe(preview));
} else {
  previews.forEach(enqueuePreview);
}
