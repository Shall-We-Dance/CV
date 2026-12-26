# Pre-PR Protocol & Site Checklist

- [ ] HTML tag balance verified (`div`, `aside`, `details`, `nav`, `section`, `main`).
- [ ] Left TOC sidebar (`.proto-layout`) sits **inside** `.proto-container.has-sidebar`, **after** `<header class="proto-header">`.
- [ ] Protocol header keeps `Hongjiang Liu` + `Protocols` subtitle + `← Home` + theme toggle on one row at `360px` and `1280px`.
- [ ] Every reagent has its own row and checkbox; no merged reagent lines.
- [ ] Physical states use `<sub class="state">(s)</sub>` / `(l)` / `(aq)`.
- [ ] Every `or` alternative has its own independent `.proto-check` checkbox inside `.reagent-alt` (with `.has-alt` + `.reagent-main`).
- [ ] All storage notes use purple `<span class="storage-tag">Store at ...</span>` with `RT` (zero `R.T.` left).
- [ ] `.step-key` crimson highlights used only on colon-terminated lead-in labels.
- [ ] No `corrected` / `adjusted` inline badges.
- [ ] Inline mini tables and PCR tables are compact and left-aligned; merged `Cycles` cells are vertically centered.
- [ ] `Reagents` and `Protocol` separated by `.proto-part-divider`.
- [ ] `?v=YYYYMMDD-N` bumped on all modified CSS/JS files across every referencing HTML page.
- [ ] Print PDF `@bottom-left` footer includes `liuhj.org` export/latest-version note.
- [ ] All affected PDFs regenerated and visually inspected (no blank page 1, no dark-mode bleed, no hidden-text overflow).
- [ ] `files/Hongjiang_Liu_CV.pdf` untouched.
- [ ] `/agent/` is NOT linked anywhere on the website.
- [ ] Temporary QA files removed before commit.
- [ ] Pushed to feature-branch PR (not `master`); waiting for explicit `merge`.
