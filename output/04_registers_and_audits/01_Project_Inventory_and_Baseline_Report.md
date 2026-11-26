# Stage 01 — Project Inventory and Baseline Report

- **Project**: *The Neural Symphony: A Poetic Journey Through the Mind-Machine Romance* — Complete Amharic Edition
- **Audit Date**: 2026-11-26
- **Project Root**: `/app/applet`
- **Workflow Authority**: `/writing-block.md`, `/AGENTS.md`, `.ai/START_HERE.md`, `.ai/AGENT_INSTRUCTIONS.md`

## 1. Authoritative Source Integrity
- **Source PDF**: `Neural_Symphony.pdf` (project root)
- **File Size**: `16,652,598` bytes (`15.88 MB`)
- **SHA-256**: `8beea3a8a9ff70095e636011991414088c6461ff281a6f14cb7d9940a1942c71`
- **PDF Metadata (`pdfinfo`)**: `101` pages, `524.25 × 750.75 pts` (`~184.9 × 264.8 mm`), PDF `1.7`, Producer `iLovePDF`, unencrypted, readable.
- **Preservation Status**: Read-only source authority; 100% untouched.

## 2. Directory & Artifact Inventory (Baseline State)
| Component | Path | Count / Size | SHA-256 (prefix) / Notes |
|---|---|---|---|
| Source PDF | `Neural_Symphony.pdf` | 101 pages / 16,652,598 B | `8beea3a8a9ff7009...` (Authoritative) |
| Source Extraction | `output/04_registers_and_audits/source_extraction/` | `pages.jsonl` (101), `book_structure.json` (57 units, 1,171 segs), `images_inventory.json` | 33,911 English words extracted |
| Initial Drafts | `output/01_translation_drafts/chapters/` | 57 `.md` files | Draft units `fm01_cover`..`var_p52_55_misbound` |
| Reviewed Chapters | `output/02_reviewed_chapters/` | 57 `.md` files | Reviewed translation corpus (`<!-- seg:... -->` anchored) |
| Original Illustrations | `output/03_illustrations/original/` | 69 extracted XObjects + 3 contact sheets | Reconciled in `illustration_register.csv` |
| Approved Illustrations | `output/03_illustrations/approved/` | 44 files (19 `.jpg`, 25 `.svg`) | Raster cache in `generated/svg_png/` (25 `.png`) |
| Compiled Manuscript | `output/05_compiled_manuscript/` | `.md` (409,240 B), `.docx` (1,728,102 B) | MD `b09e616a...`; DOCX `bba19792...` (`1,310` paragraphs, `43` images) |
| Publication PDF | `output/06_publication_layout/` | `The_Neural_Symphony_Amharic_B5.pdf` (2,437,364 B, 150 pages) | Chromium Skia PDF `1d1ed79c...`; `book_b5.html`; `fonts/` |
| Delivery Bundle | `output/07_final_delivery/` | Identical copies of compiled DOCX, MD, B5 PDF, reports, approved art | Matches `05` & `06` hashes (`bba19792...`, `1d1ed79c...`) |
| Project Archive | `output/08_project_archive/` | `MANIFEST_SHA256.txt` (all files verified OK) + `pre_stage21_backup/` | Pre-Stage-21 backup created for `02`, `04`, `05`, `06`, `07` |
| Production Scripts | `.ai/scripts/` | 6 TypeScript scripts (`manuscript_parser.ts`, `compile_manuscript.ts`, `render_b5_pdf.ts`, `verify_translations.ts`, `run_book_audits.ts`, `produce_illustrations.ts`) | Verified readable and executable via `tsx` |

