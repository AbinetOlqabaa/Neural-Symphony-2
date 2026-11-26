# Final Publication Quality Assurance Report

- **Project**: *The Neural Symphony: A Poetic Journey Through the Mind-Machine Romance* — Amharic Publication Edition (`ኒውራል ሲምፎኒ፦ በአእምሮና በማሽን መካከል የተካሄደ ግጥማዊ የፍቅር ጉዞ`)
- **QA Date**: 2026-11-26
- **Source Authority**: `/Neural_Symphony.pdf` (SHA-256: `8beea3a8a9ff70095e636011991414088c6461ff281a6f14cb7d9940a1942c71` — **100% Untouched**)
- **Overall Release Verdict**: **FINAL — VERIFIED — ISO B5 — PUBLICATION READY**

## 1. Authoritative Final Deliverables Inventory
| Deliverable | Path | Verified Size / Structure | Integrity Digest / Verification |
|---|---|---|---|
| **Master Editable DOCX (Primary)** | `/The_Neural_Symphony_Amharic_ISO_B5_FINAL.docx` | `3,340,820` bytes (`3.19 MB`), ISO B5 (`175.98 × 250.00 mm`), **4** OOXML sections, **1,278** paragraphs, **44** embedded figures | `unzip -tq`: `0` errors; `sha256: a8e8b487a6bd578a1c3f9eda0e0b0843dafddb44ca61ea3567526e281ba12849` |
| **LibreOffice Print Proof PDF** | `/The_Neural_Symphony_Amharic_ISO_B5_FINAL.pdf` | `4,213,674` bytes (`4.02 MB`), **157 pages**, `176.00 × 250.00 mm` (`498.898 × 708.661 pt`) | `pdfinfo` / visual contact sheets `1–8` PASS; `sha256: a049d59a20c49217367f32e7e53d52434bf71ef267af762e884b26c414ec3516` |
| **Compiled Master Manuscript** | `output/05_compiled_manuscript/14_Master_Amharic_Manuscript.md` | `409,282` bytes (`399.7 KB`), `57 / 57` complete book units | `sha256: 05cb6d4c7657b66fb71cad9d221a6ff3dcb9e9beac17ae379d59348014971b37` |
| **Approved Illustrations** | `output/03_illustrations/approved/` (+ 2x PNG cache in `generated/svg_png/`) | `44` approved files (`19` JPG + `25` Ethiopic SVG) + Cover Emblem PNG (`1440×560` px) | Visual inspection PASS; zero overlap or English residue |

## 2. Typographic, Font & Two-Pass DOCX Pagination Verification
- **Actively Used Embedded Fonts (`pdffonts`)**: `Noto Serif Ethiopic` (Regular/Bold), `Noto Sans Ethiopic` (Regular/Bold), `Noto Serif` (Regular/Italic/Bold), `Noto Sans` (Regular/Italic/Bold), `DejaVu Sans`, `DejaVu Sans Mono` (Regular/Bold).
- **Dynamic Two-Pass DOCX Pagination (`compile_manuscript.ts`)**:
  - **TOC Anchors**: `53 / 53` divisions (`fm06_preface` `vii`, `part01` `1` .. `ch37` `137`, `bm01_glossary` `140`, `bm02_index` `143`, `var_p52_55_misbound` `146`) verified strictly monotonically on rendered PDF `pp. 4–5` (`iv–v`).
  - **Index Verification**: `65 / 65` prose/glossary-attested concepts verified on exact printed pages (`182 / 182` page references confirmed present, `0` mismatches) + source-absent `(Augustine)` transparently labeled (`— (በዋናው ጽሑፍ አልተጠቀሰም)`) -> `66 / 66`.
  - **Footers**: `154 / 154` numbered section footers (`iv–viii`, `1–149`) verified; cover/copyright/dedication (`pp. 1–3`) cleanly unnumbered.

## 3. Non-Blocking Source & Scientific Disclosures
- **`SRC-001`–`SRC-004`**: Source PDF variant `pp. 52–55` preserved in dedicated Appendix (`pp. 146–149`); `Augustine` absent from source prose noted transparently in Index (`p. 143`).
- **`SCI-001` & `SCI-002`**: Author wording faithfully retained alongside distinct scientific clarification boxes in Ch. 6 and Ch. 14.
- **`ILL-001`**: Ch. 17 misattributed Wiener portrait replaced with `fig_hinton_pioneer_am.svg`; Ch. 15 gear filler replaced with `fig_gpu_parallel_am.svg`; Cover Page 1 adorned with `cover_constellation_emblem.png`.
