import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { PDFDocument, PDFName, PDFRawStream } from 'pdf-lib';

const PDF_PATH = path.resolve(process.cwd(), 'Neural_Symphony.pdf');
const OUT_IMG_DIR = path.resolve(process.cwd(), 'output/03_illustrations/original');
const OUT_META = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/images_inventory.json');

function decodeImageBytes(rawData: Uint8Array, filter: string): { bytes: Buffer; ext: string } {
  if (filter.includes('FlateDecode') && filter.includes('DCTDecode')) {
    try {
      const inflated = zlib.inflateSync(rawData);
      return { bytes: inflated, ext: 'jpg' };
    } catch {
      return { bytes: Buffer.from(rawData), ext: 'bin' };
    }
  }
  if (filter.includes('DCTDecode')) {
    return { bytes: Buffer.from(rawData), ext: 'jpg' };
  }
  if (filter.includes('FlateDecode')) {
    try {
      const inflated = zlib.inflateSync(rawData);
      return { bytes: inflated, ext: 'raw' };
    } catch {
      return { bytes: Buffer.from(rawData), ext: 'bin' };
    }
  }
  return { bytes: Buffer.from(rawData), ext: 'bin' };
}

async function main() {
  fs.mkdirSync(OUT_IMG_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_IMG_DIR)) {
    fs.unlinkSync(path.join(OUT_IMG_DIR, f));
  }

  const bytes = fs.readFileSync(PDF_PATH);
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const pages = doc.getPages();

  const seenHashes = new Map<
    string,
    { file: string; width: number; height: number; filter: string; colorSpace: string; bpc: number; pages: number[] }
  >();
  const pageImages: Array<{
    pdfPage: number;
    images: Array<{ name: string; width: number; height: number; filter: string; sha256: string; file: string }>;
  }> = [];

  for (let i = 0; i < pages.length; i++) {
    const pageNum = i + 1;
    const page = pages[i];
    const resources = page.node.Resources();
    const xObjects = resources?.lookup(PDFName.of('XObject'));
    const found: Array<{ name: string; width: number; height: number; filter: string; sha256: string; file: string }> = [];

    if (xObjects && 'entries' in xObjects) {
      for (const [key, ref] of (xObjects as any).entries()) {
        const obj = doc.context.lookup(ref);
        if (obj instanceof PDFRawStream) {
          const subtype = obj.dict.get(PDFName.of('Subtype'));
          if (subtype && subtype.toString() === '/Image') {
            const width = Number(obj.dict.get(PDFName.of('Width'))?.toString() || 0);
            const height = Number(obj.dict.get(PDFName.of('Height'))?.toString() || 0);
            const filter = obj.dict.get(PDFName.of('Filter'))?.toString() || 'raw';
            const colorSpace = obj.dict.get(PDFName.of('ColorSpace'))?.toString() || 'unknown';
            const bpc = Number(obj.dict.get(PDFName.of('BitsPerComponent'))?.toString() || 8);
            const rawData = obj.getContents();
            const sha256 = crypto.createHash('sha256').update(rawData).digest('hex').slice(0, 16);

            let entry = seenHashes.get(sha256);
            if (!entry) {
              const decoded = decodeImageBytes(rawData, filter);
              const fileName = `img_p${String(pageNum).padStart(3, '0')}_${width}x${height}_${sha256}.${decoded.ext}`;
              fs.writeFileSync(path.join(OUT_IMG_DIR, fileName), decoded.bytes);
              entry = { file: fileName, width, height, filter, colorSpace, bpc, pages: [pageNum] };
              seenHashes.set(sha256, entry);
            } else {
              if (!entry.pages.includes(pageNum)) entry.pages.push(pageNum);
            }

            found.push({
              name: key.toString(),
              width,
              height,
              filter,
              sha256,
              file: entry.file,
            });
          }
        }
      }
    }

    pageImages.push({ pdfPage: pageNum, images: found });
  }

  const uniqueImages = Array.from(seenHashes.entries()).map(([sha256, info]) => ({ sha256, ...info }));
  fs.writeFileSync(
    OUT_META,
    JSON.stringify({ totalUniqueImages: uniqueImages.length, uniqueImages, pageImages }, null, 2),
    'utf8',
  );

  console.log(`Extracted ${uniqueImages.length} unique images to ${OUT_IMG_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
