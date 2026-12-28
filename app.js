/* ==========================================================================
   Structured CV & Portfolio Data — edit here to update liuhj.org
   Sources: Shall-We-Dance/CV repo, attached PDF CV (Dec 23, 2026),
            and Shall-We-Dance/ONT-LibQC README (for verified preprint title).
   ========================================================================== */

const PUBLICATIONS = [
  {
    year: '2026',
    type: 'preprint',
    firstAuthor: true,
    selected: true,
    badge: 'Preprint',
    title: 'ONT-LibQC: rapid quality control of chromatin assay libraries using shallow nanopore sequencing',
    authors: 'Liu H, Kim JJ',
    venue: 'bioRxiv',
    details: '2026 Oct 24 · Preprint',
    pmid: '42996023',
    web: 'https://ontlibqc.org',
    code: 'https://github.com/Shall-We-Dance/ONT-LibQC',
    bibtex: `@article{liu_kim_2026_ontlibqc,
  author    = {Liu, Hongjiang and Kim, Jongmin J},
  title     = {{ONT-LibQC}: rapid quality control of chromatin assay libraries using shallow nanopore sequencing},
  journal   = {bioRxiv},
  publisher = {openRxiv},
  date      = {2026-10-24},
  year      = {2026},
  month     = oct,
  note      = {Preprint},
  doi       = {10.64898/2026.10.19.760194},
  url       = {https://doi.org/10.64898/2026.10.19.760194}
}`
  },
  {
    year: '2026',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'CRISPR tiling deletion screens reveal functional enhancers and allelic compensation effects (ACE) on SIN3A transcription',
    authors: 'Ren X, Zheng L, Liu Y, Maliskova L, Tam TW, Sun Y, Liu H, Cui X, Lee J, Takagi MA, Li B, Ren B, Wang W, Shen Y',
    venue: 'Nature Communications',
    details: '2026 Mar 25; 17(1):4396',
    pmid: '41881989'
  },
  {
    year: '2025',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'Comparative characterization of human accelerated regions in neurons',
    authors: 'Cui X*, Yang H*, Cai C, Beaman C, Yang X, Liu H, Ren X, Amador Z, Jones IR, Keough KC, Zhang M, Fair T, Abnousi A, Mishra S, Ye Z, Hu M, Pollen AA, Pollard KS, Shen Y',
    venue: 'Nature',
    details: '2025 Apr; 640(8060):991–999',
    pmid: '40011774'
  },
  {
    year: '2024',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'MYC phase separation selectively modulates the transcriptome',
    authors: 'Yang J*, Chung CI*, Koach J, Liu H, Navalkar A, He H, Ma Z, Zhao Q, Yang X, He L, Mittag T, Shen Y, Weiss WA, Shu X',
    venue: 'Nature Structural & Molecular Biology',
    details: '2024 May 29',
    pmid: '38811792'
  },
  {
    year: '2024',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'Phase separation of YAP-MAML2 differentially regulates the transcriptome',
    authors: 'Chung CI*, Yang J*, Yang X, Liu H, Ma Z, Szulzewsky F, Holland E, Shen Y, Shu X',
    venue: 'Proc Natl Acad Sci U S A',
    details: '121(7): e2310430121',
    pmid: '38315854'
  },
  {
    year: '2023',
    type: 'article',
    firstAuthor: false,
    selected: true,
    badge: 'Article',
    title: 'Genetically encoded chemical cross-linking of RNA in vivo',
    authors: 'Sun W*, Wang N*, Liu H, Yu B, Jin L, Ren X, Shen Y, Wang L',
    venue: 'Nature Chemistry',
    details: '2023; 15(1):21–32',
    pmid: '36202986'
  },
  {
    year: '2023',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'Functional characterization of Alzheimer’s disease genetic variants in microglia',
    authors: 'Yang X, Wen J, Yang H, Jones IR, Zhu X, Liu W, Li B, Clelland CD, Luo W, Wong MY, Ren X, Cui X, Song M, Liu H, Chen C, Eng N, Ravichandran M, Sun Y, Lee D, Van Buren E, Jiang MZ, Chan CSY, Ye CJ, Perera RM, Gan L, Li Y, Shen Y',
    venue: 'Nature Genetics',
    details: '2023; 1–10',
    pmid: '37735198'
  },
  {
    year: '2022',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'Prediction and design of nanozymes using explainable machine learning',
    authors: 'Wei Y, Wu J, Wu Y, Liu H, Meng F, Liu Q, Midgley AC, Zhang X, Qi T, Kang H, Chen R, Kong D, Zhuang J, Yan X, Huang X',
    venue: 'Advanced Materials',
    details: '2022; 34(27):2201736',
    pmid: '35487518'
  },
  {
    year: '2022',
    type: 'article',
    firstAuthor: false,
    badge: 'Article',
    title: 'Bioorthogonal catalytic nanozyme-mediated lysosomal membrane leakage for targeted drug delivery',
    authors: 'Sun Z, Liu Q, Wang X, Wu J, Hu X, Liu M, Zhang X, Wei Y, Liu Z, Liu H, Chen R, Wang F, Midgley AC, Li A, Yan X, Wang Y, Zhuang J, Huang X',
    venue: 'Theranostics',
    details: '2022; 12(3):1132–47',
    pmid: '35154478'
  }
];

