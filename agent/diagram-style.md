# Scientific Diagram & Schematic Design Principles

Author-specific visual design philosophy distilled from iterative reviews of inline SVG schematics, structural diagrams, and interactive figures across `liuhj.org` (SPRI beads, ATAC-seq, Tn5/Nextera, S2 DIY freezing box, Error-Prone PCR, and chemical syntheses).

Read this alongside [`IPO.md`](IPO.md) (Workflow 6) and [`protocol-checklist.md`](protocol-checklist.md) whenever creating or revising a figure.

---

## 1. Visual Economy: Richer Drawings, Fewer Words

- **Show the mechanism, trim the labels**: Remove filler sentences, redundant captions, and explanatory clutter inside the SVG canvas. Put extended rationale in `<figcaption>` or procedure text, not squeezed into diagram boxes.
- **Avoid both extremes**: Neither overly abstract blobs ("mystery circles") nor photorealistic hyper-detail that muddies readability at US Letter PDF scale. Aim for crisp, intuitive textbook schematics (clear silhouettes, balanced whitespace).
- **Avoid brand lock-in inside mechanism figures**: Keep generic workflow steps vendor-neutral (e.g., draw `"Cleanup"` instead of `"SPRI"` when PCI or spin columns also apply). Cite commercial kits only in the step or table that actually uses them.
- **Label mysterious visual objects (or remove them)**: Never put unexplained colored dots, balls, or legend bullets on a figure. If a legend uses colored dots (e.g., buffer states for loading vs. salt stop), readers will hunt for matching dots on the graphic—use clean text chips or state labels instead.

---

## 2. Zero Clipping & Geometry Hygiene

- **No stroke crossing through unrelated geometry**:
  - **DNA helices & rungs**: Draw continuous smooth Bézier or high-density sinusoidal strands (never choppy line segments). Clip base-pair rungs strictly inside the helix envelope so they never poke past peaks or troughs.
  - **Dashed lines**: Adjust dash length/gaps so `stroke-dasharray` never ends abruptly with an awkward half-dash stub.
  - **Arrowheads**: Prefer standalone `<polygon>` arrowheads (or exact shaft shortening / `refX` math) so the line shaft never protrudes past the triangle tip or sloped edges at any zoom or PDF DPI.
  - **Enzymes vs. DNA**: Keep active-site DNA unobstructed. Example (`Taq`): a unified closed-left C-clamp wrapping smoothly around dsDNA (DNA in foreground) with a wide-open right mouth leaving ~4 px clear air above and below both strands, and no decorative internal fold arcs. Example (`Tn5`): clearly depict which oligo bases sit *inside* the binding cleft vs. overhanging *outside* (`s5`/`s7`).
  - **Tubes, boxes, and containment**: Draw closed microcentrifuge tubes with tapered/pointed bottoms and crisp pipette tips (no stray diagonal cap lines). Clip pellets, liquid phases, and droplets strictly inside `<clipPath>`. Keep wall separation clean in nested containers (e.g., DIY double-EPS freezing box).
  - **Stacked icons**: Give foreground chemical structures/cards an **opaque `var(--bg)` backing pass** beneath translucent fills so background echoes never bleed through letters or bonds.
- **Smooth joints at phase transitions**: Match helix phase (`phase0`) or Bézier tangent explicitly where a double helix unwinds into a single-stranded template overhang so there is zero vertical jump or kink.

---

## 3. Scientific & Structural Accuracy First

- **Anchor cartoons in real structure**: When depicting proteins/complexes (e.g., Tn5 synaptic complex), reference real crystallography (`PDB 1MUS`: N-term DNA-binding, catalytic RNase H-like core, C-term dimerization arm) with continuous backbone chains (no disconnected residue gaps).
- **Use interactive 3D when 2D depth fails**: If overlapping ribbons or perspective hide key geometry, build a rotatable 3D `<canvas>` viewer with:
  - Subtle **dimming of the `"Front"` badge** once the user rotates away from the default view.
  - An explicit **auto-rotate / reset** control.
  - A **zoom slider with live numeric zoom readout** (rather than blind `+`/`−` buttons).
  - Clean depth-sorted hydrogen bonds/rungs that never pierce strands.
