# Input → Process → Output (IPO) Specifications

Repeatable workflows for maintaining `liuhj.org` and authoring standardized wet-lab protocols.

---

## Workflow 1: Add or Update a Wet-Lab Protocol

### Input
- User-provided draft protocol (PDF, Word doc, markdown, or pasted notes).
- Optional target section category (`Buffers & Recipes`, `Core Benchwork`, `Molecular Engineering`, `Chromatin & 3D Genome`, `RNA & Single-Cell Assays`, `Cell Culture & Imaging`).
- Optional revision tag (e.g., `rev.1.2`), updated date, and catalog preferences.

### Process
1. **Extract & verify**:
   - Read every page (text + rendered page images) to catch tables, colored highlights, hazards, chemical formulas, `or` substitutes, and diagrams.
   - Check molarities, dilutions, weights, and `rcf` vs `rpm`. Resolve clear draft typos cleanly (no `corrected` / `adjusted` badges).
   - Verify reagent catalog numbers against official vendor listings when requested.
2. **Author `protocols/<slug>.html`**:
   - Use simplified header (`Hongjiang Liu` + `Protocols` subtitle, single `← Home` button, theme toggle — no homepage nav links).
   - Include `rev.X.Y`, `Updated MMM D, YYYY`, `OVERALL TIMING ...` (for wet-lab protocols; omit on pure reference/guide cards), and `Reset checks` / `PDF` (`target="_blank" rel="noopener"`, document icon, no `Print` button) actions.
   - For multi-section protocols, place navigation links in a sticky left-side `ON THIS PAGE` sidebar (`.proto-layout` → `<aside class="proto-sidebar">` inside `.proto-container.has-sidebar`, **after** `<header class="proto-header">`).
   - Separate **Reagents & Buffers** and **Protocol** with `.proto-part-divider` (use `page-break-print` before `Protocol` on multi-page docs).
   - List every reagent individually in a unified `<ul class="reagent-list">` (never a 3-column table; reserve `.proto-table` for stoichiometric recipes, oligo lists, and structured comparison/compatibility tables; never merge multiple reagents on one line). Use:
     - Interactive checkboxes (`.proto-check`)
     - Canonical naming: `<Name> (<Conc.>, pH <X>)<sub class="state">(s|l|aq)</sub>` in `Reagents` lists and inline prose (e.g., `Tris-HCl (1 M, pH 7.8)(aq)`, `EDTA (0.5 M, pH 8.0)(aq)`) — keep identical across all protocol pages; omit redundant stock conc. in recipe table rows when a `Stock` column exists (keep `(pH <X>)` where relevant to disambiguate).
     - Concise catalog format: `(Vendor, Catalog#)` (e.g., `(Invitrogen, 15568025)`, `(Sigma-Aldrich, C7631 / C8027)`), never `cat. no.`, never fabricated.
     - Subscript physical states (`<sub class="state">(s)</sub>`, `<sub class="state">(l)</sub>`, `<sub class="state">(aq)</sub>`) placed **after** concentration/pH parentheticals.
     - Alternative rows with `.has-alt`, `.reagent-main`, `.reagent-alt` (`or ☐` with independent checkbox).
     - Per-reagent role, prep tip, or disposal notes directly underneath each reagent via `<p class="reagent-note">` rather than pooling them in `Notes`.
     - SDS-verified safety tags (`.opt-badge.warn`) + concentration-aware GHS diamonds (`protocols/assets/ghs/ghs0*.svg`) + RDKit/PubChem-verified 2D structures (`protocols/assets/chem/*.svg`; see Workflow 7).
     - Standardized purple storage tags (`<span class="storage-tag">Store at RT / 4 °C / −20 °C / −80 °C</span>`; always `RT`, never `R.T.`).
   - Put each buffer in its own standalone `<section class="recipe-card">` with optional `data-scale-group` / `data-rxn-group` live calculators; standalone 5-col and 6-col buffer recipe tables share fixed column widths (`protocol.css`) so `Reagent`, `Final Conc.`, `Stock`, and `for <vol>` align vertically across every buffer card.
   - Format steps with crimson colon-terminated lead-ins (`.step-key`), callout boxes **without** colored left borders using CSS geometric `::before` markers (`.pause-box` purple square `■`, `.qc-box` green dot `●`, `.critical-box` red triangle `▲` — never duplicate manual symbols inside `<strong>`), single flush solid-framed inline mini buffer tables (`.inline-recipe-fit` / `.mini-table-wrap`), `.premix-table` pooled mixes with soft steel-blue bands, and 4-column continuous solid-grid PCR tables (`.cycler-wrap` / `.cycler-table`, `td[rowspan]` vertically centered, left-aligned steel-blue `Purpose`). Hide interactive web calculators (`display: none !important`) in `@media print`.
   - End with `References & Acknowledgment` (rednote notes keep post date and omit IP province/location; never commit watermarked third-party photos) and footer nav links.