## 3. Available Tools, Libraries & Installed Fonts
- **Rendering & PDF Inspection**: LibreOffice Writer `7.4.7.1`, Poppler (`pdftoppm`, `pdfinfo`, `pdftotext`, `pdffonts`, `pdfimages`), Chromium (`playwright-cli`), ImageMagick (`convert`, `montage`), Ghostscript (`gs`), `unzip`.
- **Document & Code Tooling**: Node.js + `tsx`, `docx` (`npm`), `pdfjs-dist`, `pdf-lib`, Python `3` + `python-docx`.
- **Installed Fonts**: `Noto Sans Ethiopic` (Regular, Bold), `Noto Serif Ethiopic` (Regular, Bold), `Noto Sans` (Regular, Bold, Italic), `Noto Serif` (Regular, Bold, Italic), `DejaVu Sans` / `DejaVu Sans Mono`, `Liberation Sans` / `Serif`.

## 4. Baseline DOCX Rendering Audit (`The_Neural_Symphony_Amharic.docx` via LibreOffice Writer)
Independent rendering of the existing `output/05_compiled_manuscript/The_Neural_Symphony_Amharic.docx` (`soffice --headless --convert-to pdf`) produced **118 pages** (`498.898 × 708.661 pts`, ISO B5) and exposed **six critical/major baseline DOCX defects** previously masked by the 150-page Chromium HTML PDF report:

1. **`DOCX-DEF-01` (Critical — Invisible Digits & Symbols)**: `compile_manuscript.ts` set `<w:rFonts w:ascii="Noto Serif Ethiopic" .../>` / `"Noto Sans Ethiopic"` for all characters. Because `Noto Sans Ethiopic` and `Noto Serif Ethiopic` contain no ASCII digits (`0–9`) or Latin characters (verified in font `cmap` tables), LibreOffice fell back to `NotoSansDevanagari` / `NotoColorEmoji` / `Unifont`, causing **all Arabic numerals** (`2025`, `1949`, ISBN digits, chapter numbers `1–37`, part numbers `1–11`, footer page numbers) and `©` to render as blank whitespace or missing glyphs in the DOCX PDF (`page-002.png`, `page-004.png`, `page-016.png`).
2. **`DOCX-DEF-02` (Critical — All 43 Embedded Images Vertically Clipped)**: `styles.xml` `<w:pPrDefault>` emitted `<w:spacing w:after="120" w:line="300"/>` **without `w:lineRule="auto"`**, and image paragraphs did not specify `lineRule`. LibreOffice treated `w:line="300"` as an exact fixed line height (`15 pt`), slicing every embedded photo and technical diagram across all 118 pages to a narrow horizontal strip (`sheet_01.jpg`–`sheet_06.jpg`, `page-016.png`).
3. **`DOCX-DEF-03` (Critical — Unremapped TOC & Index Page Numbers)**: `fm04_toc` and `bm02_index` in the baseline DOCX still contain the raw English print page numbers (`xi`, `3`–`489`) rather than the actual DOCX pagination, and omit `var_p52_55_misbound` from the TOC.
4. **`DOCX-DEF-04` (Major — Oversized Emoji Bullets)**: Standard Word bullet points fell back to `NotoColorEmoji`, rendering oversized solid dark spheres (`page-004.png`, `page-016.png`).
5. **`DOCX-DEF-05` (Major — Missing Section Breaks & Cover Graphic)**: Single Word section causes the running body header and Arabic page number to print on Copyright (`p. 2`), Dedication (`p. 3`), TOC (`pp. 4–5`), and Part openers. Cover (`p. 1`) omits the Neural Constellation emblem / cover artwork (39 vs 43 vs 44 asset discrepancy).
6. **`DOCX-DEF-06` (Major — Index Entry Count Discrepancy)**: `typesetting_report.md` claims `53/53` TOC anchors and `65/66` vs `65/65` Index entries across prior reports (`65/66` actually mapped if `Augustine` or one mismatched term failed).

## 5. Stage 01 Verdict
- Project baseline inventoried, integrity hashes verified (`MANIFEST_SHA256.txt` OK), pre-Stage-21 backups saved in `output/08_project_archive/pre_stage21_backup/`, and real baseline DOCX defects diagnosed for systematic resolution across Stages 02–21.