const SOFTWARE = [
  {
    name: 'ONT-LibQC',
    desc: 'Rapid QC of chromatin, Micro-C, RNA, and single-cell NGS libraries via shallow Oxford Nanopore sequencing.',
    lang: 'Python · Snakemake',
    tag: 'Chromatin QC',
    dot: '#B31B1B',
    links: [
      { label: 'Website ↗', href: 'https://ontlibqc.org', accent: true },
      { label: 'GitHub ↗', href: 'https://github.com/Shall-We-Dance/ONT-LibQC' }
    ]
  },
  {
    name: 'RxivNow',
    desc: 'Preprint statistics dashboard for bioRxiv, medRxiv, arXiv, Zenodo, and ChemRxiv.',
    lang: 'TypeScript · Python',
    tag: 'Preprints',
    dot: '#0e7490',
    links: [
      { label: 'Website ↗', href: 'https://rxivnow.com', accent: true }
    ]
  },
  {
    name: 'CUTRUN_smk',
    desc: 'Reproducible Snakemake workflow for analyzing CUT&RUN and ChIP-seq datasets.',
    lang: 'Python · Snakemake',
    tag: 'Epigenomics',
    dot: '#3572A5',
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/Shall-We-Dance/CUTRUN_smk' }
    ]
  },
  {
    name: 'GRIP-seq / _smk',
    desc: 'Analysis pipeline and Snakemake workflow for GRIP-seq RNA modification sequencing.',
    lang: 'R · Python',
    tag: 'RNA',
    dot: '#276DC3',
    links: [
      { label: 'Paper ↗', href: 'https://doi.org/10.1038/s41557-022-01038-4', accent: true },
      { label: 'GitHub ↗', href: 'https://github.com/Shall-We-Dance/GRIP-seq_smk' }
    ]
  },
  {
    name: 'Micro-C_smk',
    desc: 'Snakemake workflow for processing Micro-C chromatin conformation capture data.',
    lang: 'Python · Snakemake',
    tag: '3D Genome',
    dot: '#0f766e',
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/Shall-We-Dance/Micro-C_smk' }
    ]
  },
  {
    name: 'NodePeek',
    desc: 'Lightweight Linux server monitor with per-user metrics and hardware visualization.',
    lang: 'Python',
    tag: 'Linux / Infra',
    dot: '#4b5563',
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/Shall-We-Dance/NodePeek' }
    ]
  }
];