3. **Register in shared catalog (`protocols/catalog.js`)**:
   - Add or update the entry in the matching category's `available` array (`{ label, title, file, pdf, rev, updated, meta, summary, tags }`). Do **not** list upcoming/placeholder protocols. Both the homepage (`app.js`) and the searchable archive (`protocols/index.html`) read automatically from `protocols/catalog.js`.
   - Bump `protocols/catalog.js?v=YYYYMMDD-N` in `index.html` and `protocols/index.html`, and update `README.md` protocol table/counts when adding a page.
   - Set protocol breadcrumb (`← Back to Protocols`) and footer back-links (`Back to Protocols →` / `All Protocols →`) to `index.html`, and include the standard `<footer class="site-footer">` with `liuhj.org`.
4. **Export printable PDF**:
   - Locally (macOS Chrome): render `files/protocols/<Name>.pdf` via headless Chrome (`--headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf=...`) against a local HTTP server. In CI (Playwright): `scripts/build_pdfs.py` renders all unique `../files/protocols/*.pdf` links using `prefer_css_page_size=True, print_background=True`, and `scripts/test_site.py` validates regressions (`chromium` check).
   - Ensure `.proto-sidebar` and interactive web calculators are hidden in print and `html[data-theme="dark"]` is overridden inside `@media print`.
5. **Visual QA**:
   - Inspect every PDF page image for orphan headings, split reagent cards, blank cover pages, dark-mode bleed, or clipped tables.
   - Verify desktop (`1280px`) and mobile (`360px` / `390px`) layouts in headless Chrome (`scrollWidth === innerWidth`).

### Output
- `protocols/<slug>.html`
- `files/protocols/<Name>.pdf`
- Updated `protocols/catalog.js` (+ bumped `?v=` in `index.html` and `protocols/index.html`; `README.md` counts updated if new page)
- Updated feature-branch PR on GitHub with concise summary (do not merge without user approval).

---

## Workflow 2: Shared Style / Script Update & Cache Busting

### Input
- Requested CSS/JS change affecting shared navigation (`section-nav.js`), the homepage (`styles.css`, `app.js`) or protocol pages (`protocols/protocol.css`, `protocols/protocol.js`).

### Process
1. Edit the shared CSS/JS file(s) keeping light mode, dark mode (`html[data-theme="dark"]`), responsive breakpoints (`<=1024px`, `<=720px`, `<=640px`), and `@media print` consistent.
2. Bump `?v=YYYYMMDD-N` query string in every HTML file referencing the modified asset.
3. Regenerate all affected `files/protocols/*.pdf`.
4. Verify desktop + mobile screenshots and inspect affected PDF pages.

### Output
- Updated shared asset(s), referencing HTML files, regenerated PDFs, and PR commit.

---

## Workflow 3: How-To & Guide Pages

### Input
- Author workflow notes, formatting standards, or lab conventions.

### Process
1. Author standalone page under `protocols/<guide-slug>.html` using the same simplified `Protocols` header, sticky left TOC sidebar, compact `PDF` metadata pill (`target="_blank" rel="noopener"`), and light/dark/print parity.
2. Add a card inside the standalone `#how-to` section (`HOW-TO & GUIDES`, 2-column `.howto-grid`) located directly above the `Happy to share protocols` reachout card on `index.html`.
3. Export `files/protocols/<Guide_Name>.pdf` and verify pagination.

### Output
- `protocols/<guide-slug>.html`, `files/protocols/<Guide_Name>.pdf`, updated `index.html`, and PR commit.

---

## Workflow 4: Local Word (`.docx`) Export (Optional, Offline Only)

### Input
- Completed protocol data requested as an editable Word document.

