/* ==========================================================================
   Shared Wet-Lab Protocol Catalog — Single Source of Truth for liuhj.org
   Consumed by both the homepage (app.js) and the archive (protocols/index.html).
   ========================================================================== */

window.PROTOCOLS_CATALOG = [
  {
    slug: 'buffers',
    category: 'Solutions & Reagents',
    title: 'Buffers & Recipes',
    desc: 'Stock buffers and everyday lab reagents.',
    available: [
      {
        label: 'Buffers →',
        title: 'Buffers & Stock Recipes',
        file: 'buffers.html',
        pdf: 'Buffers_Stock_Recipes.pdf',
        rev: 'rev.1.2',
        updated: 'Oct 29, 2026',
        meta: '6 stock recipes',
        summary: '10× PBS, PBSTx, 10× TBST (standard & alt), 1 M Tris-HCl (pH 7.9), 1× TE, and 50× TAE with live batch volume scalers.',
        tags: ['PBS', 'PBSTx', 'TBST', 'Tris-HCl', 'TE', 'TAE', 'stock', 'buffer', 'scaler']
      },
      {
        label: '6× DNA Loading Buffer →',
        title: '6× DNA Loading Buffer (Glycerol-Based)',
        file: 'dna-loading-buffer.html',
        pdf: '6x_DNA_Loading_Buffer.pdf',
        rev: 'rev.1.3',
        updated: 'Oct 29, 2026',
        meta: 'Store at RT / 4 °C / −20 °C',
        summary: 'Glycerol-based 6× gel loading dye with bromophenol blue and xylene cyanol FF, synced recipe & prep batch scaler.',
        tags: ['agarose', 'gel', 'electrophoresis', 'glycerol', 'BPB', 'XCFF', 'dye']
      },
      {
        label: 'TRIzol →',
        title: 'TRIzol Reagent',
        file: 'trizol.html',
        pdf: 'TRIzol.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 15, 2025',
        meta: 'Store at RT · pH 4.10',
        summary: 'Homemade monophasic acid guanidinium thiocyanate–phenol reagent (GTC, NH₄SCN, NaOAc, glycerol, acid phenol) with batch scalers.',
        tags: ['RNA', 'extraction', 'phenol', 'guanidinium', 'GTC', 'NH4SCN', 'fume hood']
      },
      {
        label: 'Nucleic Acid Decontaminant →',
        title: 'Nucleic Acid Decontaminant',
        file: 'nucleic-acid-decontaminant.html',
        pdf: 'Nucleic_Acid_Decontaminant.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 27, 2026',
        meta: 'Prepare fresh · Use at RT',
        summary: 'CuSO₄ / L-ascorbic acid / H₂O₂ Fenton-like PCR decontamination spray with mechanism SVG and commercial comparison.',
        tags: ['PCR', 'decontamination', 'CuSO4', 'ascorbic acid', 'H2O2', 'Fenton', 'DNA spray']
      },
      {
        label: 'RT-Stable Proteinase K →',
        title: 'RT-Stable Proteinase K',
        file: 'proteinase-k.html',
        pdf: 'Proteinase_K.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 27, 2026',
        meta: 'Store at RT ≥18 mo',
        summary: '20 mg/mL Proteinase K storage solution (Tris-HCl pH 7.8, CaCl₂, trehalose, 50% glycerol, ProClin 300) validated ≥18 mo at RT.',
        tags: ['protease', 'trehalose', 'glycerol', 'ProClin 300', 'CaCl2', 'lysis', 'room temperature']
      }
    ]
  },
  {
    slug: 'core-benchwork',
    category: 'Core Benchwork',
    title: 'Nucleic Acid & Protein',
    desc: 'Nucleic acid and protein extraction, purification, and prep.',
    available: [
      {
        label: 'Phenol-Chloroform →',
        title: 'Phenol-Chloroform DNA Extraction',
        file: 'phenol-chloroform.html',
        pdf: 'Phenol_Chloroform_DNA_Extraction.pdf',
        rev: 'rev.1.8',
        updated: 'Nov 24, 2026',
        meta: 'Incl. phase-lock DLC',
        summary: 'PCI extraction, chloroform back-extraction, live ethanol precipitation calculator, and homemade phase-lock tube guide.',
        tags: ['PCI', 'DNA', 'extraction', 'ethanol precipitation', 'GlycoBlue', 'phase-lock', 'chloroform']
      },
      {
        label: 'SPRI / AMPure Beads →',
        title: 'SPRI / AMPure XP Beads Purification',
        file: 'spri-beads.html',
        pdf: 'SPRI_Beads_Purification.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 29, 2026',
        meta: '~30–40 min',
        summary: 'Single- & double-sided size selection (0.55×/+0.20×), interactive 0.1–3.0× retention simulator, PEG carry-over calculator, and DIY Sera-Mag recipe.',
        tags: ['SPRI', 'AMPure', 'Sera-Mag', 'PEG', 'size selection', 'double-sided', 'DNA cleanup', 'magnetic beads', 'DIY']
      },
      {
        label: 'PEG Miniprep →',
        title: 'PEG Precipitation Miniprep',
        file: 'peg-miniprep.html',
        pdf: 'PEG_Precipitation_Miniprep.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 26, 2026',
        meta: 'Plasmid prep',
        summary: 'PEG 8000 precipitation plasmid miniprep with 7.5 M NH₄OAc cleanup and high-speed wash/air-dry workflow.',
        tags: ['plasmid', 'miniprep', 'PEG-8000', 'NH4OAc', 'DNA', 'transfection']
      },
      {
        label: 'Endo-Free Miniprep →',
        title: 'Endotoxin-Free Plasmid Miniprep',
        file: 'endo-free-miniprep.html',
        pdf: 'Endotoxin_Free_Plasmid_Miniprep.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 28, 2026',
        meta: 'ETR: Store at 4 °C',
        summary: 'Homemade P1 / P2 / N3 / blue 10% Triton X-114 ETR buffer set with cloud-point phase-separation diagram and live scalers.',
        tags: ['plasmid', 'endotoxin', 'Triton X-114', 'ETR', 'P1', 'P2', 'N3', 'miniprep']
      },
      {
        label: 'Western Blot →',
        title: 'Western Blot',
        file: 'western-blot.html',
        pdf: 'Western_Blot.pdf',
        rev: 'rev.1.10',
        updated: 'Mar 12, 2026',
        meta: 'Sections I–IX',
        summary: 'Lysis/WB buffers, interactive SDS-PAGE % gel calculator, wet & semi-dry transfer sandwich SVGs, and validated antibodies.',
        tags: ['protein', 'immunoblot', 'SDS-PAGE', 'transfer', 'PVDF', 'antibody', 'RIPA', 'ECL']
      },
      {
        label: 'Rabbit pAb Production →',
        title: 'Rabbit Polyclonal Antibody Production',
        file: 'rabbit-pab.html',
        pdf: 'Rabbit_Polyclonal_Antibody_Production.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 28, 2026',
        meta: 'Overall ~8–12 wk',
        summary: 'Antigen prep, 6:4:10 Freund’s CFA/IFA W/O emulsion scaler, CNBr-Sepharose 4B & pre-activated resin coupling, and affinity purification.',
        tags: ['antibody', 'polyclonal', 'rabbit', 'Freund', 'CNBr', 'affinity purification', 'antigen']
      },
      {
        label: 'Homemade Ni-IDA Resin →',
        title: 'Homemade Ni-IDA Resin',
        file: 'ni-ida-resin.html',
        pdf: 'Homemade_Ni_IDA_Resin.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 28, 2026',
        meta: 'Synthesis ~19–20 h',
        summary: 'Epichlorohydrin activation, iminodiacetic acid coupling, NiSO₄ charging on Sepharose CL-4B/6B/4FF/6FF, and His-tag purification.',
        tags: ['His-tag', 'Ni-IDA', 'Ni-NTA', 'Sepharose', 'protein purification', 'affinity resin', 'IMAC']
      }
    ]
  },
  {
    slug: 'molecular-engineering',
    category: 'Molecular Engineering',
    title: 'Cloning & Perturbation',
    desc: 'Cloning, genome editing, and protein degradation.',
    available: [
      {
        label: 'Competent DH5α (Inoue) →',
        title: 'Competent E. coli DH5α (Inoue Method)',
        file: 'competent-cells.html',
        pdf: 'Competent_E_coli_Inoue.pdf',
        rev: 'rev.1.1',
        updated: 'Dec 28, 2026',
        meta: 'Overall 2–4 d',
        summary: 'Ultra-competent DH5α prep with 0.5 M PIPES/HEPES, Inoue TB, SOB/SOC scalers, LN₂ snap-freezing, and CFU/µg calculator.',
        tags: ['E. coli', 'DH5a', 'Inoue', 'transformation', 'SOB', 'SOC', 'PIPES', 'cloning']
      },
      {
        label: 'Gibson Assembly →',
        title: 'Enhanced Gibson Assembly',
        file: 'gibson-assembly.html',
        pdf: 'Enhanced_Gibson_Assembly.pdf',
        rev: 'rev.1.5',
        updated: 'Aug 3, 2025',
        meta: '5× IRM / 2× Mix',
        summary: 'Isothermal cloning master mixes (5× IRM & 2× Gibson Mix with ET SSB) and live vector/insert molar ratio calculator.',
        tags: ['cloning', 'Gibson', 'IRM', 'ET SSB', 'isothermal assembly', 'plasmid', 'molar ratio']
      },
      {
        label: 'Error-Prone PCR →',
        title: 'Error-Prone PCR',
        file: 'error-prone-pcr.html',
        pdf: 'Error_Prone_PCR.pdf',
        rev: 'rev.1.1',
        updated: 'Jan 1, 2027',
        meta: 'Overall ~3 h',
        summary: 'Random mutagenesis via Mn²⁺-supplemented Taq and unbalanced dNTPs (plus 2× pre-mix option), live volume/rate calculator, DpnI & SPRI cleanup.',
        tags: ['PCR', 'error-prone', 'epPCR', 'mutagenesis', 'random', 'MnCl2', 'Taq', 'library', 'cloning', 'DpnI']
      }
    ]
  },
  {
    slug: 'chromatin-3d-genome',
    category: 'Sequencing · Chromatin',
    title: 'Chromatin & 3D Genome',
    desc: 'Chromatin profiling and 3D genome assays.',
    available: [
      {
        label: 'Native ATAC-seq →',
        title: 'Native ATAC-seq',
        file: 'atac-seq.html',
        pdf: 'Native_ATAC_seq.pdf',
        rev: 'rev.1.6',
        updated: 'Aug 3, 2025',
        meta: 'Vazyme TD502',
        summary: 'Low-input native ATAC-seq (20–5,000 cells) with Digitonin lysis, Vazyme TTE V5 tagmentation, index PCR, and SPRI size selection.',
        tags: ['ATAC-seq', 'chromatin', 'accessibility', 'Tn5', 'TTE', 'Vazyme', 'TD502', 'TD202', 'Digitonin', 'lambda DNA', 'spike-in', 'NGS']
      },
      {
        label: 'Tn5 & Nextera →',
        title: 'Tn5 Transposase & Nextera',
        file: 'tn5-nextera.html',
        pdf: 'Tn5_Nextera_Transposase.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 31, 2026',
        meta: '3 d prep · 1 h load',
        summary: 'In-house pTXB1-Tn5 purification (chitin/intein), standard & indexed ME oligo loading, interactive 3D PDB 1MUS viewer, and Nextera mechanism.',
        tags: ['Tn5', 'Nextera', 'transposase', 'pTXB1', 'ATAC-seq', 'Smart-seq2', 'sci-ATAC', 'CUT&Tag', 'ME', 'ME-rev', 'index loading', 'chitin', 'PDB 1MUS', '3D']
      }
    ]
  },
  {
    slug: 'rna-single-cell',
    category: 'Sequencing · RNA & SC',
    title: 'RNA & Single-Cell Assays',
    desc: 'Bulk, low-input, and single-cell RNA sequencing.',
    available: [
      {
        label: 'Smart-seq2 →',
        title: 'Smart-seq2',
        file: 'smart-seq2.html',
        pdf: 'Smart_seq2.pdf',
        rev: 'rev.2.9',
        updated: 'Jan 12, 2026',
        meta: 'Low-input / scRNA-seq',
        summary: 'Full-length cDNA & sequencing library workflow: SSIV/SSII RT options, Pre-mix 1–3 reaction scalers, Vazyme TTE & NEB E3340 prep.',
        tags: ['RNA-seq', 'single-cell', 'cDNA', 'SSIV', 'SSII', 'TSO', 'Tn5', 'TTE', 'NEB E3340', 'NGS']
      }
    ]
  },
  {
    slug: 'cell-culture-imaging',
    category: 'Cells & Microscopy',
    title: 'Cell Culture & Imaging',
    desc: 'Cell maintenance, staining, and microscopy.',
    available: [
      {
        label: 'Immunofluorescence →',
        title: 'Immunofluorescence',
        file: 'immunofluorescence.html',
        pdf: 'Immunofluorescence.pdf',
        rev: 'rev.1.8',
        updated: 'Aug 27, 2026',
        meta: 'Cells & wholemount',
        summary: 'Buffer P & 3% BSA blocking buffer scalers, fixation, permeabilization, primary/secondary staining, and mounting.',
        tags: ['IF', 'microscopy', 'fixation', 'BSA', 'DAPI', 'antibody', 'confocal', 'staining']
      },
      {
        label: 'DNA-FISH →',
        title: 'DNA-FISH',
        file: 'dna-fish.html',
        pdf: 'DNA_FISH.pdf',
        rev: 'rev.1.2',
        updated: 'Nov 3, 2026',
        meta: 'In-tube & On-slide',
        summary: 'IF-FISH workflow supporting in-tube and on-slide modes, mouse & Drosophila probe oligo tables, and scaled hybridization buffers.',
        tags: ['FISH', 'IF-FISH', 'SABER', 'probe', 'oligo', 'formamide', 'Drosophila', 'mouse', 'chromatin imaging']
      },
      {
        label: 'S2 Cell Culture →',
        title: 'Drosophila S2 Cell Culture',
        file: 's2-cell-culture.html',
        pdf: 'Drosophila_S2_Cell_Culture.pdf',
        rev: 'rev.1.0',
        updated: 'Dec 29, 2026',
        meta: '3–4 d recovery',
        summary: 'DGRC-aligned M3-BPYE & 10% DMSO freezing media scalers, heat-inactivation SVG, hemocytometer/cryo calculator, and troubleshooting.',
        tags: ['Drosophila', 'S2', 'cell culture', 'M3-BPYE', 'FBS', 'freezing', 'cryopreservation', 'hemocytometer']
      },
      {
        label: 'Polytene Chromosome →',
        title: 'Polytene Chromosome Squash',
        file: 'polytene-chromosome.html',
        pdf: 'Polytene_Chromosome_Squash.pdf',
        rev: 'rev.1.0',
        updated: 'Apr 7, 2026',
        meta: '1 h + O/N + 1 h',
        summary: 'Drosophila salivary gland dissection, Sigmacote coverslips, 2% FMA / 45% AcOH fixation, LN₂ freeze-cracking, and QC micrographs.',
        tags: ['Drosophila', 'polytene', 'salivary gland', 'squash', 'Sigmacote', 'LN2', 'IF', 'microscopy']
      }
    ]
  }
];

window.HOWTO_GUIDES = [
  {
    slug: 'guideline',
    title: 'How I Write Protocols',
    file: 'guideline.html',
    pdf: 'Protocol_Writing_Guideline.pdf',
    rev: 'rev.1.0',
    updated: 'Dec 26, 2026',
    desc: 'Formatting standard, reagent checklists, physical-state subscripts, color callouts, inline mini buffers, and thermal cycler tables.',
    tags: ['guide', 'formatting', 'standard', 'Nature Protocols', 'checklist', 'template', 'writing']
  }
];
