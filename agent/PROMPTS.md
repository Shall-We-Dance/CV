# Reusable English Prompts for Future Agents

Copy and adapt these prompts when delegating maintenance or new protocol work on `Shall-We-Dance/CV`.

---

## Prompt 1 — Add a New Wet-Lab Protocol from a PDF

```text
Add the attached wet-lab protocol PDF to the website under "<Category>" as `protocols/<slug>.html` (and export `files/protocols/<Name>.pdf`).

Follow all repository protocol conventions strictly:
1. Header: Use `.proto-site-header` keeping `Hongjiang Liu` + `Protocols` subtitle (visible on mobile too) with a single `← Home` button and theme toggle. Do not include the homepage section nav links.
2. Metadata: Include eyebrow, title, `rev.X.Y`, `Updated MMM D, YYYY`, `OVERALL TIMING`, and `Reset checks` / `PDF` (`target="_blank" rel="noopener"`, document icon, no `Print` button) actions.
3. Navigation: Place section links in a sticky left-side `ON THIS PAGE` sidebar (`.proto-layout` → `<aside class="proto-sidebar">` inside `.proto-container.has-sidebar`, placed AFTER `<header class="proto-header">`). It must collapse into a dropdown on `<=1024px` and hide in print.
4. Structure: Separate `Reagents & Buffers` and `Protocol` with `.proto-part-divider` (use `page-break-print` before `Protocol` on multi-page docs). Keep every buffer as its own standalone `<section class="recipe-card">` with interactive `data-scale-group` / `data-rxn-group` calculators where useful.
5. Reagents:
   - Format every standalone `Reagents` section as `<ul class="reagent-list">` (never a 3-column table; keep `.proto-table` for stoichiometric recipes and oligo lists).
   - List every reagent on its own row with an interactive `.proto-check` checkbox (never combine multiple reagents on one line).
   - Place per-reagent roles, prep tips, or disposal notes directly underneath each item using `<p class="reagent-note">` rather than dumping them into `Notes`.
   - Format physical states as small subscripts: `<sub class="state">(s)</sub>`, `<sub class="state">(l)</sub>`, `<sub class="state">(aq)</sub>` placed AFTER concentration/pH parentheticals.
   - Use canonical naming across all protocols: `<Name> (<Conc.>, pH <X>)<sub class="state">(s|l|aq)</sub>` (e.g., `Tris-HCl (1 M, pH 7.8)(aq)`, `EDTA (0.5 M, pH 8.0)(aq)`).
   - Format substitutes with `.has-alt`, `.reagent-main`, and `.reagent-alt` (`or` + its own independent `.proto-check` checkbox + `.reagent-alt-body`).
   - Standardize all storage notes in purple using `<span class="storage-tag">Store at RT</span>` / `Store at 4 °C` / `Store at −20 °C` / `Store aliquots at −80 °C`. Always write `RT`, never `R.T.`.
   - Format vendor/catalog numbers concisely as `(Vendor, Catalog#)` — omit `cat. no.`.
   - Mark hazards with concentration-aware, SDS-verified `.opt-badge.warn` pills and matching GHS diamonds (`protocols/assets/ghs/ghs0*.svg`), and embed RDKit/PubChem-verified 2D structures (`protocols/assets/chem/*.svg`) inside `.reagent-row` (`.reagent-info` + `.reagent-visuals`, `align-items: flex-start` so checkboxes stay flush with titles; see `agent/IPO.md` Workflow 7).
6. Procedure:
   - Use crimson `.step-key` pills ONLY on colon-terminated lead-in step labels (e.g., `Crosslinking:`, `Permeabilization:`).
   - Use `.pause-box` (purple `■`), `.qc-box` (green `●`), and `.critical-box` (red `▲`) rendered via CSS `::before` with NO colored `border-left` stripes and no duplicate manual symbols inside `<strong>`.
   - When adding a mechanism/workflow schematic, use self-contained inline `<svg>` with scoped light/dark/`@media print` CSS tokens, closed tube rims, `<clipPath>` containment, broken stage dividers around arrows/labels, and verified `high`-res PDF inspection (see `agent/IPO.md` Workflow 6).
   - Keep inline mini buffer recipes (`.inline-recipe-fit` / `.mini-table-wrap`) and thermal cycler tables (`.cycler-wrap`) compact and left-aligned, with merged `Cycles` cells vertically centered (`td[rowspan]`).
   - Do not add `corrected` or `adjusted` badges. Close with `References & Acknowledgment` and footer nav links.
7. Homepage & Assets:
   - Promote the protocol under the matching category's `available` list in `app.js` and bump `app.js?v=YYYYMMDD-N` in `index.html`.
   - Never overwrite `files/Hongjiang_Liu_CV.pdf`.
8. QA & PR:
   - Generate the print PDF via headless Chrome (`--headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf=...`) and inspect every page visually for blank cover pages, orphan headings, dark-mode bleed, or clipped tables.
   - Inspect desktop (`1280px`) and mobile (`360px`/`390px`) screenshots verifying `scrollWidth === innerWidth`.
   - Open or update a feature-branch PR (do not push directly to `master` and do not merge until asked).
```

---

## Prompt 2 — Update Styles, Shared Scripts, or Standardize Formatting

```text
Apply the requested visual/content update to `Shall-We-Dance/CV`:
- Keep light mode, dark mode (`html[data-theme="dark"]`), responsive breakpoints (`<=1024px`, `<=720px`, `<=640px`), and `@media print` consistent.
- Whenever modifying `styles.css`, `app.js`, `section-nav.js`, `protocols/protocol.css`, or `protocols/protocol.js`, bump the `?v=YYYYMMDD-N` query string in every referencing HTML file (Cloudflare caches CSS/JS for 4 hours on `liuhj.org`).
- Standardize storage text as purple `<span class="storage-tag">Store at ...</span>` using `RT` (not `R.T.`), and do not tag pH measurement temperatures like `pH 7.4 (RT)` as storage.
- Re-render all affected PDFs under `files/protocols/` via headless Chrome and visually check pagination before pushing to the PR branch.
```

---

## Prompt 3 — Responsive & Print PDF Visual QA

```text
Run visual QA on the local preview server before updating the PR:
1. Check desktop (`1280px`) screenshots of modified pages (especially left sidebar placement inside `.proto-container.has-sidebar`, header alignment, purple storage tags, and left-aligned mini/PCR tables).
2. Check mobile (`360px` and `390px`) side-by-side inside a wide iframe harness (avoids macOS headless Chrome minimum-window clipping). Confirm:
   - Single-row protocol header keeping `Hongjiang Liu` + `Protocols` subtitle + `← Home` + theme toggle.
   - Collapsed `ON THIS PAGE ▾` TOC dropdown on `<=1024px`.
   - `document.documentElement.scrollWidth <= window.innerWidth` on every tested page.
3. Inspect every page of regenerated `files/protocols/*.pdf` files for:
   - Clean US Letter pagination with no near-empty cover page or orphan trailing page (check `#reagents { break-inside: auto; }` and tune `@media print` SVG `max-height` / reagent padding if needed).
   - Pure light-mode colors regardless of stored dark-mode preference.
   - Crisp subscripts, visible checkboxes flush with bold reagent names, sharp GHS icons and 2D structures, purple storage text, centered `Cycles` rowspan cells, and hidden sidebar.
4. Remove any temporary diagnostic HTML files before finishing.
```

---

## Prompt 4 — GitHub PR Release Workflow (REST API Friendly)

```text
Push local changes to a feature branch (never directly to `master`) and open or update a pull request on `Shall-We-Dance/CV`:
- If `git push` prompts for credentials, push using `gh api` (`git/blobs` → `git/trees` with `base_tree` → `git/commits` → `PATCH git/refs/heads/<branch>`), uploading large PDFs in small batches.
- Keep `gh pr edit --body '...'` single-quoted in zsh so `?` or backticks are not expanded.
- Do not link `/agent/` or any private repository URLs publicly.
- Do not overwrite `files/Hongjiang_Liu_CV.pdf`.
- Summarize changes concisely with preview links and the PR URL, and wait for explicit `merge` confirmation before merging.
```

---

## Prompt 5 — Add a New How-To Guide Card

```text
Add a new guide page at `protocols/<slug>.html` (with printable PDF `files/protocols/<Name>.pdf`) following the `Protocol Writing Guideline` format:
- Simplified `Protocols` header + `← Home` button + theme toggle.
- Compact header metadata (`rev.1.0`, `Updated MMM D, YYYY`, small `PDF` pill next to the date opening in a new tab; no `Reset checks` / `Print` buttons).
- Sticky left-side `ON THIS PAGE` TOC sidebar.
- Add a new `.howto-card` inside `#how-to .howto-grid` on `index.html` (directly before the `Happy to share protocols` reachout card).
```