### Process
1. Generate `.docx` locally in a scratch directory using pure Python OOXML (`zipfile` + `xml.etree.ElementTree`, avoiding raw unescaped XML strings).
2. Validate ZIP integrity (`zipfile.testzip()`), XML parsing (`ET.fromstring`), and plain-text extraction (`textutil -convert txt -stdout`) to verify zero leaked tags.
3. Deliver the local `.docx` path without committing it to the public repository unless asked.

### Output
- Validated local `<Protocol_Name>.docx` file.

---

## Workflow 5: Release & Deployment

### Input
- Verified local preview changes + user instruction to create/update PR or `merge`.

### Process
1. Commit changes to a feature branch (e.g., via `gh api` git blobs/trees/commits/refs when `git push` is unavailable) and open or update the PR with a bulleted summary.
2. Wait for explicit user confirmation (`merge`) before merging to `master`.
3. After merge, GitHub Pages deploys `master` to `https://liuhj.org` (with `www.liuhj.org` and legacy `cv.greysea.cc` returning HTTP 301 via Cloudflare Redirect Rules).

### Output
- Live site updated on `https://liuhj.org` with cache-busted assets.

---

## Workflow 6: Inline Vector SVG Protocol Schematics

### Input
- Key chemical reaction mechanism, physical separation step, or multi-stage wet-lab workflow to illustrate inside a protocol page (e.g., `nucleic-acid-decontaminant.html`, `phenol-chloroform.html`, `dna-fish.html`).

### Process
1. **Self-contained inline `<svg>`**: Place inside `<figure>` with an accessible `role="img"`, `<title>`, `<desc>`, and `<figcaption>` (`Figure N | ...`). Define scoped CSS custom properties inside the protocol page's `<style>` block (avoid editing shared `protocol.css` unless reused across many pages).
2. **Theme & print parity**: Provide light-mode defaults, `html[data-theme="dark"]` overrides, and explicit `@media print` light-on-white resets (with `overflow: visible` and `min-width: 0`). Use `max-height` in `@media print` if needed so the figure preserves a clean target PDF page count without orphan trailing pages.
3. **Drawing hygiene & scientific accuracy**:
   - Use 3–4 clear horizontal stages with `mono-svg` headers and broken vertical dashed dividers (gapped cleanly around transition arrows and labels) for workflows; for **multi-step chemical syntheses**, prefer **stacked balanced chemical reaction equations** (`⟶` / `⇄`, atom-balanced byproducts) over cramped horizontal cartoons.
   - Draw closed microcentrifuge tubes (no stray floating diagonal cap lines), evenly dispersed emulsion droplets (not wall-bouncing arcs), pellets/liquid layers strictly inside `<clipPath>`, unified exact Bézier-clipped dsDNA double helices (no protruding base-pair rungs), clean two-tone red/slate **`N` / `S` bar magnets** (no curved wave arcs or `"MAG"` text), **epoxide `O` at the top apex** (never colliding with incoming bonds), and **`-OH` on independent vertical stems**. Always leave visible gaps between circles, bonds, boxes, and text labels. Label qualitative curves explicitly as `"schematic"` (and extended regimes as `"extrapolated schematic"`) — never invent quantitative data.
   - Add compact inline mini SVGs beside dense procedure steps (wrapping `.table-wrap` in the same flush solid outer border) or volume/QC flow strips where they replace walls of text.
   - Include a standalone comparison table as its own `<section class="recipe-card" id="comparison">` (and TOC entry) when benchmarking against commercial reagents.
4. **Visual QA & page-count parity**:
   - Re-export the protocol PDF via headless Chrome and confirm the page count matches the target (tune `@media print` `max-height` / `#reagents` spacing if a figure or structure pushes an orphan trailing page).
   - Inspect every diagram page at `high` resolution for zero text-line collisions, crisp clipping, and balanced page breaks. Check dark-mode contrast as well.

### Output
- Updated `protocols/<slug>.html` (with TOC link when standalone section) and regenerated `files/protocols/<Name>.pdf`.

---

## Workflow 7: SDS-Verified GHS Pictograms & RDKit 2D Chemical Structures

### Input
- Reagent checklist items across `protocols/*.html` that carry chemical hazards or benefit from a compact 2D skeletal structure.

