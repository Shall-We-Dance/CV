# liuhj.org

Personal academic website of **Hongjiang Liu**, Ph.D. candidate in the Graduate Field of Biochemistry, Molecular and Cell Biology (BMCB) at **Cornell University** (Kim Lab).

Live site: **[https://liuhj.org](https://liuhj.org)** (`www.liuhj.org` and legacy `cv.greysea.cc` redirect here via HTTP 301).

---

## Design Origin & Architecture

This repository previously used the Jekyll-based **[Academic Pages](https://github.com/academicpages/academicpages.github.io)** / **[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes)** template (fork-style layout with Ruby/Bundler builds).

In December 2026, the site was **completely rebuilt from scratch** as a standalone, zero-build static site (**Editorial Academic Minimal**) with no upstream template dependency and no Jekyll/Node build step:

- **Stack**: Plain semantic HTML5, modern CSS3 (custom properties, Grid/Flexbox, `@media print`), and vanilla JavaScript.
- **Typography**: `Inter` (sans-serif display & body) paired with `JetBrains Mono` (metadata, badges, numbers, and chemical recipes), with system font fallbacks offline.
- **Palette**: Warm archival paper light mode (`#FAF9F6`) and warm charcoal dark mode (`#141311`), accented with restrained Cornell crimson (`#B31B1B` / `#E05A5A` in dark mode).
- **Hosting**: Served directly by **GitHub Pages** from `master` with `.nojekyll` and custom domain `liuhj.org` (HTTPS enforced), fronted by **Cloudflare**.
- **Clean History**: Git history on `master` was reset to a clean standalone root commit so it no longer carries legacy upstream template commits.

---

## Key Features

### Layout, Theme & Navigation
- **Light / dark mode toggle** persisted in `localStorage['cv-theme']`, respecting `prefers-color-scheme` with an inline pre-paint script to prevent wrong-theme flash.
- **Custom `HL` monogram SVG favicon** (`assets/favicon.svg`) and crisp minimalist header navigation.
- **Scroll-spy active indicator** tracking the current section accurately across both short and tall bands.
- **Mobile-first responsive fixes**: Tested with zero horizontal overflow across `360–430 px` viewports; single-row sticky navigation bar (`About` through `Skills`) and compact side-by-side avatar + title header on mobile.
- **Toast feedback** for theme switching and one-click copy actions (BibTeX, citations, email, protocol section anchors).

### Hero & Social Links
- Concise two-paragraph academic bio with inline links to advisors and labs.
- Direct **CV** PDF download button (`files/Hongjiang_Liu_CV.pdf`) aligned inline with bordered SVG icon buttons for **Email**, **Google Scholar**, **ORCID**, **GitHub**, **ResearchGate**, **Bluesky**, and **LinkedIn**.

### Publications
- Driven by the `PUBLICATIONS` array in `app.js` (9 papers and preprints).
- Defaults to **`Selected (2)`** (`ONT-LibQC` preprint and *Nature Chemistry* 2023) to keep the landing page focused.
- Synced filter pills (**`Selected`**, **`All`**, **`First Author`**, **`Journal`**) paired with a bottom **`Show other publications (7) ↓`** / **`Show selected only ↑`** toggle.
- Direct **PubMed (`PMID`)**, **Web Server**, and **Code** chips, plus one-click **`Copy BibTeX`** / **`Copy Citation`**.

### Software & Pipelines
- Balanced **3×2 card grid** covering both open-source Snakemake workflows/utilities and live web tools:
  - `ONT-LibQC` (`ontlibqc.org` + GitHub)
  - `RxivNow` (`rxivnow.com`)
  - `CUTRUN_smk`
  - `GRIP-seq / _smk` (Paper + GitHub)
  - `Micro-C_smk`
  - `NodePeek`
- Each card includes a concise description, 1–2 action chips, tag, and language indicator.

### Wet Lab & Protocols (7 Interactive Pages)
- Homepage index organized into a **6-category 2×3 grid** ordered from general solutions to specialized assays:
  - Available protocols appear as crimson buttons **above** the dashed divider; local protocols not yet formatted appear **below**.
  - Compact reach-out card with direct `mailto:` and one-click **`Copy email`**.
- **7 standalone interactive protocol pages** under `protocols/`, sharing `protocol.css` and `protocol.js`:
  | Page | Version | Highlights |
  | --- | --- | --- |
  | `protocols/buffers.html` | `rev.1.2` | 10× PBS, PBSTx, 10× TBST (standard & alt), 1 M Tris-HCl pH 7.9, 1× TE, 50× TAE; batch volume scalers & section anchors |
  | `protocols/dna-loading-buffer.html` | `rev.1.3` | 6× glycerol-based DNA loading buffer; synced recipe & procedure batch scaler |
  | `protocols/phenol-chloroform.html` | `rev.1.8` | PCI extraction, chloroform back extraction, live ethanol precipitation calculator, collapsible homemade phase-lock tubes DLC |
  | `protocols/western-blot.html` | `rev.1.10` | Lysis buffer matrix, WB working buffers, interactive SDS-PAGE % gel calculator, wet & semi-dry transfer sandwich diagrams, validated antibodies, separate cards for sections I–IX |
  | `protocols/gibson-assembly.html` | `rev.1.5` | 5× IRM & 2× Gibson Mix (w/ ET SSB) scalers, live vector/insert reaction calculator |
  | `protocols/smart-seq2.html` | `rev.2.9` | Bulk Cell Lysis & 5× SSII Buffer scalers, `1 / 4 / 8 / 12 rxns` master-mix scalers for Pre-mix 1–3, SuperScript IV & II RT options, Vazyme TTE & NEB E3340 library prep sections |
  | `protocols/immunofluorescence.html` | `rev.1.8` | Buffer P & 3% BSA Blocking Buffer scalers, step-by-step wholemount/cell fixation, staining, and mounting |
- **Shared interactive & print capabilities**:
  - Reagent checklists with strikethrough and **`Reset checks`** button.
  - Every protocol step/stage separated into its own standalone bordered card with jump navigation.
  - Vector PDF downloads under `files/protocols/` (7 PDFs matching every HTML page).
  - `@media print` overrides `html[data-theme="dark"]` explicitly so printing or saving PDFs always renders crisp dark ink on white paper even when invoked from dark mode.

### Academic Background, Recognition, Skills & Links
- **Pure vector SVG university seals** (`cornell`, `thu`, `nku`, `ucsf`) with dedicated light and native dark (`*-dark.svg`) variants—no white background boxes, no raster blur.
- **Education & Experience** dual-column timelines, plus **Honors & Awards**, **Teaching & Mentoring**, **Conferences**, and **Skills & Toolkit**.
- **Links** section (footer-anchored) powered by the `LINKS` array in `app.js` for friend blogs and sites (`Eamon's Blog`, `Warren's Blog`, `Kaibo He`).

### Domain, Caching & Analytics
- Custom domain **`liuhj.org`** with canonical URL and Open Graph metadata (`og:title`, `og:description`, `og:url`).
- Cloudflare 301 Redirect Rules forwarding both **`www.liuhj.org`** and legacy **`cv.greysea.cc`** (preserving paths and query strings) to `https://liuhj.org`.
- Query-string **cache busting** (`?v=YYYYMMDD-N`) on `styles.css`, `app.js`, `protocol.css`, and `protocol.js` so Cloudflare and visitor browsers immediately fetch updated assets.
- Google Analytics 4 (`G-94EQNHMBQF`) embedded at the end of `index.html`.

---

## Repository Structure

```text
.
├── .nojekyll
├── CNAME                    # liuhj.org
├── LICENSE                  # MIT License (Hongjiang Liu)
├── README.md
├── index.html               # Main single-page academic website
├── styles.css               # Design tokens, light/dark themes, responsive & print CSS
├── app.js                   # Structured data arrays + rendering & interactions
├── cv-pdf.html              # Optional HTML template for generating a CV PDF
├── assets/
│   ├── favicon.svg          # Custom HL monogram icon
│   ├── profile.jpg          # Portrait photo
│   └── {cornell,thu,nku,ucsf}{,-dark}.svg
├── protocols/
│   ├── protocol.css         # Shared protocol page & @media print styles
│   ├── protocol.js          # Checklists, batch/rxn scalers, live bench calculators
│   ├── buffers.html
│   ├── dna-loading-buffer.html
│   ├── gibson-assembly.html
│   ├── immunofluorescence.html
│   ├── phenol-chloroform.html
│   ├── smart-seq2.html
│   └── western-blot.html
├── files/
│   ├── Hongjiang_Liu_CV.pdf # Compiled CV PDF
│   └── protocols/           # Vector PDFs rendered from protocols/*.html
│       ├── 6x_DNA_Loading_Buffer.pdf
│       ├── Buffers_Stock_Recipes.pdf
│       ├── Enhanced_Gibson_Assembly.pdf
│       ├── Immunofluorescence.pdf
│       ├── Phenol_Chloroform_DNA_Extraction.pdf
│       ├── Smart_seq2.pdf
│       └── Western_Blot.pdf
└── scripts/
    └── build_pdfs.sh        # Headless Chrome helper for regenerating PDFs (macOS)
```

---

## Updating Content

- **Profile, bio, social buttons, metadata**: Edit `index.html`.
- **Publications, software, protocol cards, education, experience, awards, teaching, conferences, skills, links**: Edit the structured arrays at the top of `app.js`.
- **Protocol pages & PDFs**:
  - Edit the HTML under `protocols/` (and shared behavior in `protocols/protocol.js` / `protocols/protocol.css`).
  - Regenerate individual protocol PDFs via headless Chrome on macOS (e.g., `--headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf=...`).
  - *Note*: `scripts/build_pdfs.sh` also overwrites `files/Hongjiang_Liu_CV.pdf` from `cv-pdf.html`. If you maintain your own compiled LaTeX CV PDF in `files/Hongjiang_Liu_CV.pdf`, regenerate only the modified protocol PDFs rather than running the full script.
- **Cache busting**: Whenever modifying `styles.css`, `app.js`, `protocols/protocol.css`, or `protocols/protocol.js`, bump the `?v=YYYYMMDD-N` query string in the corresponding HTML files so Cloudflare and browsers immediately serve the new version.

## Local Preview

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## License

Code and layout are released under the [MIT License](LICENSE) © 2026 Hongjiang Liu.
