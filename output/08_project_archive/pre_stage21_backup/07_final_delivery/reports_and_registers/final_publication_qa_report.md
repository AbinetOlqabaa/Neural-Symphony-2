# Stage 14 — Final Publication Quality Assurance Report

- **Project**: *The Neural Symphony: A Poetic Journey Through the Mind-Machine Romance* — Amharic Publication Edition (`ኒውራል ሲምፎኒ፦ በአእምሮና በማሽን መካከል የተካሄደ ግጥማዊ የፍቅር ጉዞ`)
- **QA Date**: 2026-11-26
- **Source Authority**: `Neural_Symphony.pdf` (SHA-256: `8beea3a8a9ff70095e636011991414088c6461ff281a6f14cb7d9940a1942c71` — **100% Untouched**)
- **Overall Stage 14 Verdict**: **APPROVED FOR PUBLICATION RELEASE (READY)**

## 1. Deliverable Inventory & Technical Integrity
| Deliverable | Path | Verified Size / Structure | Integrity Digest / Check |
|---|---|---|---|
| Master Print PDF (ISO B5) | `output/06_publication_layout/The_Neural_Symphony_Amharic_B5.pdf` | `2.4 MB`, **150 pages**, `176.02 mm × 250.11 mm` (`498.96 × 708.96 pt`) | `sha256: 1d1ed79c0d8a63fc3613a3156d794b94359d330fcad001dad9b93cfed5f1dde8` |
| Master Editable DOCX | `output/05_compiled_manuscript/The_Neural_Symphony_Amharic.docx` | `1.65 MB`, ISO B5, **1,310 paragraphs**, **43** embedded figures | `unzip -t`: No errors (`sha256: bba197925465c17bf4764bfa27080a35c1f8c43e97a5dd6de4f3aa9d3d4cc777`) |
| Compiled Master Markdown | `output/05_compiled_manuscript/The_Neural_Symphony_Amharic.md` | `400 KB` (`57 / 57` complete units separated cleanly) | `sha256: b09e616a5a87b21ddbb663dd936b02d57f3e3a69a27faceadce2fe60f2a22c25` |
| Approved Illustrations & Diagrams | `output/03_illustrations/approved/` | **44 files** (`19` clean JPGs + `25` Ethiopic SVG diagrams) | `svg_gallery_fixed.png` visual pass — zero overlaps or English residue |

## 2. Typographic, Font & Dynamic Pagination Audits
- **Embedded PDF Fonts Verified**:
  - `NotoSerifEthiopic-Regular`, `NotoSerifEthiopic-Bold` (body prose)
  - `NotoSansEthiopic-Regular`, `NotoSansEthiopic-Bold` (cover, headings, TOC, captions, running headers/footers)
  - `LiberationSans` / `LiberationSerif` / `DejaVuSansMono` (Latin parentheticals, italics, and inline technical formulas)
  - Binary font object count: `/FontFile2: 13`, `/CIDFontType2: 13` (all glyphs subset-embedded cleanly).
- **Dynamic Two-Pass Pagination Verification (`render_b5_pdf.ts --verify`)**:
  - **TOC Anchors**: `53 / 53` numbered & unnumbered book divisions resolved strictly monotonically (`Preface p.7`, `Part I p.9`, `Ch. 1 p.10` ... `Ch. 18 p.81` ... `Ch. 37 p.138`, `Glossary p.141`, `Index p.144`, `Source Variant Appendix p.147`).
  - **Index Page Remapping**: `65 / 65` entries recalculated directly against Pass-1 Ethiopic text runs using whitespace normalization (`Aristotle 10`, `Rumelhart, David 45, 51`, etc.). Source-absent `Augustine` flagged transparently (`— (በዋናው ጽሑፍ አልተጠቀሰም)`).
  - **Deduplicated Repeated Source Headers**: `34` redundant page-2 chapter headers stripped automatically across Ch. 21–37 without removing any prose.

## 3. Visual Rendering QA Summary (Chromium Headless Inspection)
- **Cover & Front Matter (`pdf_check_cover_fixed.png`, `pdf_check_front.png`)**:
  - Earlier blank-white `art_cover_backdrop.jpg` overlay defect on Cover Page 1 was fixed: Page 1 now displays a deep navy-to-teal frame with subtle backdrop texture, gold inner rule, luminous vector Neural Constellation medallion, and centered Amharic typography.
  - Copyright (`p. 2`), Dedication (`p. 3`), TOC (`pp. 4–5`), Author's Note (`p. 6`), and Preface (`pp. 7–8`) display balanced margins and clean Ethiopic glyph shaping.
- **Body Chapters, Diagrams & Callouts (`pdf_check_mid.png`, `pdf_check_back.png`)**:
  - All 25 Amharic SVG diagrams (`fig_mcculloch_pitts_am.svg` through `fig_agi_frontier_am.svg`) verified in full-width vector clarity with zero label/border clipping (`#9 ReLU`, `#19 EBM`, `#22 ImageNet` fixes re-verified).
  - Chapter blockquotes, math formula boxes, `SCI-001`/`SCI-002` scientific editor callouts, Glossary alphabetical divisions, Index entries, and Source Variant Appendix render with zero text overflow or broken figure-caption pairs.

## 4. Non-Blocking Source & Scientific Disclosures
- **`SRC-001`–`SRC-004`**: Source PDF variant pp. 52–55 preserved faithfully in the final appendix (`p. 147`); duplicate Roman numerals and clipped/omitted original footers superseded by continuous ISO B5 numbering.
- **`SCI-001` & `SCI-002`**: Author wording retained accurately in translated narrative with non-intrusive scientific clarification callouts embedded in Ch. 6 and Ch. 14.
- **`ILL-001`**: Ch. 17 portrait error and Ch. 15 gear placeholder corrected via localized Amharic diagrams (`fig_hinton_pioneer_am.svg`, `fig_gpu_parallel_am.svg`).
- **`SRC-INDEX`**: `Augustine` absent from source body prose and transparently noted in Index (`p. 144`).