- **Exact molecular & chemical notation**:
  - Verify DNA polarity (`3′ → 5′` template, `5′ → 3′` nascent synthesis) and exact **`3′-OH`** vs. **`5′-P`** positions on transferred/non-transferred strands.
  - Verify hydrogen-bond counts (`A = T` double bond, `G ≡ C` triple bond — never `A ≡ T`).
  - Prefer **minimalist skeletal chemical structures** over plain labeled rectangles when identity matters (e.g., `dNTP` = 3-circle triphosphate tail + deoxyribose pentagon with ring-O apex + bicyclic purine `A`/`G` vs. monocyclic pyrimidine `C`/`T`; epoxide `O` at top apex; `-OH` on independent vertical stems; stacked atom-balanced equations `⟶` / `⇄` for multi-step syntheses).
  - Show explicit **`A/G/C/T` sequences** and zoom callouts where sequence boundaries or adapter loading matter (e.g., Nextera `s5–ME/ME-rev` and `ME-rev/ME–s7`), and explicitly note whether cleavage/nicking is random or sequence-biased.
- **Eliminate symbol ambiguity**: Never use shorthand that reads like a different biological process. For example, write **`mispair: A×C · T×G`** rather than bare `A × C` (easily misread as an `A → C` transversion).
- **Represent physical mechanisms directly**: Visualize excluded-volume crowding (e.g., staggered PEG coils beside DNA retention regimes) rather than leaving key mechanisms purely in prose.
- **Label qualitative scope honestly**: Mark qualitative curves `"schematic"` and extended regimes `"extrapolated schematic"`; never fabricate quantitative data.

---

## 4. Consistency Across Panels, Figures & Site

- **One color = one identity**: Lock a single color per domain, strand, or nucleotide across *every* panel and figure in a protocol.
  - Audit new labels against existing colors before finalizing (e.g., `ME-rev` stays identical across Figs 1–3; N-term/C-term colors must not collide with `s5`/`s7`; `dA` teal, `dT` crimson, `dG` amber, `dC` blue stay identical across both standard and mutagenic panels).
  - Show concentration/stoichiometry differences via **stacking/count + concise text (e.g., `1.0 mM (5× ↑)`)**, not by recoloring a molecule away from its identity hue.
- **Synchronize shared silhouettes**: Whenever you upgrade a repeated entity (e.g., `Tn5` shape or DNA helix style) in one figure, propagate the exact silhouette to all companion figures in the same protocol so the whole page reads as one visual system.
- **Recognizable, understated icons**:
  - Bar magnets: clean two-tone red/slate blocks with traditional **`N` / `S`** letters (avoid wavy magnetic-field arcs and redundant `"MAG"` labels).
  - Supernatant vs. pellet steps: visually distinguish where the magnet sits, where beads collect, and which liquid phase the pipette tip removes.

---

## 5. Interactive Controls Restraint

- Keep interactive ranges comprehensive andaxis ticks fine enough to read clearly (e.g., `0.1–3.0×` single-sided SPRI slider).
- Keep preset counts compact for mobile viewports (e.g., 4 double-sided examples rather than 5) and drop low-value labels (e.g., omit `SS2`/`PCR` tags on generic `1.0×`/`1.8×` presets).
- Hide all interactive controls in `@media print` and skip them in HTML/Markdown exports.

---

## 6. Theme Parity, Print Parity & Mandatory Visual QA

- **Scoped CSS variables**: Every inline `<svg>` defines explicit light, `html[data-theme="dark"]`, and `@media print` light-on-white tokens. Never reference undefined CSS variables (e.g., verify tokens exist in `styles.css` so dark-mode cards/overlays never turn transparent).
- **Respect target PDF pagination**: Tune `@media print` `max-height` so added/expanded figures do not push orphan trailing pages; re-export affected PDFs after every diagram edit.
- **Inspect actual rendered pixels before pushing**:
  - Visually review **both light and dark modes**, zoomed active sites (catching tiny overlaps invisible at thumbnail scale), and **exported PDF pages** at `high` resolution.
- **Surgical edits**: When asked to adjust one figure or remove a specific line, modify *only* what was requested—do not silently restyle an adjacent approved figure.
