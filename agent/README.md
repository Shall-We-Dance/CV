# Agent Guide — `Shall-We-Dance/CV` (`liuhj.org`)

Internal maintenance documentation for AI agents working on this repository.
**Do not link or expose `/agent/` from the public website navigation or homepage.**

## Files

- [`IPO.md`](IPO.md) — Input → Process → Output specifications for every repeatable workflow (protocol authoring, asset updates, PDF export, visual QA, PR release).
- [`PROMPTS.md`](PROMPTS.md) — Copy-pasteable English prompts for future agents to reproduce the site's protocol formatting, QA, and release conventions.
- [`protocol-checklist.md`](protocol-checklist.md) — Pre-PR verification checklist.

## Repository Architecture

- Static HTML/CSS/vanilla JS site hosted on GitHub Pages (`.nojekyll` present, custom domain `liuhj.org` via `CNAME`).
- `index.html`, `styles.css`, `app.js` — Homepage (hero, publications, software, wet-lab protocols grid, standalone `How-To & Guides` section, reachout card, education, experience, honors/teaching/conferences, skills, links).
- `protocols/*.html` — Standalone wet-lab protocol pages sharing `styles.css`, `protocols/protocol.css`, and `protocols/protocol.js`.
- `files/Hongjiang_Liu_CV.pdf` — Author's compiled LaTeX CV PDF (**never overwrite** via automated scripts).
- `files/protocols/*.pdf` — Printable US Letter PDFs generated from each `protocols/*.html` via headless Chrome.
- `README.md` — Public technical overview (keep focused on stack/structure).

## Non-Negotiable Constraints

1. **Pull Requests only**: Never push directly to `master`. Open/update a feature branch PR and wait for explicit user approval (`merge`) before merging.
2. **Protect `files/Hongjiang_Liu_CV.pdf`**: Keep the compiled CV separate from automated exports. `scripts/build_pdfs.sh` must only write protocol PDFs under `files/protocols/`.
3. **Cache-busting query strings**: Cloudflare proxies `liuhj.org` with a 4-hour cache on CSS/JS. Whenever editing `styles.css`, `app.js`, `section-nav.js`, `protocols/protocol.css`, or `protocols/protocol.js`, bump `?v=YYYYMMDD-N` in every referencing HTML file.
4. **No `corrected` / `adjusted` badges**: Fix stoichiometric or draft typos cleanly without flagging them inline.
5. **No private repo links**: Never link private repositories or internal local paths on public pages or in `/agent/`.
6. **Personal name convention**: Show the Chinese name only in the hero intro line on `index.html`.
7. **GA4 snippet**: Keep Google Analytics enabled in the production branch; local preview copies may comment it out.
8. **Unified catalog & reagent naming**: Always write catalog numbers as `(Vendor, Catalog#)` (omit `cat. no.`). Format reagents consistently as `<Name> (<Conc.>, pH <X>)<sub class="state">(s|l|aq)</sub>` across every protocol (e.g., `Tris-HCl (1 M, pH 7.8)(aq)` — never mix `1 M Tris-HCl, pH 7.9` with `Tris-HCl, pH 7.8 (1 M)`).
9. **No decorative colored left borders**: Never put colored `border-left` stripes on list items, cards, or callouts (`.reachout-card`, `.pause-box`, `.qc-box`, `.critical-box`). Signal callouts with pure CSS geometric `::before` markers matching the PDF standard: purple square (`■`) for Pause Point, green dot (`●`) for QC, and red triangle (`▲`) for Critical/Safety.
10. **Inline SVG schematics**: Author mechanism/workflow figures as self-contained inline `<svg>` inside `<figure>` with scoped light/dark/`@media print` CSS variables (see `IPO.md` Workflow 6).
11. **Unified `.reagent-list`, GHS icons & 2D structures**: Format every standalone `Reagents` section as `<ul class="reagent-list">` (never a 3-column table; reserve `.proto-table` for stoichiometric recipes and oligo lists). Place per-reagent roles/tips directly under each item with `<p class="reagent-note">`, SDS-verified GHS pictograms via `protocols/assets/ghs/ghs0*.svg` (`.ghs-icon`), and RDKit/PubChem-verified 2D structures via `protocols/assets/chem/*.svg` (`.chem-struct`).
12. **Unified solid-framed tables (Buffer Recipes, Pre-mix, PCR)**: Wrap standalone Buffer Recipe tables (`.recipe-card > .table-wrap`), inline mini buffer boxes (`.inline-recipe-fit` / `.mini-table-wrap`), inline reaction/Pre-mix tables (`.premix-wrap` / `.premix-table`), and thermal cycler tables (`.cycler-wrap` / `.cycler-table`) in a **single flush solid outer border** (`padding: 0; border: 1px solid var(--border-strong); border-radius: 7px`) with subtle `var(--bg)` surface tint (`#faf8f4` in print) so every horizontal and vertical line connects seamlessly edge-to-edge (no double outer borders, no floating right-side bracket column). Inside `.premix-table`, visually group pooled sub-mixes using a **soft steel-blue tinted band** (`tr.premix-group` header with short pooling hint + indented `tr.premix-member` rows + bold `tr.premix-subtotal` footer), separated from unshaded individually added samples/enzymes/primers (`tr.premix-stage` label where needed) and closed by a solid `tr.premix-total` row (preserving live `data-rxn-amt` scaling). Inside `.cycler-table`, draw continuous solid grid borders across **all four columns including `Purpose`** (merged `Cycles` vertically centered), with **`Purpose`** in steel blue (`#2f6da8` light/print, `#7bb4e8` dark) and **left-aligned**.
13. **Guideline & heading restraint**: Treat *Nature Protocols* inspiration as covering the **overall structure and visual style** (not just the header). Omit redundant `EXAMPLE` labels inside example boxes and omit unnecessary right-side red `.timing-label` subtitles when they add no timing/actionable info.
14. **Unified `Primers & Oligos` / `Probe Sets` tables**: Use the **exact same** `<table class="proto-table oligo-table">` schema inside `.table-wrap` (`table-layout: fixed` on desktop/print; horizontal scroll on mobile `<= 640px`) across every protocol with identical column headers and widths: (1) `.col-check` (`34px` / `24px` print) independent `.proto-check` checkbox per oligo/probe, (2) `.oligo-name-col` header **`Oligo`** (`190px` / `128pt` print) with bold sans-serif `.oligo-name` and muted mono `.oligo-sub` (e.g., `Working: 10 µM`, `Template-Switching`, `Mouse`, *`Drosophila`*), and (3) **`Sequence (5′ → 3′) & Notes`** using `.seq-mono` plus optional `.oligo-note` (dilution, modifications, repeat unit such as `Part of 240 bp unit.`, `<span class="storage-tag">`). Keep extra descriptor pills out of the name column so column widths stay identical across pages.
