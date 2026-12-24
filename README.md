# liuhj.org

Personal academic website of **Hongjiang Liu** (Ph.D. candidate in BMCB, Cornell University).

Built as a lightweight, zero-build static site (HTML, CSS, vanilla JS) served directly on GitHub Pages via `.nojekyll` and custom domain `liuhj.org`.

## Features

- **Editorial minimal layout** with light/dark theme toggle (persisted in `localStorage`) and custom `HL` SVG favicon.
- **Publications** defaulting to selected work (`ONT-LibQC`), with filter pills (`Selected`, `All`, `First Author`, `Journal`), DOI/PMID links, and one-click BibTeX/citation copy.
- **Software & Pipelines** cards highlighting reproducible Snakemake workflows, web dashboards, and utilities.
- **Wet Lab & Protocols** organized into 6 categories, with 6 interactive standalone pages (`protocols/*.html`) featuring reagent checklists, batch volume scalers, live calculators (ethanol precipitation, Gibson reaction setup, SDS-PAGE gel), and direct vector PDF downloads.
- **Pure vector SVG university seals** with native light and dark variants (no white boxes, no raster blur).
- **Direct PDF downloads** for CV and protocols (`files/`), plus polished `@media print` stylesheets.

## Updating Content

- **Profile, bio, links**: Edit `index.html`.
- **Publications, software, protocols index, education, experience, awards, teaching, conferences, skills**: Edit the structured arrays at the top of `app.js`.
- **CV PDF**: Replace `files/Hongjiang_Liu_CV.pdf` with your own compiled PDF, or edit `cv-pdf.html` and regenerate via `scripts/build_pdfs.sh`.
- **Protocol pages**: Edit files under `protocols/` and run `scripts/build_pdfs.sh` (requires Google Chrome on macOS) to regenerate protocol PDFs under `files/protocols/`.
- **Cache busting**: Bump `?v=YYYYMMDD-N` on `styles.css`, `app.js`, `protocol.css`, and `protocol.js` links whenever updating CSS/JS so Cloudflare and browsers fetch the fresh version immediately.

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.