const PROTOCOLS = [
  {
    category: 'Solutions & Reagents',
    title: 'Buffers & Recipes',
    desc: 'Common stock solutions (10× PBS, PBSTx, 10× TBST, 1 M Tris-HCl, 1× TE, 50× TAE) and everyday lab reagents.',
    available: [
      { label: 'Buffers →', href: 'protocols/buffers.html' },
      { label: '6× DNA Loading Buffer →', href: 'protocols/dna-loading-buffer.html' },
      { label: 'TRIzol →', href: 'protocols/trizol.html' },
      { label: 'Nucleic Acid Decontaminant →', href: 'protocols/nucleic-acid-decontaminant.html' },
      { label: 'RT-Stable Proteinase K →', href: 'protocols/proteinase-k.html' }
    ],
    upcoming: ['Lysis & wash buffers', 'Media recipes']
  },
  {
    category: 'Core Benchwork',
    title: 'Nucleic Acid & Protein',
    desc: 'Extraction, purification, preparation, and analytical detection protocols (incl. homemade phase-lock tubes).',
    available: [
      { label: 'Phenol-Chloroform →', href: 'protocols/phenol-chloroform.html' },
      { label: 'PEG Miniprep →', href: 'protocols/peg-miniprep.html' },
      { label: 'Western Blot →', href: 'protocols/western-blot.html' }
    ],
    upcoming: ['Flow Cytometry', 'Competent Cell Prep']
  },
  {
    category: 'Molecular Engineering',
    title: 'Cloning & Perturbation',
    desc: 'Construct assembly, CRISPR genome engineering, and inducible protein degradation systems.',
    available: [
      { label: 'Gibson Assembly →', href: 'protocols/gibson-assembly.html' }
    ],
    upcoming: ['Golden Gate', 'Gateway', 'PCA', 'CRISPR', 'DD / AID / dTAG', 'Anchor-Away']
  },
  {
    category: 'Sequencing · Chromatin',
    title: 'Chromatin & 3D Genome',
    desc: 'Chromatin profiling and 3D genome capture assays, paired with shallow nanopore QC (ONT-LibQC).',
    available: [],
    upcoming: ['CUT&RUN', 'ChIP-seq', 'ATAC-seq', 'PRO-cap', 'Micro-C', 'Hi-C']
  },
  {
    category: 'Sequencing · RNA & SC',
    title: 'RNA & Single-Cell Assays',
    desc: 'Bulk, low-input, single-cell, cross-linking, and RNA modification sequencing workflows.',
    available: [
      { label: 'Smart-seq2 →', href: 'protocols/smart-seq2.html' }
    ],
    upcoming: ['CLIP-seq', 'GRIP-seq', 'sc(sn)RNA-seq']
  },
  {
    category: 'Cells & Microscopy',
    title: 'Cell Culture & Imaging',
    desc: 'Mammalian and Drosophila cell maintenance, transfection, viral packaging, and FISH / confocal imaging.',
    available: [
      { label: 'Immunofluorescence →', href: 'protocols/immunofluorescence.html' },
      { label: 'DNA-FISH →', href: 'protocols/dna-fish.html' }
    ],
    upcoming: ['Naïve mESC', 'S2 cells', 'Transfection', 'AAV production', 'HCR RNA-FISH', 'SABER-FISH', 'ATAC-see']
  }
];

const EDUCATION = [
  {
    logo: 'assets/cornell.svg',
    logoDark: 'assets/cornell-dark.svg',
    logoAlt: 'Cornell University seal',
    org: 'Cornell University',
    period: '2024 – Present',
    role: 'Ph.D. Candidate, Graduate Field of Biochemistry, Molecular & Cell Biology',
    detail: 'Ithaca, NY · Advisor: <a href="https://jongminkimlab.org" target="_blank" rel="noopener">Prof. Jongmin J. Kim</a>'
  },
  {
    logo: 'assets/thu.svg',
    logoDark: 'assets/thu-dark.svg',
    logoAlt: 'Tsinghua University seal',
    org: 'Tsinghua University',
    period: '2023 – 2024',
    role: 'Ph.D. Studies, Center for Life Sciences (Not Completed)',
    detail: 'Beijing, China'
  },
  {
    logo: 'assets/nku.svg',
    logoDark: 'assets/nku-dark.svg',
    logoAlt: 'Nankai University seal',
    org: 'Nankai University',
    period: '2018 – 2023',
    role: 'B.S. in Biological Science (Poling Honors Degree)',
    detail: 'Tianjin, China · Advisor: <a href="https://huanglab.cc" target="_blank" rel="noopener">Prof. Xinglu Huang</a>'
  }
];

