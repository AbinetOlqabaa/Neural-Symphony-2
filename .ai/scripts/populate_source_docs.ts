import fs from 'node:fs';
import path from 'node:path';

const STRUCT_PATH = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/book_structure.json');
const SUMMARY_PATH = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/summary.json');
const IMAGES_PATH = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/images_inventory.json');
const PAGES_PATH = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/pages.jsonl');

const struct = JSON.parse(fs.readFileSync(STRUCT_PATH, 'utf8'));
const summary = JSON.parse(fs.readFileSync(SUMMARY_PATH, 'utf8'));
const imagesInv = JSON.parse(fs.readFileSync(IMAGES_PATH, 'utf8'));
const pages = fs
  .readFileSync(PAGES_PATH, 'utf8')
  .trim()
  .split('\n')
  .map((l) => JSON.parse(l));

const pageMap = new Map<number, any>(pages.map((p: any) => [p.pdfPage, p]));

// 1. SOURCE_BOOK_MAP.md
const mapRows = struct.units
  .map((u: any) => {
    const pdfRange = u.pdfPages.length === 1 ? `${u.pdfPages[0]}` : `${u.pdfPages[0]}–${u.pdfPages[u.pdfPages.length - 1]}`;
    const printedRange = u.printedPages.length > 0 ? u.printedPages.join(', ') : 'Unnumbered / None in footer';
    const segRange =
      u.segments.length > 0
        ? `${u.segments[0].segmentId} .. ${u.segments[u.segments.length - 1].segmentId} (${u.segments.length})`
        : '0';
    return `| ${u.unitId} | ${u.part} | ${u.exactTitle} | ${pdfRange} | ${printedRange} | ${u.wordCount} words; ${segRange} | ${u.images.length} image ops | ${u.notes} |`;
  })
  .join('\n');

const sourceBookMap = `# Source Book Map — Verified from Neural_Symphony.pdf

**Status: VERIFIED AND POPULATED** from \`Neural_Symphony.pdf\` (SHA-256: \`${summary.sha256}\`).

## Required Metadata
- Exact title/subtitle: *The Neural Symphony: A Poetic Journey Through the Mind-Machine Romance*
- Author: Abinet Alemu Olkeba (© 2025 by Abinet Alemu Olkeba; Author's Note describes book as curated in collaboration with AI models)
- Publisher / edition / date / ISBN: Zoe Publishers, Addis Ababa, Ethiopia (www.zoepublishers.com) | First edition: August 2025 | ISBN: 979-8690829155 | Printed in Ethiopia
- PDF page count: ${summary.numPages} PDF pages (${summary.sizeBytes.toLocaleString()} bytes, PDF 1.7, Producer: iLovePDF)
- Printed pagination convention: Front matter uses lowercase Roman numerals (\`ii\`, \`iii\` [duplicated on Dedication & Author's Note], \`xi\`); body uses Arabic numerals \`1\`–\`489\` reflecting a multi-page print pagination scheme, whereas the compiled PDF uses tall variable-height scrolling pages (524.28 pt wide × 796–5351 pt tall). Several pages omit footers or clip multi-digit footers (e.g., \`1\` on PDF pp. 26 and 35).
- Approximate word count and method: ${summary.totalWords.toLocaleString()} words (${summary.totalChars.toLocaleString()} characters) via \`pdfjs-dist\` page-by-page text extraction across all 101 PDF pages.
- Extraction/OCR method and limitations: Programmatic text extraction via \`pdfjs-dist/legacy/build/pdf.mjs\` + visual verification of rendered pages via headless Chromium. All 101 pages are native text-based (non-scanned). Limitations: (a) decorative font icons render as Unicode Private Use Area (PUA) glyphs (\`U+E000–U+F8FF\`), tagged as \`bullet\` segments; (b) 4 out-of-order/variant pages appear at PDF pp. 52–55 inside Part VII (logged as \`SRC-001\` in \`editorial_issue_register.csv\`); (c) diagrams containing embedded English labels are raster XObjects requiring Stage 07/08 illustration localization.
- Source integrity notes: All 37 chapters (Chapters 1–37), Preface, Dedication, Author's Note, TOC, Glossary, and Index are present. PDF pp. 52–55 contain misbound/variant pages merged out of sequence between Ch. 18 (p. 51) and Ch. 19 (p. 56). All 101 PDF pages are mapped below without omission.

## Chapter and Unit Map (101/101 PDF pages accounted for)
| ID | Part | Chapter/section title (exact) | PDF page range (inclusive) | Printed page range | Segments & word count | Embedded images | QA notes |
|---|---|---|---|---|---|---|---|
${mapRows}
`;

