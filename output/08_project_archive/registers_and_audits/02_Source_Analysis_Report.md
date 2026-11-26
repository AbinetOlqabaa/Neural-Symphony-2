# Stage 02 — Original Book Source Analysis Report

- **Authoritative Source**: `Neural_Symphony.pdf` (`101` PDF pages, `16,652,598` bytes, SHA-256: `8beea3a8a9ff70095e636011991414088c6461ff281a6f14cb7d9940a1942c71`)
- **Cross-Verification Method**: Independent Poppler extraction (`pdftotext`, `pdfinfo`, `pdfimages`, `pdftoppm`) compared page-by-page against `output/04_registers_and_audits/source_extraction/{pages.jsonl, book_structure.json, images_inventory.json}` plus direct visual inspection of rendered pages (`src-001.png`–`src-005.png`, `src-011.png`–`src-015.png`, `src-052.png`–`src-055.png`, `src-100.png`–`src-101.png`).

## 1. Confirmed Source Structure
- **Total PDF Pages**: `101` (`524.25 × 750.75 pts`)
- **Total Content Units**: `57` (`6` front-matter units, `11` Part openers, `37` Chapters, `2` Back-matter units [Glossary, Index], `1` Source Variant Appendix [`var_p52_55_misbound`])
- **Total Source Segments**: `1,171` paragraphs/headings/lists/quotes/captions/equations
- **Total Source Words**: `33,911` words (`pages.jsonl` cross-checked with Poppler `pdftotext`)
- **Embedded Graphics**: `69` unique image XObjects (plus `1` `.raw` sidecar metadata file) extracted into `output/03_illustrations/original/`

## 2. Verified Source-Book Anomalies (SRC-001 .. SRC-004)
1. **`SRC-001` (Major — Misbound/Merged Pages 52–55)**: Visually confirmed on `src-052.png`–`src-055.png`. Between Chapter 18 (`p. 51`) and Chapter 19 (`p. 56`), `iLovePDF` merged four alternate-layout pages:
   - `p. 52`: Alternate short opener for Part VIII (*Optimization and Training*, printed `267`).
   - `p. 53`: Alternate opener for Part XI (printed `429`).
   - `p. 54`: Alternate opener for Chapter 37 (printed `455`).
   - `p. 55`: Alternate Glossary A–D (`Activation Function`, `Artificial General Intelligence (AGI)`, `Backpropagation`, `Batch Normalization`, `Convolutional Neural Network (CNN)`, `Cross-Entropy`, `Deep Learning`, `Dropout`, printed `467`)—containing definitions not found on `p. 100`.
   - **Resolution**: Canonical reading flow runs Part I–XI / Ch. 1–37 / Glossary (`p. 100`) / Index (`p. 101`), while all 48 segments of PDF `pp. 52–55` are preserved in full inside `var_p52_55_misbound` with explicit source-page notes.
2. **`SRC-002` (Minor — Duplicate Roman Numeral `iii`)**: Visually confirmed on `src-003.png` (Dedication, includes Material icon string `auto_stories`) and `p. 5` (Author's Note), both carrying printed footer `iii`.
3. **`SRC-003` (Minor — Clipped & Omitted Print Footers)**: Printed footers on PDF `p. 26` (`120`) and `p. 35` (`157`) are clipped to `1`, and multiple chapters omit footer numbers. Continuous ISO B5 numbering replaces clipped source footers while `Source_Page_Map.csv` tracks both PDF index and printed page.
4. **`SRC-004` (Minor — Index Page References & Missing Headword `Augustine`)**: Visually confirmed on `src-101.png` (`Index`, printed `489`). The source Index lists **66** headword entries referencing original printed print-on-demand page numbers (`xi`, `1`–`467`). One headword (`Augustine 3`) does not appear anywhere in the extracted prose of `Neural_Symphony.pdf` (`p. 8` / Chapter 1 or Preface).

## 3. Deliverables Produced
- `output/04_registers_and_audits/02_Source_Analysis_Report.md`
- `output/04_registers_and_audits/Source_Page_Map.csv` (`101/101` PDF pages mapped)
- `output/04_registers_and_audits/Source_Structure_Map.md`
