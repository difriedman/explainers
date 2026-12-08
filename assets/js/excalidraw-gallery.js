import { fetchScene, renderSceneSvg } from "./excalidraw-runtime.js";

const viewerPath = "diagram.html";
const gallery = document.querySelector(".readme-content");
const previews = [];
const pendingPreviews = [];
let renderingPreview = false;

const categories = Array.from(gallery.querySelectorAll("h3"))
  .map((heading) => {
    const table = heading.nextElementSibling;
    if (table?.tagName !== "TABLE") {
      return null;
    }

    const rows = Array.from(table.querySelectorAll("tbody tr"));
    const name = heading.textContent.trim();
    rows.forEach((row) => {
      row.dataset.searchText = `${name} ${row.textContent}`.toLocaleLowerCase();
    });

    return { heading, name, table, rows };
  })
  .filter(Boolean);

const totalDiagrams = categories.reduce(
  (count, category) => count + category.rows.length,
  0,
);

if (categories.length) {
  const toolbar = document.createElement("section");
  toolbar.className = "gallery-tools";
  toolbar.setAttribute("aria-label", "Find and filter explainers");

  const searchLabel = document.createElement("label");
  searchLabel.htmlFor = "diagram-search";
  searchLabel.textContent = "Search diagrams";

  const searchInput = document.createElement("input");
  searchInput.id = "diagram-search";
  searchInput.type = "search";
  searchInput.placeholder = "Search titles and descriptions";
  searchInput.autocomplete = "off";

  const filterGroup = document.createElement("div");
  filterGroup.className = "category-filters";
  filterGroup.setAttribute("role", "group");
  filterGroup.setAttribute("aria-label", "Filter by category");

  const resultCount = document.createElement("p");
  resultCount.className = "gallery-result-count";
  resultCount.setAttribute("role", "status");
  resultCount.setAttribute("aria-live", "polite");

  const emptyMessage = document.createElement("p");
  emptyMessage.className = "gallery-empty-state";
  emptyMessage.textContent = "No diagrams match your search.";
  emptyMessage.hidden = true;

  const filterButtons = [];
  let selectedCategory = "";

  function addFilterButton(label, category) {
    const button = document.createElement("button");
    button.className = "category-filter";
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(category === selectedCategory));
    button.addEventListener("click", () => {
      selectedCategory = category;
      filterButtons.forEach((filter) => {
        filter.button.setAttribute(
          "aria-pressed",
          String(filter.category === selectedCategory),
        );
      });
      updateResults();
    });
    filterGroup.append(button);
    filterButtons.push({ button, category });
  }

  function updateResults() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    for (const category of categories) {
      let categoryCount = 0;
      for (const row of category.rows) {
        const matchesCategory =
          !selectedCategory || selectedCategory === category.name;
        const matchesQuery =
          !query || row.dataset.searchText.includes(query);
        row.hidden = !(matchesCategory && matchesQuery);
        if (!row.hidden) {
          categoryCount += 1;
        }
      }

      category.heading.hidden = categoryCount === 0;
      category.table.hidden = categoryCount === 0;
      visibleCount += categoryCount;
    }

    resultCount.textContent = `Showing ${visibleCount} of ${totalDiagrams} diagrams`;
    emptyMessage.hidden = visibleCount > 0;
  }

  addFilterButton("All categories", "");
  categories.forEach((category) => addFilterButton(category.name, category.name));
  searchInput.addEventListener("input", updateResults);

  const searchField = document.createElement("div");
  searchField.className = "gallery-search";
  searchField.append(searchLabel, searchInput);

  toolbar.append(searchField, filterGroup, resultCount, emptyMessage);
  gallery.insertBefore(toolbar, categories[0].heading);
  updateResults();
}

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