fs.writeFileSync(path.resolve(process.cwd(), '.ai/source/SOURCE_BOOK_MAP.md'), sourceBookMap, 'utf8');

// 2. TABLE_OF_CONTENTS.md
const tocText = pageMap.get(4)?.text || '';
const tocDoc = `# Table of Contents — Verified Source Transcription & Reconciliation

Transcribed verbatim from \`Neural_Symphony.pdf\` PDF page 4 (PUA decorative icons omitted/noted) and reconciled against actual PDF page locations.

## Printed Table of Contents (PDF p. 4)
\`\`\`text
${tocText}
\`\`\`

## Reconciliation Discrepancies Found
1. **PDF page count vs. printed pagination**: The printed TOC lists page numbers spanning \`xi\` and \`1\`–\`489\`, whereas the source PDF contains **101 tall variable-height PDF pages** (typically 1–3 PDF pages per chapter).
2. **Misbound/variant insert at PDF pp. 52–55** (between Chapter 18 on PDF p. 51 and Chapter 19 on PDF p. 56):
   - PDF p. 52: Short variant opener for **Part VIII** (printed p. \`267\`); canonical full Part VIII opener appears at PDF p. 64 (printed p. \`267\`).
   - PDF p. 53: Variant opener for **Part XI** (printed p. \`429\`); canonical Part XI opener appears at PDF p. 93 (printed p. \`429\`).
   - PDF p. 54: Alternate opening page of **Chapter 37** (printed p. \`455\`); canonical full Chapter 37 appears at PDF pp. 98–99.
   - PDF p. 55: Complementary **Glossary (A–D)** entries (printed p. \`467\`); main **Glossary (A–T)** appears at PDF p. 100 (also printed p. \`467\`) with different entries.
3. **Duplicate Roman numeral \`iii\`**: Both Dedication (PDF p. 3) and Author's Note (PDF p. 5) bear printed page \`iii\`.
4. **Clipped / missing footers**: PDF pp. 8, 9, 13, 15, 16, 54, 56, 71, 74, 76, 79, 80, 91, 94, 96, 97, 98, 99 omit printed page footers; PDF pp. 26 and 35 clip \`120\` / \`157\` to \`1\`.
5. **Internal PDF outline**: The PDF metadata outline contains raw SHA-256 temporary filenames from \`iLovePDF\` merging rather than chapter titles.
`;
fs.writeFileSync(path.resolve(process.cwd(), '.ai/source/TABLE_OF_CONTENTS.md'), tocDoc, 'utf8');

// 3. CHAPTER_REFERENCE_MAP.md
const crmEntries = struct.units
  .map((u: any) => {
    const pdfRange = u.pdfPages.length === 1 ? `p. ${u.pdfPages[0]}` : `pp. ${u.pdfPages[0]}–${u.pdfPages[u.pdfPages.length - 1]}`;
    const printed = u.printedPages.length ? u.printedPages.join(', ') : 'None';
    const firstSeg = u.segments[0]?.segmentId ?? 'none';
    const lastSeg = u.segments[u.segments.length - 1]?.segmentId ?? 'none';
    const headings = u.segments.filter((s: any) => s.kind === 'heading').map((s: any) => s.text).join(' | ');
    const imgs = u.images.map((i: any) => `p.${i.pdfPage}: ${i.file}`).join('; ') || 'None';
    return `### \`${u.unitId}\` — ${u.exactTitle}
- Part/Section: ${u.part} (${u.kind})
- Inclusive PDF pages: ${pdfRange}
- Printed pages observed: ${printed}
- Word count: ${u.wordCount}
- Source segment IDs: \`${firstSeg}\` .. \`${lastSeg}\` (${u.segments.length} segments)
- Headings detected: ${headings || 'None'}
- Embedded image refs: ${imgs}
- Notes: ${u.notes}
`;
  })
  .join('\n');

