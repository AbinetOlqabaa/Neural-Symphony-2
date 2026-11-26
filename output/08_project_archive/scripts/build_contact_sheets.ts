import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const IMG_DIR = path.resolve(ROOT, 'output/03_illustrations/original');
const INV_PATH = path.resolve(
  ROOT,
  'output/04_registers_and_audits/source_extraction/images_inventory.json'
);
const OUT_DIR = path.resolve(ROOT, '.playwright-cli');
fs.mkdirSync(OUT_DIR, { recursive: true });

const inv = JSON.parse(fs.readFileSync(INV_PATH, 'utf8'));
const items: { file: string; width: number; height: number; pages: number[] }[] = inv.uniqueImages.map(
  (img: { file: string; width: number; height: number; pages: number[] }) => ({
    ...img,
    file: img.file.endsWith('.raw') ? img.file.replace(/\.raw$/, '.png') : img.file,
  })
);

const chunkSize = 24;
for (let c = 0; c < items.length; c += chunkSize) {
  const slice = items.slice(c, c + chunkSize);
  const sheetIdx = Math.floor(c / chunkSize) + 1;
  const cards = slice
    .map((img, i) => {
      return `<div class="card">
        <div class="meta">#${c + i + 1} <strong>${img.file}</strong><br/>${img.width}x${img.height} | pages: ${img.pages.join(',')}</div>
        <div class="thumb"><img src="/output/03_illustrations/original/${img.file}" /></div>
      </div>`;
    })
    .join('\n');

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { margin: 12px; font-family: sans-serif; background: #f8fafc; color: #0f172a; }
  h2 { margin: 0 0 10px 0; font-size: 16px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .card { border: 1px solid #cbd5e1; background: #fff; padding: 6px; border-radius: 4px; }
  .meta { font-size: 10px; line-height: 1.3; margin-bottom: 4px; word-break: break-all; }
  .thumb { height: 180px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; }
  .thumb img { max-width: 100%; max-height: 100%; object-fit: contain; }
</style>
</head>
<body>
<h2>Neural Symphony — Extracted Images Sheet ${sheetIdx} (${c + 1}..${c + slice.length} of ${items.length})</h2>
<div class="grid">${cards}</div>
</body>
</html>`;

  fs.writeFileSync(path.join(OUT_DIR, `contact_sheet_${sheetIdx}.html`), html, 'utf8');
}

console.log(`Generated ${Math.ceil(items.length / chunkSize)} contact sheets in .playwright-cli/`);
