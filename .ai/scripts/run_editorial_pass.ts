import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.resolve(ROOT, 'output/01_translation_drafts/chapters');
const DST_DIR = path.resolve(ROOT, 'output/02_reviewed_chapters');
fs.mkdirSync(DST_DIR, { recursive: true });

const files = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith('.md')).sort();
let calendarFixes = 0;
let spacingFixes = 0;

for (const file of files) {
  let content = fs.readFileSync(path.join(SRC_DIR, file), 'utf8');

  // Split into header, translation, and QA notes so we transform Translation carefully
  const trStart = content.indexOf('## Translation');
  const qaStart = content.indexOf('\n## Notes for QA');
  let header = content.slice(0, trStart);
  let body = qaStart === -1 ? content.slice(trStart) : content.slice(trStart, qaStart);
  const footer = qaStart === -1 ? '' : content.slice(qaStart);

  // Update status metadata cleanly
  header = header.replace(
    /^- Status: Drafted.*$/m,
    '- Status: Reviewed (Stage 06 Literary Editorial Review)'
  );

  // Fix ED-001: Replace erroneous Ethiopian Calendar "ዓ.ም." on Gregorian historical years with "እ.ኤ.አ."
  body = body.replace(/በ(\d{4})\s+ዓ\.ም\./g, (_m, yr) => {
    calendarFixes++;
    return `እ.ኤ.አ. በ${yr}`;
  });

  // Clean minor spacing before Ethiopic comma/semicolon/period if any
  const beforeSpacing = body;
  body = body
    .replace(/([።፣፤፦])\s{2,}/g, '$1 ')
    .replace(/[ \t]+$/gm, '');
  if (body !== beforeSpacing) {
    spacingFixes++;
  }

  // Targeted idiomatic polish in ch03_s003 gender agreement ("ዓለም ... ተውጣ")
  if (file === 'ch03.md') {
    body = body.replace('ዓለም በጦርነት ትርምስ ውስጥ ተውጦ በነበረበት ወቅት', 'ዓለም በጦርነት ትርምስ ውስጥ ተውጣ በነበረበት ወቅት');
  }

  fs.writeFileSync(path.join(DST_DIR, file), header + body + footer, 'utf8');
}

console.log(`Processed ${files.length} files -> output/02_reviewed_chapters/`);
console.log(`Calendar marker fixes (ዓ.ም. -> እ.ኤ.አ.): ${calendarFixes}`);
console.log(`Trailing/whitespace cleanups: ${spacingFixes}`);
