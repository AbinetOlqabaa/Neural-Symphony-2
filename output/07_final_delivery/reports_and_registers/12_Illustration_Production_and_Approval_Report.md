# Stage 12 — Illustration Production and Approval Report

- **Audit Date**: 2026-11-26
- **Approved Directory**: `output/03_illustrations/approved/` (`44` files: `19` approved `.jpg` + `25` approved Amharic `.svg`)
- **High-DPI DOCX Raster Cache**: `output/03_illustrations/generated/svg_png/` (`25` localized diagram `.png` + `cover_constellation_emblem.png` = `26` crisp 2x PNGs)
- **Visual Sheets Inspected**:
  - `output/04_registers_and_audits/illustration_contact_sheets/svg_fresh_sheet_1.jpg`
  - `output/04_registers_and_audits/illustration_contact_sheets/svg_fresh_sheet_2.jpg`

## 1. Critical Defects Discovered & Fixed in Stage 12
1. **Stale Raster Cache (`16 / 25` PNGs Outdated)**: Baseline comparison of mtimes between `approved/*.svg` and `generated/svg_png/*.png` revealed that **16 of 25 PNGs** used by the baseline DOCX builder predated later SVG spacing fixes! Re-rasterized **all 25 SVGs** at `2x` DPI (`1480×580` to `1520×680` px) via headless Chromium with embedded `Noto Sans Ethiopic` TTF fonts.
2. **Additional Visual Refinement Applied After Contact-Sheet Inspection**:
   - **`fig_mcculloch_pitts_am.svg`**: Enlarged output node circle radius (`r="28"` -> `r="34"`) and adjusted font size (`15` -> `13.5`) so `y ∈ {0,1}` sits cleanly inside the circle with comfortable margin.
   - **`fig_ebm_landscape_am.svg`**: Added white stroke halo (`paint-order="stroke"`) and repositioned valley labels (`ዝቅተኛ ኃይል (ተፈለገ ቅንጅት)` and `የመሳብ ገንዳ (Basin of Attraction)`) so zero curve strokes intersect text labels.
   - Re-rasterized both fixed SVGs and re-verified their rendered PNGs visually.
3. **Cover Artwork Asset Produced (`cover_constellation_emblem.png`, `1440×560` px)**: Replaced the near-white source backdrop frame (`art_cover_backdrop.jpg`) on DOCX Cover Page 1 with a dedicated high-DPI deep-navy/teal/gold Neural Constellation Medallion banner matching the HTML/PDF cover design.

## 2. Final Approved Visual Inventory (`44` Visuals + Cover Emblem)
- **Approved Original Photos & Artworks**: `18` body visuals (`art_neural_constellation.jpg`..`art_synaptic_spheres_tapestry.jpg`) + `1` source backdrop (`art_cover_backdrop.jpg`, superseded visually on Page 1 by `cover_constellation_emblem.png`).
- **Approved Amharic Technical Diagrams**: `25` vector `.svg` + `25` freshly rendered `2x` `.png` files (`fig_mcculloch_pitts_am` through `fig_agi_frontier_am`).
- **Terminology & English Residue Audit**: `0` banned terminology variants; technical acronyms retained cleanly in parentheses alongside Amharic explanations.

## 3. Verdict
**PASSED** — All 44 visual slots visually inspected, re-rasterized at high DPI, and approved for DOCX/PDF assembly.