const crmDoc = `# Chapter Reference Map — Verified Source Units (${struct.totalUnits} Units, ${struct.totalSegments} Segments)

Populated deterministically from \`output/04_registers_and_audits/source_extraction/book_structure.json\`. Every translation unit and batch references these exact unit and segment IDs.

${crmEntries}`;
fs.writeFileSync(path.resolve(process.cwd(), '.ai/source/CHAPTER_REFERENCE_MAP.md'), crmDoc, 'utf8');

// 4. FIGURE_AND_TABLE_INVENTORY.md
const uniqueRows = imagesInv.uniqueImages
  .map((im: any, idx: number) => {
    const figId = `FIG-${String(idx + 1).padStart(3, '0')}`;
    const pagesStr = im.pages.join(', ');
    const role =
      im.pages[0] === 1 || im.pages[0] === 5
        ? 'Decorative/layout gradient asset'
        : im.pages.length > 1
          ? `Editorial illustration / diagram (reused on ${im.pages.length} PDF pages)`
          : 'Editorial illustration / historical figure / technical diagram';
    return `| ${figId} | p. ${pagesStr} | \`${im.file}\` | ${im.width}×${im.height} | ${im.filter} | ${role} | Pending Stage 07 audit |`;
  })
  .join('\n');

const figDoc = `# Figure and Table Inventory — Source Extraction Summary

Inspected all ${summary.numPages} PDF pages using \`pdf-lib\` XObject stream extraction (\`.ai/scripts/inspect_pdf_images.ts\`) and \`pdfjs-dist\` operator lists.

- Total unique embedded image XObjects: **${imagesInv.totalUniqueImages}** (extracted to \`output/03_illustrations/original/\`)
- Text-based mathematical formulas: Present on PDF p. 11 (Ch. 3: \`y = 1 if Σ(w_i * x_i) ≥ θ, else 0\`), p. 12 (Ch. 4: \`Δw_ij = η * x_i * x_j\`), p. 35 (Ch. 13: \`f(x) = max(0, x)\`), p. 56 (Ch. 19: \`h_t = f(W_xh * x_t + W_hh * h_{t-1} + b_h)\`, \`y_t = g(W_hy * h_t + b_y)\`), p. 76 (Ch. 27: \`E(x, y)\`).
- Formal multi-column source tables: None in prose chapters (Glossary p. 55 & p. 100 and Index p. 101 use structured list/dictionary entries; TOC p. 4 uses tabular leader layout).
- Note on image reuse: Several editorial artworks/diagrams are reused across multiple chapters in the source PDF (e.g., \`img_p062\` appears on 10 pages; \`img_p006\`, \`img_p073\`, \`img_p081\` appear on 4 pages each). Full caption, label, and localization decisions are tracked in \`output/04_registers_and_audits/illustration_register.csv\` in Stage 07–08.

| Figure ID | Source PDF page(s) | Extracted asset | Dimensions (px) | Encoding | Initial classification | Audit status |
|---|---|---|---|---|---|---|
${uniqueRows}
`;
fs.writeFileSync(path.resolve(process.cwd(), '.ai/source/FIGURE_AND_TABLE_INVENTORY.md'), figDoc, 'utf8');

console.log('Populated all 4 .ai/source/ documents successfully.');
