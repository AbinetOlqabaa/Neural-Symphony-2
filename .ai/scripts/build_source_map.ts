import fs from 'node:fs';
import path from 'node:path';

const PAGES_PATH = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/pages.jsonl');
const IMAGES_PATH = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/images_inventory.json');
const OUT_STRUCT = path.resolve(process.cwd(), 'output/04_registers_and_audits/source_extraction/book_structure.json');

interface RawPage {
  pdfPage: number;
  widthPt: number;
  heightPt: number;
  wordCount: number;
  charCount: number;
  imageOps: number;
  pathOps: number;
  text: string;
}

interface Segment {
  segmentId: string;
  pdfPage: number;
  printedPage: string | null;
  kind: 'heading' | 'subtitle' | 'bullet' | 'quote' | 'equation' | 'caption' | 'body' | 'entry' | 'toc_item';
  text: string;
}

interface SourceUnit {
  unitId: string;
  order: number;
  kind: 'front_matter' | 'part' | 'chapter' | 'back_matter' | 'variant_insert';
  part: string;
  exactTitle: string;
  pdfPages: number[];
  printedPages: string[];
  wordCount: number;
  segments: Segment[];
  images: Array<{ pdfPage: number; file: string; width: number; height: number }>;
  notes: string;
}

const CANONICAL_UNITS: Array<{
  unitId: string;
  kind: SourceUnit['kind'];
  part: string;
  exactTitle: string;
  pdfPages: number[];
  notes: string;
}> = [
  { unitId: 'fm01_cover', kind: 'front_matter', part: 'Front Matter', exactTitle: 'Title Page / Cover', pdfPages: [1], notes: 'Front cover / title page' },
  { unitId: 'fm02_copyright', kind: 'front_matter', part: 'Front Matter', exactTitle: 'Copyright & Publication Information', pdfPages: [2], notes: 'Printed page ii' },
  { unitId: 'fm03_dedication', kind: 'front_matter', part: 'Front Matter', exactTitle: 'Dedication', pdfPages: [3], notes: 'Printed page iii' },
  { unitId: 'fm04_toc', kind: 'front_matter', part: 'Front Matter', exactTitle: 'Table of Contents', pdfPages: [4], notes: 'Unnumbered; printed page numbers inside TOC reflect original print layout' },
  { unitId: 'fm05_authors_note', kind: 'front_matter', part: 'Front Matter', exactTitle: "Author's Note", pdfPages: [5], notes: 'Printed page iii (duplicate roman numeral in source)' },
  { unitId: 'fm06_preface', kind: 'front_matter', part: 'Front Matter', exactTitle: 'Preface: The Whisper Before the Storm', pdfPages: [6], notes: 'Printed page xi' },

  { unitId: 'part01', kind: 'part', part: 'Part I', exactTitle: 'Part I: Historical Foundations of Deep Learning — The Seeds of Intelligence', pdfPages: [7], notes: 'Printed page 1' },
  { unitId: 'ch01', kind: 'chapter', part: 'Part I', exactTitle: 'Chapter 1: Ancient Whispers: The Seeds of Intelligence', pdfPages: [8], notes: 'No footer printed page on p8 (TOC lists 3)' },
  { unitId: 'ch02', kind: 'chapter', part: 'Part I', exactTitle: 'Chapter 2: Logic and the Clockwork Mind', pdfPages: [9], notes: 'No footer printed page on p9 (TOC lists 15)' },

  { unitId: 'part02', kind: 'part', part: 'Part II', exactTitle: 'Part II: The Cybernetics Era — The Spark of Mind-Machine Romance', pdfPages: [10], notes: 'Printed page 27' },
  { unitId: 'ch03', kind: 'chapter', part: 'Part II', exactTitle: 'Chapter 3: McCulloch & Pitts: The Logic of Thought', pdfPages: [11], notes: 'Printed page 29' },
  { unitId: 'ch04', kind: 'chapter', part: 'Part II', exactTitle: 'Chapter 4: Hebbian Learning: The Birth of Memory', pdfPages: [12], notes: 'Printed page 41' },
  { unitId: 'ch05', kind: 'chapter', part: 'Part II', exactTitle: 'Chapter 5: Norbert Wiener and Cybernetics: Feedback is Life', pdfPages: [13], notes: 'No footer printed page on p13 (TOC lists 53)' },

  { unitId: 'part03', kind: 'part', part: 'Part III', exactTitle: 'Part III: The First Machines That Thought — Early Neural Networks', pdfPages: [14], notes: 'Printed page 65' },
  { unitId: 'ch06', kind: 'chapter', part: 'Part III', exactTitle: "Chapter 6: Rosenblatt's Perceptron: Mind in Hardware", pdfPages: [15], notes: 'No footer printed page on p15 (TOC lists 67)' },
  { unitId: 'ch07', kind: 'chapter', part: 'Part III', exactTitle: 'Chapter 7: Adaline: Analog Brains', pdfPages: [16], notes: 'No footer printed page on p16 (TOC lists 79)' },

  { unitId: 'part04', kind: 'part', part: 'Part IV', exactTitle: 'Part IV: The Winter — When the Dream Went Cold', pdfPages: [17], notes: 'Printed page 91' },
  { unitId: 'ch08', kind: 'chapter', part: 'Part IV', exactTitle: 'Chapter 8: The First AI Winter (1974-1980)', pdfPages: [18, 19, 20], notes: 'Printed pages 93–95' },

  { unitId: 'part05', kind: 'part', part: 'Part V', exactTitle: 'Part V: The Revival — Awakening the Depths', pdfPages: [21], notes: 'Printed page 105' },
  { unitId: 'ch09', kind: 'chapter', part: 'Part V', exactTitle: 'Chapter 9: Backpropagation Reborn (1986)', pdfPages: [22, 23, 24], notes: 'Printed pages 107–109' },
  { unitId: 'ch10', kind: 'chapter', part: 'Part V', exactTitle: 'Chapter 10: The Rise of the Multi-Layer Perceptron (MLP)', pdfPages: [25, 26, 27], notes: 'Printed pages 119–121 (p26 footer clipped to "1")' },

  { unitId: 'part06', kind: 'part', part: 'Part VI', exactTitle: 'Part VI: The Rise of Deep Architectures — Building the Mind\'s Cathedral', pdfPages: [28], notes: 'Printed page 131' },
  { unitId: 'ch11', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 11: The Awakening of Depth', pdfPages: [29, 30, 31], notes: 'Printed pages [133], 134–135' },
  { unitId: 'ch12', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 12: The Layered Renaissance: Stacking with Purpose', pdfPages: [32, 33, 34], notes: 'Printed pages 145–147' },
  { unitId: 'ch13', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 13: ReLU: The Spark That Ignited the Depth', pdfPages: [35, 36], notes: 'Printed pages [157] (clipped "1"), 158' },
  { unitId: 'ch14', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 14: Dropout and Regularization: Chaos as Teacher', pdfPages: [37, 38, 39], notes: 'Printed pages 169–171' },
  { unitId: 'ch15', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 15: GPUs — The Muscle Behind the Dream', pdfPages: [40, 41, 42], notes: 'Printed pages 181–183' },
  { unitId: 'ch16', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 16: ImageNet and the Fall of Old AI', pdfPages: [43, 44, 45], notes: 'Printed pages 193–195' },
  { unitId: 'ch17', kind: 'chapter', part: 'Part VI', exactTitle: 'Chapter 17: Philosophers of Code: The Deep Learning Guild Awakens', pdfPages: [46, 47, 48], notes: 'Printed pages 205–207' },

  { unitId: 'part07', kind: 'part', part: 'Part VII', exactTitle: 'Part VII: The Age of Convolutions and Recurrent Fire — Where Space Meets Time', pdfPages: [49], notes: 'Printed page 217' },
  { unitId: 'ch18', kind: 'chapter', part: 'Part VII', exactTitle: 'Chapter 18: Convolutional Neural Networks: The Eyes That Learned to See', pdfPages: [50, 51], notes: 'Printed pages 219–220' },
  { unitId: 'ch19', kind: 'chapter', part: 'Part VII', exactTitle: 'Chapter 19: Recurrent Neural Networks: The Memory Keepers', pdfPages: [56, 57, 58], notes: 'Follows misbound insert p52–55; printed pages [231], 232–233' },
  { unitId: 'ch20', kind: 'chapter', part: 'Part VII', exactTitle: 'Chapter 20: The Poetry of Layers — Where Space Meets Time', pdfPages: [59, 60, 61], notes: 'Printed pages 243–245' },
  { unitId: 'ch21', kind: 'chapter', part: 'Part VII', exactTitle: 'Chapter 21: Philosophical Musings: The Neural Odyssey Continues', pdfPages: [62, 63], notes: 'Printed pages 255–256' },

  { unitId: 'part08', kind: 'part', part: 'Part VIII', exactTitle: 'Part VIII: Optimization and Training — The Alchemy of Mind Refinement', pdfPages: [64], notes: 'Printed page 267 (full opener; variant short opener on misbound p52)' },
  { unitId: 'ch22', kind: 'chapter', part: 'Part VIII', exactTitle: 'Chapter 22: The Art of Gradient Descent — A Journey Down the Slope', pdfPages: [65, 66], notes: 'Printed pages 269–270' },
  { unitId: 'ch23', kind: 'chapter', part: 'Part VIII', exactTitle: 'Chapter 23: The Subtleties of Initialization and Normalization', pdfPages: [67, 68], notes: 'Printed pages 281–282' },
  { unitId: 'ch24', kind: 'chapter', part: 'Part VIII', exactTitle: 'Chapter 24: Regularization — The Poetry of Restraint', pdfPages: [69, 70], notes: 'Printed pages 293–294' },
  { unitId: 'ch25', kind: 'chapter', part: 'Part VIII', exactTitle: 'Chapter 25: The Curse and Blessing of Non-Convexity', pdfPages: [71, 72], notes: 'Printed pages [305–306]' },
  { unitId: 'ch26', kind: 'chapter', part: 'Part VIII', exactTitle: 'Chapter 26: The Dance of Hyperparameters', pdfPages: [73, 74], notes: 'Printed pages 317–318' },

  { unitId: 'part09', kind: 'part', part: 'Part IX', exactTitle: 'Part IX: Energy-Based Models — The Quiet Pulse Beneath Learning', pdfPages: [75], notes: 'Printed page 329' },
  { unitId: 'ch27', kind: 'chapter', part: 'Part IX', exactTitle: 'Chapter 27: The Philosophy of Energy-Based Models (EBMs)', pdfPages: [76, 77], notes: 'Printed pages [331], 332' },
  { unitId: 'ch28', kind: 'chapter', part: 'Part IX', exactTitle: 'Chapter 28: The Elegance of Minimum Energy States', pdfPages: [78, 79], notes: 'Printed pages 343, [344]' },
  { unitId: 'ch29', kind: 'chapter', part: 'Part IX', exactTitle: 'Chapter 29: Applications and Philosophical Reach', pdfPages: [80, 81], notes: 'Printed pages 355–356' },
  { unitId: 'ch30', kind: 'chapter', part: 'Part IX', exactTitle: 'Chapter 30: Challenges and the Road Ahead', pdfPages: [82, 83], notes: 'Printed pages 367–368' },

  { unitId: 'part10', kind: 'part', part: 'Part X', exactTitle: "Part X: Self-Supervised Learning — The Mind's Introspective Dance", pdfPages: [84], notes: 'Printed page 379' },
  { unitId: 'ch31', kind: 'chapter', part: 'Part X', exactTitle: 'Chapter 31: Learning Without Labels — The Renaissance of Curiosity', pdfPages: [85, 86], notes: 'Printed pages 381–382' },
  { unitId: 'ch32', kind: 'chapter', part: 'Part X', exactTitle: 'Chapter 32: The Architectures of Inner Dialogue', pdfPages: [87, 88], notes: 'Printed pages 393, [394]' },
  { unitId: 'ch33', kind: 'chapter', part: 'Part X', exactTitle: "Chapter 33: Energy-Based Models' Kindred Spirit", pdfPages: [89, 90], notes: 'Printed pages 405–406' },
  { unitId: 'ch34', kind: 'chapter', part: 'Part X', exactTitle: 'Chapter 34: Toward Robustness and Generalization', pdfPages: [91, 92], notes: 'Printed pages 417–418' },

  { unitId: 'part11', kind: 'part', part: 'Part XI', exactTitle: 'Part XI: Toward Intelligence — The Dream Beyond Calculation', pdfPages: [93], notes: 'Printed page 429 (canonical opener; variant on misbound p53)' },
  { unitId: 'ch35', kind: 'chapter', part: 'Part XI', exactTitle: 'Chapter 35: The Long Shadow of Common Sense', pdfPages: [94, 95], notes: 'Printed pages [431], 432' },
  { unitId: 'ch36', kind: 'chapter', part: 'Part XI', exactTitle: 'Chapter 36: The Promise of Self-Supervision', pdfPages: [96, 97], notes: 'Printed pages [443–444]' },
  { unitId: 'ch37', kind: 'chapter', part: 'Part XI', exactTitle: 'Chapter 37: The Next Frontier: General and Robust AI', pdfPages: [98, 99], notes: 'Printed pages [455–456] (variant draft opening page also on misbound p54)' },

  { unitId: 'bm01_glossary', kind: 'back_matter', part: 'Appendices', exactTitle: 'Glossary', pdfPages: [100], notes: 'Printed page 467 (A–T; complementary/variant Glossary A–D also on misbound p55)' },
  { unitId: 'bm02_index', kind: 'back_matter', part: 'Appendices', exactTitle: 'Index', pdfPages: [101], notes: 'Printed page 489' },

  {
    unitId: 'var_p52_55_misbound',
    kind: 'variant_insert',
    part: 'Source Variant / Misbound Pages (PDF pp. 52–55)',
    exactTitle: 'Source Variant & Misbound Pages (Part VIII Opener Variant, Part XI Opener Variant, Chapter 37 Alternate Opening, Glossary A–D Supplement)',
    pdfPages: [52, 53, 54, 55],
    notes: 'Merged out-of-order inside Part VII between Ch18 (p51) and Ch19 (p56). Preserved completely for 100% source coverage without silent omission.',
  },
];

function stripPua(str: string): { clean: string; hadPua: boolean } {
  const puaRegex = /[\uE000-\uF8FF]/g;
  const hadPua = puaRegex.test(str);
  const clean = str.replace(puaRegex, '').replace(/\s+/g, ' ').trim();
  return { clean, hadPua };
}

function splitParagraphs(text: string): Array<{ raw: string; clean: string; hadPua: boolean; isPageNum: boolean }> {
  const blocks = text.split(/\n{2,}/);
  const out: Array<{ raw: string; clean: string; hadPua: boolean; isPageNum: boolean }> = [];
  for (const b of blocks) {
    const trimmed = b.trim();
    if (!trimmed) continue;
    const { clean, hadPua } = stripPua(trimmed);
    const isPageNum = /^(?:\d{1,3}|xi|iii|ii)$/.test(clean);
    out.push({ raw: trimmed, clean, hadPua, isPageNum });
  }
  return out;
}

function main() {
  const rawPages: RawPage[] = fs
    .readFileSync(PAGES_PATH, 'utf8')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l));
  const pageMap = new Map<number, RawPage>(rawPages.map((p) => [p.pdfPage, p]));
  const inv = JSON.parse(fs.readFileSync(IMAGES_PATH, 'utf8'));
  const imgByPage = new Map<number, Array<{ file: string; width: number; height: number }>>();
  for (const pi of inv.pageImages) {
    imgByPage.set(
      pi.pdfPage,
      pi.images.map((im: any) => ({ file: im.file, width: im.width, height: im.height })),
    );
  }

  // Verify 1..101 exact coverage without gaps or overlaps
  const assignedPages = new Set<number>();
  for (const u of CANONICAL_UNITS) {
    for (const p of u.pdfPages) {
      if (assignedPages.has(p)) throw new Error(`Duplicate assignment of PDF page ${p}`);
      assignedPages.add(p);
    }
  }
  for (let p = 1; p <= rawPages.length; p++) {
    if (!assignedPages.has(p)) throw new Error(`Missing PDF page ${p}`);
  }

  const units: SourceUnit[] = [];
  let totalSegments = 0;
  let totalWords = 0;

  for (let idx = 0; idx < CANONICAL_UNITS.length; idx++) {
    const def = CANONICAL_UNITS[idx];
    const segments: Segment[] = [];
    const printedPages: string[] = [];
    const images: SourceUnit['images'] = [];
    let unitWords = 0;
    let segCounter = 1;

    for (const pNum of def.pdfPages) {
      const rp = pageMap.get(pNum)!;
      unitWords += rp.wordCount;
      const blocks = splitParagraphs(rp.text);
      let footerNum: string | null = null;
      if (blocks.length > 0 && blocks[blocks.length - 1].isPageNum) {
        footerNum = blocks[blocks.length - 1].clean;
        printedPages.push(footerNum);
      }

      for (const blk of blocks) {
        if (blk.isPageNum) continue;
        if (!blk.clean) continue;

        let kind: Segment['kind'] = 'body';
        if (/^(?:C\s*H\s*A\s*P\s*T\s*E\s*R|P\s*A\s*R\s*T|P\s*R\s*E\s*F\s*A\s*C\s*E|Glossary|Index|Table of Contents|Dedication|Author’s Note|Author's Note)/i.test(blk.clean)) {
          kind = 'heading';
        } else if (blk.hadPua) {
          kind = 'bullet';
        } else if (blk.clean.startsWith('"') && blk.clean.length > 60) {
          kind = 'quote';
        } else if (/^(?:y\s*=|Δw_ij|f\(x\)\s*=|"h_t\s*=)/.test(blk.clean)) {
          kind = 'equation';
        }

        segments.push({
          segmentId: `${def.unitId}_s${String(segCounter++).padStart(3, '0')}`,
          pdfPage: pNum,
          printedPage: footerNum,
          kind,
          text: blk.clean,
        });
      }

      for (const im of imgByPage.get(pNum) || []) {
        images.push({ pdfPage: pNum, ...im });
      }
    }

    totalSegments += segments.length;
    totalWords += unitWords;

    units.push({
      unitId: def.unitId,
      order: idx + 1,
      kind: def.kind,
      part: def.part,
      exactTitle: def.exactTitle,
      pdfPages: def.pdfPages,
      printedPages,
      wordCount: unitWords,
      segments,
      images,
      notes: def.notes,
    });
  }

  fs.writeFileSync(
    OUT_STRUCT,
    JSON.stringify(
      {
        totalPdfPages: rawPages.length,
        totalUnits: units.length,
        totalSegments,
        totalWords,
        units,
      },
      null,
      2,
    ),
    'utf8',
  );

  console.log(JSON.stringify({ totalPdfPages: rawPages.length, totalUnits: units.length, totalSegments, totalWords }, null, 2));
}

main();