const EXPERIENCE = [
  {
    logo: 'assets/thu.svg',
    logoDark: 'assets/thu-dark.svg',
    logoAlt: 'Tsinghua University seal',
    org: 'Center for Life Sciences, Tsinghua',
    period: 'Aug 2023 – Feb 2024',
    role: 'Rotation Student',
    detail: 'Beijing, China · Advisors: Prof. Wei Xie, Xiaohua Shen, Nian Liu'
  },
  {
    logo: 'assets/thu.svg',
    logoDark: 'assets/thu-dark.svg',
    logoAlt: 'Tsinghua University seal',
    org: 'National Engineering Lab for Neuromodulation, Tsinghua',
    period: 'Jul 2022 – Jul 2023',
    role: 'Research Assistant',
    detail: 'Beijing, China · Advisor: <a href="https://lnsgroup.cc" target="_blank" rel="noopener">Prof. Yanan Sui</a>'
  },
  {
    logo: 'assets/ucsf.svg',
    logoDark: 'assets/ucsf-dark.svg',
    logoAlt: 'UCSF logo',
    org: 'Institute for Human Genetics, UCSF',
    period: 'Sep 2021 – Jun 2022',
    role: 'Visiting Student',
    detail: 'San Francisco, CA · Advisor: <a href="https://shenlab.ucsf.edu" target="_blank" rel="noopener">Prof. Yin Shen</a>'
  },
  {
    logo: 'assets/nku.svg',
    logoDark: 'assets/nku-dark.svg',
    logoAlt: 'Nankai University seal',
    org: 'State Key Lab of Medicinal Chemical Biology, Nankai',
    period: 'Sep 2019 – Jun 2021',
    role: 'Undergraduate Researcher',
    detail: 'Tianjin, China · Advisor: <a href="https://huanglab.cc" target="_blank" rel="noopener">Prof. Xinglu Huang</a>'
  }
];

const AWARDS = [
  { date: '2026–27', title: 'AAAS/Science Program for Excellence in Science', sub: 'One-Year AAAS Membership · AAAS/Science' },
  { date: '2025–26', title: 'Genomics Scholar Award', amount: '$15,000', sub: 'Center for Vertebrate Genomics, Cornell University' },
  { date: '2024–25', title: 'Ray Wu Graduate Fellowship', amount: '$30,554', sub: 'Dept. of Molecular Biology and Genetics, Cornell University' },
  { date: '2023', title: 'Future Scholar Scholarship', amount: '¥75,000', sub: 'Tsinghua University' },
  { date: '2023', title: 'Poling Honors Degree', sub: 'Nankai University' },
  { date: '2021–22', title: 'International Exchange Grant', amount: '¥99,728', sub: 'College of Life Science, Nankai University' },
  { date: '2021', title: 'Academic Progress Scholarship', amount: '¥3,000', sub: 'College of Life Science, Nankai University' }
];

const TEACHING = [
  { date: '2026 FA', title: 'Undergraduate Mentor', sub: 'Faye Hsu · Cornell University' },
  { date: '2026 SP', title: 'Teaching Assistant — BIOMG 3350', sub: 'Principles of Biochemistry: Proteins, Metabolism & Molecular Biology · Cornell University' },
  { date: '2025 FA', title: 'Graduate Rotation Advisor', sub: 'Julia Picker · Cornell University' },
  { date: '2024–26', title: 'Research Mentor', sub: 'Igor Soares Canuto (Virginia Tech) · Remote' }
];

const CONFERENCES = [
  { date: 'May 2026', title: 'CVG Symposium 2026 (Poster)', sub: '“A Universal System for Cell-Type-Specific Chromatin Profiling In Vivo” · Ithaca, NY' },
  { date: 'Apr 2026', title: 'Tri-Repro 2026 (Poster)', sub: '“Gene Regulation Landscape During Drosophila Spermatogenesis” · Ithaca, NY' },
  { date: 'Apr 2025', title: 'Tri-Repro 2025', sub: 'Non-presenting participant · Philadelphia, PA' },
  { date: 'Sep 2021', title: '14th Annual Meeting, Chinese Neuroscience Society', sub: 'Non-presenting participant · Chongqing, China' }
];

const SKILLS = [
  {
    category: 'Programming',
    items: 'Python, R, Shell / Bash, LaTeX, Markdown, HTML5, CSS3'
  },
  {
    category: 'Dry Lab & Workflows',
    items: 'Snakemake, Conda, Docker, AlphaFold2, IGV, deeptools, cooltools, Seurat, ggplot2, edgeR, ChimeraX, ImageJ, Benchling, Zotero'
  },
  {
    category: 'Genomics Assays',
    items: 'CUT&RUN, ChIP-seq, Smart-seq2, ATAC-seq, PRO-cap, Micro-C, Hi-C, CLIP-seq, GRIP-seq, sc(sn)RNA-seq'
  },
  {
    category: 'Molecular Biology',
    items: 'Western Blot, Gibson / Golden Gate / Gateway Cloning, PCA, Transformation, Flow Cytometry, CRISPR, Rapid Protein Depletion (DD, AID, dTAG, Anchor-Away)'
  },
  {
    category: 'Cell Biology & Imaging',
    items: 'Naïve mESC & S2 Cell Maintenance, Transfection, AAV Production, Immunofluorescence, HCR RNA-FISH, DNA-FISH, SABER-FISH, ATAC-see, Confocal Microscopy'
  },
  {
    category: 'Infra & Everyday Tools',
    items: 'VS Code, RStudio, iTerm2, NGINX, Cloudflare, Netdata, Overleaf, BioRender, Adobe Illustrator, Jellyfin'
  }
];

