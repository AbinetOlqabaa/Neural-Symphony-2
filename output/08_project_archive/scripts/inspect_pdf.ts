import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const PDF_PATH = path.resolve(process.cwd(), 'Neural_Symphony.pdf');
const OUT_DIR = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction');

interface PageTextItem {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
  hasEOL: boolean;
}

function reconstructPageLines(items: PageTextItem[]): string {
  if (items.length === 0) return '';
  const lines: string[] = [];
  let currentLine = '';
  let lastY: number | null = null;
  let lastXEnd: number | null = null;

  for (const item of items) {
    const text = item.str;
    if (lastY !== null && Math.abs(item.y - lastY) > 3.5) {
      if (currentLine.trim().length > 0) {
        lines.push(currentLine.trimEnd());
      } else if (Math.abs(item.y - lastY) > 14) {
        lines.push('');
      }
      currentLine = text;
    } else {
      if (
        lastXEnd !== null &&
        item.x - lastXEnd > 2.5 &&
        currentLine.length > 0 &&
        !currentLine.endsWith(' ') &&
        !text.startsWith(' ')
      ) {
        currentLine += ' ';
      }
      currentLine += text;
    }

    lastY = item.y;
    lastXEnd = item.x + item.width;
    if (item.hasEOL) {
      lines.push(currentLine.trimEnd());
      currentLine = '';
      lastY = null;
      lastXEnd = null;
    }
  }

  if (currentLine.trim().length > 0) {
    lines.push(currentLine.trimEnd());
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function main() {
  if (!fs.existsSync(PDF_PATH)) {
    throw new Error(`Missing source PDF at ${PDF_PATH}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const fileBytes = fs.readFileSync(PDF_PATH);
  const sha256 = crypto.createHash('sha256').update(fileBytes).digest('hex');

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(fileBytes),
    verbosity: 0,
  });
  const pdf = await loadingTask.promise;
  const numPages = pdf.numPages;

  const meta = await pdf.getMetadata().catch(() => null);
  const outline = await pdf.getOutline().catch(() => null);
  const pageLabels = await pdf.getPageLabels().catch(() => null);

  const pagesStream = fs.createWriteStream(path.join(OUT_DIR, 'pages.jsonl'), { encoding: 'utf8' });
  const textStream = fs.createWriteStream(path.join(OUT_DIR, 'full_text_by_page.txt'), { encoding: 'utf8' });

  let totalWords = 0;
  let totalChars = 0;
  const pagesWithImages: Array<{ pdfPage: number; imageOps: number; wordCount: number }> = [];
  const lowTextPages: Array<{ pdfPage: number; wordCount: number; imageOps: number }> = [];

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.0 });
    const textContent = await page.getTextContent();
    const opList = await page.getOperatorList();

    const items: PageTextItem[] = [];
    for (const raw of textContent.items) {
      if ('str' in raw) {
        const tx = raw.transform;
        items.push({
          str: raw.str,
          x: tx[4],
          y: tx[5],
          width: raw.width,
          height: raw.height,
          fontName: raw.fontName,
          hasEOL: raw.hasEOL,
        });
      }
    }

    const text = reconstructPageLines(items);
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    totalWords += words;
    totalChars += text.length;

    let imageOps = 0;
    let pathOps = 0;
    for (const fnId of opList.fnArray) {
      if (
        fnId === pdfjsLib.OPS.paintImageXObject ||
        fnId === pdfjsLib.OPS.paintInlineImageXObject ||
        fnId === pdfjsLib.OPS.paintImageMaskXObject
      ) {
        imageOps++;
      } else if (
        fnId === pdfjsLib.OPS.stroke ||
        fnId === pdfjsLib.OPS.fill ||
        fnId === pdfjsLib.OPS.eoFill
      ) {
        pathOps++;
      }
    }

    if (imageOps > 0) {
      pagesWithImages.push({ pdfPage: pageNum, imageOps, wordCount: words });
    }
    if (words < 15) {
      lowTextPages.push({ pdfPage: pageNum, wordCount: words, imageOps });
    }

    const record = {
      pdfPage: pageNum,
      widthPt: Math.round(viewport.width * 100) / 100,
      heightPt: Math.round(viewport.height * 100) / 100,
      wordCount: words,
      charCount: text.length,
      imageOps,
      pathOps,
      text,
    };

    pagesStream.write(JSON.stringify(record) + '\n');
    textStream.write(`\n=== PDF PAGE ${pageNum} (words=${words}, imageOps=${imageOps}, pathOps=${pathOps}) ===\n${text}\n`);
  }

  pagesStream.end();
  textStream.end();

  const summary = {
    file: 'Neural_Symphony.pdf',
    sizeBytes: fileBytes.length,
    sha256,
    numPages,
    totalWords,
    totalChars,
    metadata: meta ? { info: meta.info, metadata: (meta.metadata as unknown as { getAll?: () => Record<string, unknown> } | null)?.getAll?.() ?? null } : null,
    pageLabels,
    outline,
    pagesWithImages,
    lowTextPages,
  };

  fs.writeFileSync(path.join(OUT_DIR, 'summary.json'), JSON.stringify(summary, null, 2), 'utf8');
  console.log(JSON.stringify({
    numPages,
    totalWords,
    sizeBytes: fileBytes.length,
    sha256,
    pagesWithImagesCount: pagesWithImages.length,
    lowTextPagesCount: lowTextPages.length,
    hasOutline: Boolean(outline && outline.length > 0),
    info: meta?.info ?? null,
  }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