### Process
1. **Verify GHS classifications per vendor SDS**:
   - Check the exact catalog number and **concentration** (never put `GHS05` meant for neat/10% stocks onto dilute working solutions such as `0.2% Triton X-100`).
   - Pair concise `.opt-badge.warn` text pills with matching reusable diamond icons under `protocols/assets/ghs/` (`ghs02.svg` Flame, `ghs03.svg` Oxidizer, `ghs05.svg` Corrosion, `ghs06.svg` Acute Toxicity, `ghs07.svg` Irritant/Harmful/Sensitizer, `ghs08.svg` Health Hazard, `ghs09.svg` Environmental Hazard) wrapped in `<span class="ghs-strip">` with descriptive `alt` and `title` tooltips listing key H-codes.
2. **Generate verified 2D structure SVGs (PubChem + RDKit)**:
   - Resolve exact CIDs and isomeric `SMILES` via the `pubchem-database` skill (`uv run scripts/pubchem_api.py`, respecting rate limits and PubChem citation guidelines). Never guess stereocenters or draw chiral sugars from memory.
   - Render transparent vector SVGs via `rdkit-general` (`uv run scripts/draw_molecules.py --transparent --output protocols/assets/chem/<name>.svg`) and embed inside `<div class="reagent-row"><div class="reagent-info">…</div><div class="reagent-visuals"><span class="chem-struct [chem-struct-sm]">…</span></div></div>` (pairs use `.chem-struct-pair` + `.chem-struct-caption`).
   - Keep `.reagent-row { align-items: flex-start; }` and `.reagent-visuals { align-self: center; }` so checkboxes stay flush with the bold reagent title, while `.chem-struct` uses a white rounded backing in dark mode and transparent backing in light/print mode.
3. **Verify & ship**:
   - Confirm zero missing `assets/` references, regenerate affected `files/protocols/*.pdf`, verify page counts stay balanced, and visually check checkbox alignment and SVG legibility at `medium`/`high` resolution.
      - Clean up temporary PubChem/RDKit scratch folders (keep `.licenses/` outside the repo; cite PubChem CIDs and PUG REST/citation URLs in the PR summary or caption) and bump `protocol.css?v=YYYYMMDD-N` whenever shared CSS changes.
   - `scripts/build_pdfs.py` and `scripts/test_site.py` must skip `protocols/index.html` when enumerating standalone protocol pages for PDF export and `.proto-toc` navigation tests.
- Run a whole-site consistency audit before opening/updating a PR: uniform `?v=` query strings across all HTML files, `<footer class="site-footer">` on every protocol page, `°C` spacing (`4 °C`, `25 °C`, `−20 °C`), zero `R.T.` / `cat. no.` / `/agent/` public links, valid `assets/` paths, and matching `README.md` counts.

---

## Workflow 8: Protocols Archive (`/protocols/`) & Catalog Sync

### Input
- New/updated protocol entry, revised version date, summary, tags, or category change.

### Process
1. Update `protocols/catalog.js` (`window.PROTOCOLS_CATALOG` for wet-lab protocols; keep writing/how-to guides in `window.HOWTO_GUIDES` and on homepage `#how-to`, **outside** `protocols/index.html`). Do not duplicate protocol entries inside `app.js` or `protocols/index.html`.
2. Keep `protocols/index.html` minimal and scannable (**one clean line per protocol** in `.archive-list` / `.archive-row`: title, `rev.X.Y`, updated date, `Open →`, `PDF` — omit verbose summaries and meta chips on the row, keeping search `tags` in `protocols/catalog.js` and showing a small `Tag:` hint only on search matches). Keep homepage category descriptions concise 1-liners and cards non-clickable (only individual protocol chips and the primary red `All protocols →` button navigate). Verify each category retains a unique URL-safe `slug` matching archive section IDs (`<section id="<slug>">`).
3. Verify `protocols/index.html` search (title, summary, tags), category filter pills, empty-state reset, `#slug` deep links, light/dark themes, and `360px` mobile width (`scrollWidth <= innerWidth`).
4. Bump `protocols/catalog.js?v=YYYYMMDD-N` across both `index.html` and `protocols/index.html`.

### Output
- Synced homepage `#protocols` grid + `/protocols/` searchable archive backed by `protocols/catalog.js`.

### Output
- `protocols/assets/ghs/*.svg`, `protocols/assets/chem/*.svg`, updated `protocols/*.html` & `files/protocols/*.pdf`, and PR commit.