const LINKS = [
  {
    name: "Eamon's Blog",
    url: 'https://www.fanyiming.life/',
    host: 'fanyiming.life',
    desc: 'Biology research notes & essays'
  },
  {
    name: "Warren's Blog",
    url: 'https://wz.anoms.top/',
    host: 'wz.anoms.top',
    desc: 'Tech notes & projects'
  },
  {
    name: 'Kaibo He',
    url: 'https://www.beanpow.top/',
    host: 'beanpow.top',
    desc: 'Robotics & reinforcement learning'
  }
];

/* ==========================================================================
   Rendering & Interactions
   ========================================================================== */

let activePubFilter = 'selected';

function highlightAuthor(authorsStr) {
  return authorsStr.replace(/\bLiu H\b/g, '<span class="author-me">Liu H</span>');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2200);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => fallbackCopy(text, successMsg)
    );
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast('Copy failed — please copy manually');
  }
  document.body.removeChild(ta);
}

function buildPubItemHtml(p, originalIndex) {
  const chips = [];
  if (p.doi) {
    chips.push(`<a class="pub-chip accent" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI ↗</a>`);
  }
  if (p.pmid) {
    chips.push(`<a class="pub-chip" href="https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/" target="_blank" rel="noopener">PMID: ${p.pmid} ↗</a>`);
  }
  if (p.web) {
    chips.push(`<a class="pub-chip" href="${p.web}" target="_blank" rel="noopener">Web Server ↗</a>`);
  }
  if (p.code) {
    chips.push(`<a class="pub-chip" href="${p.code}" target="_blank" rel="noopener">Code ↗</a>`);
  }
  chips.push(
    `<button type="button" class="pub-chip" data-copy-idx="${originalIndex}">${p.bibtex ? 'Copy BibTeX' : 'Copy Citation'}</button>`
  );

  return `
    <li class="pub-item">
      <div class="pub-meta-rail">
        <span class="pub-year">${p.year}</span>
        <span class="pub-badge ${p.type === 'preprint' ? 'preprint' : ''}">${p.firstAuthor ? 'First · ' : ''}${p.badge}</span>
      </div>
      <div class="pub-body">
        <h3 class="pub-title">${p.title}</h3>
        <p class="pub-authors">${highlightAuthor(p.authors)}.</p>
        <p class="pub-venue"><em>${p.venue}</em>. ${p.details}.</p>
        <div class="pub-links">${chips.join('')}</div>
      </div>
    </li>
  `;
}

function bindCopyButtons(container) {
  container.querySelectorAll('[data-copy-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pub = PUBLICATIONS[Number(btn.dataset.copyIdx)];
      if (pub.bibtex) {
        copyText(pub.bibtex, 'Copied BibTeX for ' + pub.title.split(':')[0]);
      } else {
        const cite = `${pub.authors}. ${pub.title}. ${pub.venue}. ${pub.details}.${pub.pmid ? ' PMID: ' + pub.pmid + '.' : ''}`;
        copyText(cite, 'Copied formatted citation');
      }
    });
  });
}

function syncPubFilterPills() {
  document.querySelectorAll('[data-pub-filter]').forEach((b) => {
    const isActive = b.dataset.pubFilter === activePubFilter;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-selected', String(isActive));
  });
}

