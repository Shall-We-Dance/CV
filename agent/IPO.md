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
   - Include `rev.X.Y`, `Updated MMM D, YYYY`, `OVERALL TIMING ...`, and `Reset checks` / `PDF` (`target="_blank" rel="noopener"`, document icon, no `Print` button) actions.
   - For multi-section protocols, place navigation links in a sticky left-side `ON THIS PAGE` sidebar (`.proto-layout` → `<aside class="proto-sidebar">` inside `.proto-container.has-sidebar`, **after** `<header class="proto-header">`).
   - Separate **Reagents & Buffers** and **Protocol** with `.proto-part-divider` (use `page-break-print` before `Protocol` on multi-page docs).
   - List every reagent individually (never merge multiple reagents on one line). Use:
     - Interactive checkboxes (`.proto-check`)
     - Canonical naming: `<Name> (<Conc.>, pH <X>)<sub class="state">(s|l|aq)</sub>` (e.g., `Tris-HCl (1 M, pH 7.8)(aq)`, `EDTA (0.5 M, pH 8.0)(aq)`) — keep identical across all protocol pages; omit redundant stock conc. in recipe table component names when `Stock` / `Final Conc.` columns exist (`Tris-HCl (pH 8.0)(aq)`).
     - Concise catalog format: `(Vendor, Catalog#)` (e.g., `(Invitrogen, 15568025)`, `(Sigma-Aldrich, C7631 / C8027)`), never `cat. no.`.
     - Subscript physical states (`<sub class="state">(s)</sub>`, `<sub class="state">(l)</sub>`, `<sub class="state">(aq)</sub>`) placed **after** concentration/pH parentheticals.
     - Alternative rows with `.has-alt`, `.reagent-main`, `.reagent-alt` (`or ☐` with independent checkbox)
     - Standardized purple storage tags (`<span class="storage-tag">Store at RT / 4 °C / −20 °C / −80 °C</span>`; always `RT`, never `R.T.`)
   - Put each buffer in its own standalone `<section class="recipe-card">` with optional `data-scale-group` / `data-rxn-group` live calculators.
   - Format steps with crimson colon-terminated lead-ins (`.step-key`), callout boxes **without** colored left borders using CSS geometric `::before` markers (`.pause-box` purple square `■`, `.qc-box` green dot `●`, `.critical-box` red triangle `▲` — never duplicate manual symbols inside `<strong>`), left-aligned compact inline mini buffer tables (`.inline-recipe-fit` / `.mini-table-wrap`), and left-aligned PCR tables (`.cycler-wrap`, `td[rowspan]` vertically centered).
   - End with `References & Acknowledgment` and footer nav links.
3. **Promote on homepage (`app.js`)**:
   - Move the protocol link into the matching category's `available` array (`{ label: '<Name> →', href: 'protocols/<slug>.html' }`) and update `upcoming` chips (`availCount` updates automatically).
   - Bump `app.js?v=YYYYMMDD-N` in `index.html`.
4. **Export printable PDF**:
   - Render `files/protocols/<Name>.pdf` via headless Chrome (`--headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf=...`) against a local HTTP server.
   - Ensure `.proto-sidebar` is hidden in print and `html[data-theme="dark"]` is overridden inside `@media print`.
5. **Visual QA**:
   - Inspect every PDF page image for orphan headings, split reagent cards, blank cover pages, dark-mode bleed, or clipped tables.
   - Verify desktop (`1280px`) and mobile (`360px` / `390px`) layouts in headless Chrome (`scrollWidth === innerWidth`).

### Output
- `protocols/<slug>.html`
- `files/protocols/<Name>.pdf`
- Updated `app.js` (+ bumped `?v=` in `index.html`)
- Updated feature-branch PR on GitHub with concise summary (do not merge without user approval).

---

## Workflow 2: Shared Style / Script Update & Cache Busting

### Input
- Requested CSS/JS change affecting homepage (`styles.css`, `app.js`) or protocol pages (`protocols/protocol.css`, `protocols/protocol.js`).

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
   - Use 3–4 clear horizontal stages with `mono-svg` headers and broken vertical dashed dividers (gapped cleanly around transition arrows and labels).
   - Draw closed microcentrifuge tubes (no stray floating diagonal cap lines). Represent emulsions with evenly dispersed droplets (not wall-bouncing arcs), and place pellets/liquid layers strictly inside `<clipPath>` so nothing clips past the outer tube wall.
   - Preserve exact chemical/biological conventions (e.g., real concentrations/pH, antiparallel `5′`/`3′` oligo orientation, hydrogen-bond pairing ticks, distinct fluorophore puncta colors).
   - Include a standalone comparison table as its own `<section class="recipe-card" id="comparison">` (and TOC entry) when benchmarking against commercial reagents.
4. **Visual QA**:
   - Re-export the protocol PDF via headless Chrome and inspect the diagram page(s) at `high` resolution for zero text-line collisions, crisp clipping, and balanced page breaks. Check dark-mode contrast as well.

### Output
- Updated `protocols/<slug>.html` (with TOC link when standalone section) and regenerated `files/protocols/<Name>.pdf`.
