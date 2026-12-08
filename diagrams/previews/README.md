# Diagram previews

PNG fallbacks for the top-level [README](../../README.md), which GitHub displays outside the published site. The published gallery renders previews and full-size diagrams directly from each `.excalidraw` source, so updating a diagram does not require exporting a PNG for the site.

## Export conventions

- **Format:** PNG (transparent background OK; white background preferred for embeddability).
- **Scale:** 2x (for crisp rendering on Hi-DPI displays).
- **Filename:** identical to the source file but with a `.png` extension.
  - e.g. `Fabric overview.excalidraw` → `Fabric overview.png`

## How to export

1. Open the `.excalidraw` file at [excalidraw.com](https://excalidraw.com/) (File → Open) or in the Excalidraw VS Code extension.
2. **Export image** (top-left menu) → PNG, scale 2x, background ✅.
3. Save into this folder using the matching name.

To refresh the GitHub README preview after updating a source diagram, optionally re-export its PNG using the steps above. The published gallery does not depend on these exports.
