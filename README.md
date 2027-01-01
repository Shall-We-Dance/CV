# liuhj.org

[![License: CC BY-NC-SA 4.0](assets/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Source code for my personal CV website: **[https://liuhj.org](https://liuhj.org)**.

---

## Architecture

A standalone, zero-build static site (**Editorial Academic Minimal**) with no Jekyll or Node build step:

- **Stack**: Semantic HTML5, modern CSS3 (custom properties, Grid/Flexbox, `@media print`), and vanilla JavaScript.
- **Typography**: `Inter` (sans-serif display & body) paired with `JetBrains Mono` (metadata, badges, numbers, and chemical recipes), with system font fallbacks offline.
- **Palette**: Warm archival paper light mode (`#FAF9F6`) and warm charcoal dark mode (`#141311`), accented with Cornell crimson (`#B31B1B` / `#E05A5A` in dark mode).
- **Hosting**: Served directly by **GitHub Pages** from `master` with `.nojekyll` and custom domain `liuhj.org` (HTTPS enforced), fronted by **Cloudflare**.

---

## Key Features

### Layout, Theme & Navigation
- **Light / dark mode toggle** persisted in `localStorage['cv-theme']`, respecting `prefers-color-scheme` with an inline pre-paint script to prevent wrong-theme flash.
- **Custom `HL` monogram SVG favicon** (`assets/favicon.svg`) and crisp minimalist header navigation.
- **Scroll-spy active indicator** tracking the current section accurately across both short and tall bands, paired with a minimal floating left-margin side rail (`About` through `Skills`, plus `Links`) shown only on wide/tall viewports (`≥ 1320 × 500 px`).
- **Mobile-first responsive fixes**: Tested with zero horizontal overflow across `360–430 px` viewports; single-row sticky navigation bar (`About` through `Skills`) and compact side-by-side avatar + title header on mobile.
- **Toast feedback** for theme switching and one-click copy actions (email and protocol section anchors).

### Hero & Social Links
- Concise two-paragraph academic bio with inline links to advisors and labs.
- Direct **CV** PDF button (`files/Hongjiang_Liu_CV.pdf`, opens in a new tab) aligned inline with bordered SVG icon buttons for **Email**, **Google Scholar**, **ORCID**, **GitHub**, **ResearchGate**, **Bluesky**, and **LinkedIn**.

### Publications
- Driven by the `PUBLICATIONS` array in `app.js` (9 papers and preprints).
- Defaults to **`Selected (2)`** (`ONT-LibQC` preprint and *Nature Chemistry* 2023) to keep the landing page focused.
- Synced filter pills (**`Selected (2)`**, **`All (9)`**, **`First Author (1)`**) paired with a bottom **`Show other publications (7) ↓`** / **`Show selected only ↑`** toggle.
- Direct **PubMed (`PMID`)**, **Web Server**, and **GitHub** links. The two selected papers link to ONT-LibQC and GRIP-seq_smk.

### Software & Pipelines
- Balanced **3×2 card grid** covering both open-source Snakemake workflows/utilities and live web tools:
  - `ONT-LibQC` (`ontlibqc.org` + GitHub)
  - `RxivNow` (`rxivnow.com`)
  - `CUTRUN_smk`
  - `GRIP-seq / _smk` (Paper + GitHub)
  - `Micro-C_smk`
  - `NodePeek`
- Each card includes a concise description, 1–2 action chips, tag, and language indicator.

### Wet Lab & Protocols (21 Interactive Protocols + 1 Writing Guide)
- The homepage displays a **6-category 2×3 grid** from `protocols/catalog.js`. Categories without published entries show “On request”.
  - Clicking the red **`All protocols →`** button opens the dedicated searchable single-row archive at **[`protocols/index.html`](https://liuhj.org/protocols/)** (instant search, category filter, `#slug` deep links, and PDF links).
  - Each category card displays published protocol buttons only (non-clickable card surface to avoid misclicks).
  - Standalone **`How-To & Guides`** section (`#how-to`) links to **`How I Write Protocols`** (`protocols/guideline.html`).
  - Compact reach-out card with direct `mailto:` and one-click **`Copy email`**.
- **Dedicated archive page (`protocols/index.html`) + 23 standalone pages** under `protocols/`, sharing `catalog.js`, `protocol.css`, and `protocol.js`:
  | Page | Version | Highlights |
  | --- | --- | --- |
  | `protocols/buffers.html` | `rev.1.2` | 10× PBS, PBSTx, 10× TBST (standard & alt), 1 M Tris-HCl pH 7.9, 1× TE, 50× TAE; batch volume scalers & section anchors |
  | `protocols/dna-loading-buffer.html` | `rev.1.3` | 6× glycerol-based DNA loading buffer; synced recipe & procedure batch scaler |
  | `protocols/trizol.html` | `rev.1.0` | Homemade monophasic TRIzol reagent (1.0 M GTC, 1.0 M NH₄SCN, 0.1 M NaOAc, 5% glycerol, 40% acid phenol, pH 4.10) with batch scalers and fume-hood prep notes |
  | `protocols/nucleic-acid-decontaminant.html` | `rev.1.0` | Homemade CuSO₄ / L-ascorbic acid / H₂O₂ Fenton-like PCR decontamination spray with inline mechanism SVG, standalone commercial comparison section, and batch scalers |
  | `protocols/proteinase-k.html` | `rev.1.0` | Room-temperature-stable 20 mg/mL Proteinase K storage solution (25 mM Tris-HCl pH 7.8, 5 mM CaCl₂, 0.2 M trehalose, 50% glycerol, 0.05% ProClin 300) validated ≥18 mo at RT |
  | `protocols/peg-miniprep.html` | `rev.1.0` | PEG 8000 precipitation plasmid miniprep with 7.5 M NH₄OAc, `13,000 × g` wash/air-dry steps, 5-stage workflow SVG, and catalog numbers |
  | `protocols/endo-free-miniprep.html` | `rev.1.0` | Homemade P1 / P2 / N3 / blue 10% Triton X-114 ETR buffer set with cloud-point phase-separation SVG, GHS/RDKit reagent cards, and live batch scalers |
  | `protocols/phenol-chloroform.html` | `rev.1.8` | PCI extraction, chloroform back extraction, live ethanol precipitation calculator, collapsible homemade phase-lock tubes DLC |
  | `protocols/spri-beads.html` | `rev.1.0` | AMPure XP / SPRI paramagnetic beads DNA purification & size selection: unified dsDNA + PEG/NaCl mechanism SVG, `N/S` magnet workflow SVG, single/double-sided ratio tables, interactive `0.10–3.00×` retention curve simulator, PEG carry-over calculator, and DIY Sera-Mag SpeedBeads recipe (`10–100 mL` scaler) |
  | `protocols/western-blot.html` | `rev.1.10` | Individual reagent rows, standalone cards for each lysis/WB buffer + comparison matrix, interactive SDS-PAGE % gel calculator, wet & semi-dry transfer sandwich diagrams, validated antibodies, separate cards for sections I–IX |
  | `protocols/rabbit-pab.html` | `rev.1.0` | Rabbit polyclonal antibody production: recombinant antigen prep, 6:4:10 Freund's CFA/IFA W/O emulsion scaler, CNBr-Sepharose 4B & pre-activated resin coupling, affinity purification, workflow SVG |
  | `protocols/ni-ida-resin.html` | `rev.1.0` | Homemade Ni-IDA affinity resin (CL-4B/CL-6B/4FF/6FF): inline scaled activation/coupling/NiSO₄ tables & mini SVGs, overview Figure 1, downstream His-tag gravity-column purification (native/denaturing buffers, SDS-PAGE QC, chemical compatibility), Ni-IDA vs. Ni-NTA table |
  | `protocols/tn5-nextera.html` | `rev.1.0` | In-house hyperactive `pTXB1-Tn5` purification (Addgene #60240, HEGX/PEI/chitin/DTT/dialysis scalers), standard & indexed ME oligo annealing/loading (`1× / 2× / 5×`), interactive 3D `PDB 1MUS` viewer (`Rotate`, `Zoom` slider, `Ghost` mode), Nextera mechanism SVG & oligo table |
  | `protocols/competent-cells.html` | `rev.1.1` | Inoue SEM ultra-competent *E. coli* (DH5α): 0.5 M PIPES/HEPES, Inoue TB, SOB/SOC scalers, Day 1–4 prep, LN₂ snap-freeze, 4-stage workflow SVG, QC heat-shock + live CFU/µg calculator, method comparison |
  | `protocols/gibson-assembly.html` | `rev.1.5` | 5× IRM & 2× Gibson Mix (w/ ET SSB) scalers, live vector/insert reaction calculator |
  | `protocols/error-prone-pcr.html` | `rev.1.1` | Random mutagenesis via Mn²⁺-supplemented *Taq* & biased dNTPs (plus 2× pre-mix option), mechanism SVG, live volume/Mn²⁺/doubling calculator, DpnI & SPRI cleanup |
  | `protocols/atac-seq.html` | `rev.1.6` | Low-input Native ATAC-seq (20–5,000 cells, Vazyme TD502/TD202): Digitonin Lysis Buffer scaler, 300 bp λDNA spike-in sequence, workflow SVG, reaction scalers, thermal cycler table, SPRI size selection |
  | `protocols/smart-seq2.html` | `rev.2.9` | Bulk Cell Lysis & 5× SSII Buffer scalers, `1 / 4 / 8 / 12 rxns` master-mix scalers for Pre-mix 1–3, SuperScript IV & II RT options, Vazyme TTE & NEB E3340 library prep sections |
  | `protocols/immunofluorescence.html` | `rev.1.8` | Buffer P & 3% BSA Blocking Buffer scalers, step-by-step wholemount/cell fixation, staining, and mounting |
  | `protocols/dna-fish.html` | `rev.1.2` | IF-FISH workflow, In-tube / On-slide mode badges, mouse & *Drosophila* probe oligo table, scaled buffers (`mL` & `µL`) |
  | `protocols/s2-cell-culture.html` | `rev.1.0` | *Drosophila* S2 cell culture (DGRC-aligned): M3-BPYE & 10% DMSO freezing media scalers, FBS heat-inactivation & workflow SVGs, live hemocytometer/cryo calculator, culture volumes, media transition schedule, and troubleshooting guide |
  | `protocols/polytene-chromosome.html` | `rev.1.0` | *Drosophila* salivary gland polytene chromosome squash: Sigmacote coverslips, 10× PBS / 1× PBSTx / Fixation / 45% AcOH scalers, 5-stage workflow SVG, LN₂ freeze-cracking, phase-contrast & IF QC micrographs |
  | `protocols/guideline.html` | `rev.1.0` | Authoring guide covering Nature Protocols–style layout, reagent checklists, physical-state subscripts, color callouts, inline mini buffer recipes, and thermal cycler tables |
- **Shared interactive & print capabilities**:
  - Simplified `Hongjiang Liu Protocols` header (`← Home` + theme toggle) and sticky left-side **`ON THIS PAGE`** TOC sidebar (scroll-spy; collapsible dropdown at `≤ 1024 px`; hidden in print) on all 21 protocol & guide pages.
  - Separated **`Reagents`** and **`Protocol`** sections, compact `(s)/(l)/(aq)` state subscripts, independent `or ☐` substitute checkboxes, purple `Store at RT / 4 °C / −20 °C` badges, symbol-coded `Pause Point` (purple `■`), `QC` (green `●`), and `Critical` (red `▲`) callouts, and **`Reset checks`** on all 21 protocol pages.
  - Each archive row links its title to the article and its PDF button to the printable file. The 21 articles offer a shared Export menu, countdown and stopwatch. The writing guide has separate navigation.
  - Markdown includes links to figures. Downloaded HTML embeds diagrams and photographs as PNGs. Both formats include the contents of collapsed sections.
  - The PDF button opens the corresponding file under `files/protocols/` in a new tab. Cross-page links use `https://liuhj.org` and same-page links stay inside the PDF.
  - `@media print` overrides `html[data-theme="dark"]` explicitly so exported PDFs always render crisp dark ink on white paper even from dark mode, with a bottom-left footer linking back to `https://liuhj.org` for the latest web version.

### Academic Background, Recognition, Skills & Links
- **Pure vector SVG university seals** (`cornell`, `thu`, `nku`, `ucsf`) with dedicated light and native dark (`*-dark.svg`) variants—no white background boxes, no raster blur.
- **Education & Experience** dual-column timelines, plus **Honors & Awards**, **Teaching & Mentoring**, **Conferences**, and **Skills & Toolkit**.
- **Links** section (footer-anchored) powered by the `LINKS` array in `app.js` for friend blogs and sites (`Eamon's Blog`, `Warren's Blog`, `Kaibo He`).

### Domain, Caching & Analytics
- Custom domain **`liuhj.org`** with canonical URL and Open Graph metadata (`og:title`, `og:description`, `og:url`).
- Cloudflare 301 Redirect Rules forwarding `www.liuhj.org` (and legacy `cv.greysea.cc`) to `https://liuhj.org` with path and query string preserved.
- Query-string **cache busting** (`?v=YYYYMMDD-N`) on `styles.css`, `app.js`, `section-nav.js`, `protocols/catalog.js`, `protocol.css`, and `protocol.js` so Cloudflare and visitor browsers immediately fetch updated assets.
- Google Analytics 4 (`G-94EQNHMBQF`) embedded at the end of `index.html`.

---

## Repository Structure

```text
.
├── .nojekyll
├── CNAME                    # liuhj.org
├── LICENSE                  # CC BY-NC-SA 4.0
├── README.md
├── index.html               # Main single-page academic website
├── styles.css               # Design tokens, light/dark themes, responsive & print CSS
├── app.js                   # Structured data arrays + rendering & interactions
├── section-nav.js           # Shared homepage and protocol navigation
├── cv-pdf.html              # Optional HTML template for generating a CV PDF
├── assets/
│   ├── favicon.svg          # Custom HL monogram icon
│   ├── cc-by-nc-sa.svg      # CC BY-NC-SA 4.0 license badge
│   ├── profile.jpg          # Portrait photo
│   └── {cornell,thu,nku,ucsf}{,-dark}.svg
├── protocols/
│   ├── index.html           # Searchable wet-lab protocol archive (/protocols/)
│   ├── catalog.js           # Shared protocol metadata catalog (used by homepage & archive)
│   ├── protocol.css         # Shared protocol page & @media print styles
│   ├── protocol.js          # Checklists, batch/rxn scalers, live bench calculators
│   ├── atac-seq.html
│   ├── buffers.html
│   ├── competent-cells.html
│   ├── dna-fish.html
│   ├── dna-loading-buffer.html
│   ├── endo-free-miniprep.html
│   ├── error-prone-pcr.html
│   ├── gibson-assembly.html
│   ├── guideline.html
│   ├── immunofluorescence.html
│   ├── ni-ida-resin.html
│   ├── nucleic-acid-decontaminant.html
│   ├── peg-miniprep.html
│   ├── phenol-chloroform.html
│   ├── polytene-chromosome.html
│   ├── proteinase-k.html
│   ├── rabbit-pab.html
│   ├── s2-cell-culture.html
│   ├── smart-seq2.html
│   ├── spri-beads.html
│   ├── tn5-nextera.html
│   ├── trizol.html
│   └── western-blot.html
├── files/
│   ├── Hongjiang_Liu_CV.pdf # Compiled CV PDF
│   └── protocols/           # Vector PDFs rendered from protocols/*.html
│       ├── 6x_DNA_Loading_Buffer.pdf
│       ├── Buffers_Stock_Recipes.pdf
│       ├── Competent_E_coli_Inoue.pdf
│       ├── DNA_FISH.pdf
│       ├── Drosophila_S2_Cell_Culture.pdf
│       ├── Endotoxin_Free_Plasmid_Miniprep.pdf
│       ├── Enhanced_Gibson_Assembly.pdf
│       ├── Homemade_Ni_IDA_Resin.pdf
│       ├── Immunofluorescence.pdf
│       ├── Native_ATAC_seq.pdf
│       ├── Nucleic_Acid_Decontaminant.pdf
│       ├── PEG_Precipitation_Miniprep.pdf
│       ├── Phenol_Chloroform_DNA_Extraction.pdf
│       ├── Polytene_Chromosome_Squash.pdf
│       ├── Proteinase_K.pdf
│       ├── Protocol_Writing_Guideline.pdf
│       ├── Rabbit_Polyclonal_Antibody_Production.pdf
│       ├── Smart_seq2.pdf
│       ├── SPRI_Beads_Purification.pdf
│       ├── Tn5_Nextera_Transposase.pdf
│       ├── TRIzol.pdf
│       └── Western_Blot.pdf
├── agent/                   # Internal maintenance docs (unlinked on site)
└── scripts/
    ├── build_pdfs.sh        # Protocol PDF export entry point
    ├── build_pdfs.py        # Local HTTP preview and Chromium export
    ├── requirements.txt     # Playwright and pypdf
    ├── sync_protocol_nav.py # Static breadcrumbs and previous/next links
    └── test_site.py         # Browser and export regression tests
```

---

## Updating Content

- Edit `index.html` for the profile, bio, social buttons and homepage metadata.
- Edit the arrays in `app.js` for publications, software, education, experience, awards, teaching, conferences, skills and links.
- Edit `protocols/catalog.js` for the homepage protocol cards, archive and reading order. Use `title` for the full page heading and `label` for the shorter homepage and navigation text. Keep the guide in `HOWTO_GUIDES` and the homepage’s How-To section.
- When changing a shared stylesheet or script, bump its `?v=YYYYMMDD-N` value consistently in every HTML file that imports it.

### Updating a protocol

1. Edit the page under `protocols/` and match its title, revision, date and PDF filename to the catalog. Use the `timing` class for duration pills and reserve `storage` for storage notes. Shared layout and behavior live in `protocols/protocol.css` and `protocols/protocol.js`.
2. Run `python3 scripts/sync_protocol_nav.py` after adding, renaming or reordering entries. It updates the static breadcrumb and previous/next navigation blocks. The first and last entries link back to the archive.
3. Run `bash scripts/build_pdfs.sh` to regenerate the PDFs. Each standalone page needs one unique `../files/protocols/<name>.pdf` link. The script stages the complete set before replacing any exports. It skips the archive and leaves `files/Hongjiang_Liu_CV.pdf` alone.
4. Run `python3 scripts/test_site.py` and inspect the affected PDFs for pagination and font changes.

## Regression tests and PDF tooling

The maintenance scripts use Python 3.11+, Playwright and Chromium. PDF link tests use pypdf. The website runs as static files.

```bash
python3 -m pip install -r scripts/requirements.txt
python3 -m playwright install chromium
python3 scripts/test_site.py
```

If Chromium is already installed, set `CHROMIUM_PATH` to its executable path and skip the browser install. The tests start a temporary local server, block external page requests and render PDFs in a temporary copy. They check catalog consistency, navigation, mobile menus, timer state, downloaded HTML and Markdown, and links in both committed and newly generated PDFs. GitHub Actions runs them on pull requests and pushes to `master`.

## Local Preview

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## License

Content and code are licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](LICENSE) ([deed](https://creativecommons.org/licenses/by-nc-sa/4.0/), `SPDX-License-Identifier: CC-BY-NC-SA-4.0`).