function renderPublications() {
  const selectedList = document.getElementById('pub-list');
  const moreList = document.getElementById('pub-more-list');
  const moreWrap = document.getElementById('pub-more-wrap');
  const toggleBtn = document.getElementById('pub-toggle-btn');

  const indexed = PUBLICATIONS.map((p, idx) => ({ p, idx }));

  if (activePubFilter === 'selected') {
    const selected = indexed.filter(({ p }) => p.selected);
    const others = indexed.filter(({ p }) => !p.selected);

    selectedList.innerHTML = selected.map(({ p, idx }) => buildPubItemHtml(p, idx)).join('');
    moreList.innerHTML = others.map(({ p, idx }) => buildPubItemHtml(p, idx)).join('');

    bindCopyButtons(selectedList);
    bindCopyButtons(moreList);

    moreWrap.hidden = true;
    toggleBtn.hidden = others.length === 0;
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.textContent = `Show other publications (${others.length}) ↓`;
  } else {
    const filtered = indexed.filter(({ p }) => {
      if (activePubFilter === 'all') return true;
      if (activePubFilter === 'first') return p.firstAuthor;
      if (activePubFilter === 'article') return p.type === 'article';
      return true;
    });

    selectedList.innerHTML = filtered.map(({ p, idx }) => buildPubItemHtml(p, idx)).join('');
    moreList.innerHTML = '';
    bindCopyButtons(selectedList);

    moreWrap.hidden = true;
    toggleBtn.hidden = activePubFilter !== 'all';
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.textContent = 'Show selected only ↑';
  }

  syncPubFilterPills();
}

function renderSoftware() {
  const el = document.getElementById('software-grid');
  el.innerHTML = SOFTWARE.map((s, sIdx) => {
    const actionsHtml = (s.links || []).map((l, lIdx) => {
      if (l.copy) {
        return `<button type="button" class="pub-chip" data-sw-copy="${sIdx}:${lIdx}">${l.label}</button>`;
      }
      return `<a class="pub-chip ${l.accent ? 'accent' : ''}" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`;
    }).join('');

    return `
      <article class="software-card">
        <div>
          <div class="software-head">
            <span class="software-name">${s.name}</span>
            <span class="software-tag mono">${s.tag}</span>
          </div>
          <p class="software-desc">${s.desc}</p>
        </div>
        <div class="software-bottom">
          <div class="software-actions">${actionsHtml}</div>
          <div class="software-foot">
            <span class="software-lang"><span class="lang-dot" style="background:${s.dot};"></span>${s.lang}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  el.querySelectorAll('[data-sw-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [sIdx, lIdx] = btn.dataset.swCopy.split(':').map(Number);
      const repo = SOFTWARE[sIdx];
      copyText(repo.links[lIdx].copy, 'Copied clone command for ' + repo.name);
    });
  });
}

function renderProtocols() {
  const el = document.getElementById('protocols-grid');
  if (!el) return;
  el.innerHTML = PROTOCOLS.map((p) => {
    const availCount = (p.available || []).length;
    const statusHtml = availCount > 0
      ? `<span class="protocol-status available mono">${availCount} available</span>`
      : `<span class="protocol-status mono">On request</span>`;

    const availHtml = availCount > 0
      ? `<div class="protocol-available">${p.available.map((l) => `<a class="pub-chip accent" href="${l.href}">${l.label}</a>`).join('')}</div>`
      : '';

    const upcomingHtml = (p.upcoming || []).length > 0
      ? `<div class="protocol-upcoming">
          <div class="protocol-assays">${p.upcoming.map((a) => `<span class="assay-chip mono">${a}</span>`).join('')}</div>
        </div>`
      : '';

    return `
      <article class="protocol-card">
        <div class="protocol-head">
          <span class="protocol-category mono">${p.category}</span>
          ${statusHtml}
        </div>
        <h3 class="protocol-title">${p.title}</h3>
        <p class="protocol-desc">${p.desc}</p>
        ${availHtml}
        ${upcomingHtml}
      </article>
    `;
  }).join('');
}

function renderTimeline(targetId, items) {
  const el = document.getElementById(targetId);
  el.innerHTML = items.map((item) => `
    <div class="timeline-item">
      <div class="logo-box">
        <img class="logo-light" src="${item.logo}" alt="${item.logoAlt}" />
        <img class="logo-dark" src="${item.logoDark}" alt="" aria-hidden="true" />
      </div>
      <div>
        <div class="timeline-top">
          <span class="timeline-org">${item.org}</span>
          <span class="timeline-period">${item.period}</span>
        </div>
        <div class="timeline-role">${item.role}</div>
        <div class="timeline-detail">${item.detail}</div>
      </div>
    </div>
  `).join('');
}

function renderCompactRows(targetId, rows) {
  const el = document.getElementById(targetId);
  el.innerHTML = rows.map((r) => `
    <li class="compact-row">
      <span class="row-date">${r.date}</span>
      <div class="row-main">
        <span class="row-title">${r.title}${r.amount ? `<span class="row-amount">${r.amount}</span>` : ''}</span>
        <span class="row-sub">${r.sub}</span>
      </div>
    </li>
  `).join('');
}

function renderSkills() {
  const el = document.getElementById('skills-grid');
  el.innerHTML = SKILLS.map((g) => `
    <div class="skill-group">
      <h3 class="skill-category">${g.category}</h3>
      <p class="skill-items">${g.items}</p>
    </div>
  `).join('');
}

function renderLinks() {
  const el = document.getElementById('links-grid');
  if (!el) return;
  el.innerHTML = LINKS.map((item) => `
    <a class="link-card" href="${item.url}" target="_blank" rel="noopener">
      <div class="link-card-top">
        <span class="link-card-name">${item.name}</span>
        <span class="link-card-arrow mono" aria-hidden="true">↗</span>
      </div>
      <span class="link-card-host mono">${item.host}</span>
      ${item.desc ? `<span class="link-card-desc">${item.desc}</span>` : ''}
    </a>
  `).join('');
}

function setupControls() {
  // Theme toggle
  const toggleBtn = document.getElementById('theme-toggle');
  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('cv-theme', next); } catch (e) {}
    showToast(next === 'dark' ? 'Switched to dark mode' : 'Switched to light mode');
  });

  // Publication filter pills
  document.querySelectorAll('[data-pub-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePubFilter = btn.dataset.pubFilter;
      renderPublications();
    });
  });

  // Secondary expand / collapse button synced with filter pills
  const pubToggleBtn = document.getElementById('pub-toggle-btn');
  if (pubToggleBtn) {
    pubToggleBtn.addEventListener('click', () => {
      activePubFilter = activePubFilter === 'selected' ? 'all' : 'selected';
      renderPublications();
    });
  }

  // Copy email button in Protocols reach-out card
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyText('hl2522@cornell.edu', 'Copied hl2522@cornell.edu');
    });
  }

  // Scroll-spy active nav link & floating side-rail link (reliable for both short and tall sections)
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const railLinks = Array.from(document.querySelectorAll('.side-rail-link'));
  const navSections = navLinks
    .map((l) => ({ link: l, el: document.querySelector(l.getAttribute('href')) }))
    .filter((item) => item.el);
  const railSections = railLinks
    .map((l) => ({ link: l, el: document.querySelector(l.getAttribute('href')) }))
    .filter((item) => item.el);

  function pickCurrent(list) {
    // Use ~42% down the viewport (clamped 140–400 px) so shorter lower sections like
    // #skills stay active over a meaningful scroll range before #links takes over at the bottom.
    const anchor = Math.max(140, Math.min(400, Math.round(window.innerHeight * 0.42)));
    const marker = window.scrollY + anchor;
    let current = list[0];
    for (const item of list) {
      if (item.el.offsetTop <= marker) current = item;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      const last = list[list.length - 1];
      if (last.el.offsetTop <= window.scrollY + window.innerHeight * 0.8) {
        current = last;
      }
    }
    return current;
  }

  function updateActiveNav() {
    const currentNav = pickCurrent(navSections);
    navLinks.forEach((l) => l.classList.toggle('active', currentNav && l === currentNav.link));
    if (railSections.length) {
      const currentRail = pickCurrent(railSections);
      railLinks.forEach((l) => l.classList.toggle('active', currentRail && l === currentRail.link));
    }
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('resize', updateActiveNav, { passive: true });
  window.addEventListener('hashchange', updateActiveNav);
  window.addEventListener('load', updateActiveNav);
  window.addEventListener('pageshow', updateActiveNav);
  updateActiveNav();
}

/* Boot */
renderPublications();
renderSoftware();
renderProtocols();
renderTimeline('education-list', EDUCATION);
renderTimeline('experience-list', EXPERIENCE);
renderCompactRows('awards-list', AWARDS);
renderCompactRows('teaching-list', TEACHING);
renderCompactRows('conference-list', CONFERENCES);
renderSkills();
renderLinks();
setupControls();
