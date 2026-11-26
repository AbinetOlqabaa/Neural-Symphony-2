import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ORIG_DIR = path.resolve(ROOT, 'output/03_illustrations/original');
const APPROVED_DIR = path.resolve(ROOT, 'output/03_illustrations/approved');
const INV_PATH = path.resolve(
  ROOT,
  'output/04_registers_and_audits/source_extraction/images_inventory.json'
);
const REG_PATH = path.resolve(
  ROOT,
  'output/04_registers_and_audits/illustration_register.csv'
);
const SVG_PREVIEW_HTML = path.resolve(ROOT, '.playwright-cli/svg_gallery.html');

fs.mkdirSync(APPROVED_DIR, { recursive: true });
fs.mkdirSync(path.dirname(SVG_PREVIEW_HTML), { recursive: true });

// 1. Copy clean text-free editorial photos / artworks to approved/
const CLEAN_ORIGINAL_MAP: Record<
  string,
  { approvedName: string; chapterId: string; desc: string; captionAm: string; purpose: string }
> = {
  'img_p001_472x752_cfe3ef88459c8d52.jpg': {
    approvedName: 'art_cover_backdrop.jpg',
    chapterId: 'fm01_cover',
    desc: 'Subtle cover backdrop gradient from title page',
    captionAm: 'የመጽሐፉ ሽፋን ዳራ ንድፍ',
    purpose: 'Cover framing',
  },
  'img_p006_672x384_d747e9096e628c41.jpg': {
    approvedName: 'art_neural_constellation.jpg',
    chapterId: 'fm06_preface',
    desc: 'Blue glowing connected neural nodes constellation artwork',
    captionAm: 'የተያያዙ ኒውሮኖች ህብረ-ከዋክብት ምስላዊ ጥበብ',
    purpose: 'Thematic motif for neural interconnection',
  },
  'img_p007_512x512_3acd7c43a667c9d7.jpg': {
    approvedName: 'art_school_of_athens.jpg',
    chapterId: 'part01',
    desc: 'Classical Greek philosophers gathering in Athens architecture',
    captionAm: 'የጥንት ግሪክ ፈላስፎች — የአመክንዮና የብልህነት ዘሮች',
    purpose: 'Historical context for Part I & Chapter 1',
  },
  'img_p008_336x192_7b959e2afbd08a4c.jpg': {
    approvedName: 'art_ancient_scrolls_hall.jpg',
    chapterId: 'ch01',
    desc: 'Illuminated classical hall with scrolls and scholars',
    captionAm: 'የጥንት ጥበብና የመረጃ አደረጃጀት ምሳሌያዊ አዳራሽ',
    purpose: 'Atmosphere illustration for Ancient Whispers',
  },
  'img_p009_781x1433_550293d97ffc691f.jpg': {
    approvedName: 'art_clockwork_mechanism.jpg',
    chapterId: 'ch02',
    desc: 'Vertical mechanical clockwork gear sculpture',
    captionAm: 'እንደ ሰዓት የሚሠራ አእምሮ — የሜካኒካል ስሌት ምሳሌ',
    purpose: 'Metaphor for deterministic logic machines',
  },
  'img_p009_781x584_d747520f55764fbb.jpg': {
    approvedName: 'art_brass_astrolabe_clock.jpg',
    chapterId: 'ch02',
    desc: 'Antique engraved brass timepiece dial',
    captionAm: 'ታሪካዊ የሰዓት ማርሽና ትክክለኛ የስሌት ዘመን',
    purpose: 'Chapter 2 historical timepiece visual',
  },
  'img_p009_727x482_98997bff63364886.jpg': {
    approvedName: 'photo_mathematician_chalkboard.jpg',
    chapterId: 'ch02',
    desc: 'Historical scholar at chalkboard with equations',
    captionAm: 'የሎጂክና የሒሳብ መሠረቶች ተመራማሪ በጥቁር ሰሌዳ ፊት',
    purpose: 'Chapter 2 scholar portrait',
  },
  'img_p012_685x923_0f5930a8b6e016df.jpg': {
    approvedName: 'photo_donald_hebb.jpg',
    chapterId: 'ch04',
    desc: 'Historical black-and-white portrait of Donald O. Hebb',
    captionAm: 'ዶናልድ ኦ. ሄብ (Donald O. Hebb) — የሄቢያን ለርኒንግ መሥራች',
    purpose: 'Historical portrait for Chapter 4',
  },
  'img_p013_368x258_722737389f044867.jpg': {
    approvedName: 'photo_cybernetics_chalkboard.jpg',
    chapterId: 'ch05',
    desc: 'Two scientists discussing equations at chalkboard',
    captionAm: 'የሳይበርኔቲክስ ዘመን ተመራማሪዎች በውይይት ላይ',
    purpose: 'Chapter 5 historical research photo',
  },
  'img_p013_781x978_05f9d40df2c4fa06.jpg': {
    approvedName: 'photo_norbert_wiener.jpg',
    chapterId: 'ch05',
    desc: 'Norbert Wiener seated at desk (reused errantly in Ch. 17)',
    captionAm: 'ኖርበርት ዊነር (Norbert Wiener) — የሳይበርኔቲክስ መሥራች',
    purpose: 'Historical portrait for Chapter 5 only (flagged Ch. 17 mismatch)',
  },
  'img_p014_859x1067_75604bf40c244539.jpg': {
    approvedName: 'photo_rosenblatt_wiring.jpg',
    chapterId: 'part03',
    desc: 'Frank Rosenblatt wiring Mark I Perceptron patchbay',
    captionAm: 'ፍራንክ ሮዘንብላት የማርክ 1 ፐርሴፕትሮን ሽቦዎችን ሲያገናኝ',
    purpose: 'Historical hardware photograph for Part III',
  },
  'img_p015_500x574_6397f15b75543ab6.jpg': {
    approvedName: 'photo_rosenblatt_perceptron.jpg',
    chapterId: 'ch06',
    desc: 'Frank Rosenblatt beside Mark I Perceptron chassis',
    captionAm: 'ፍራንክ ሮዘንብላት እና የመጀመሪያው አካላዊ ፐርሴፕትሮን ማሽን',
    purpose: 'Historical portrait for Chapter 6',
  },
  'img_p015_781x520_04f03e8887e25765.jpg': {
    approvedName: 'art_biological_neuron_synapse.jpg',
    chapterId: 'ch06',
    desc: '3D rendering of biological neuron soma, axon, and dendrites',
    captionAm: 'ሕይወታዊ ኒውሮን እና የሲናፕቲክ ግንኙነቶች ምስል',
    purpose: 'Biological inspiration artwork in Chapter 6',
  },
  'img_p016_781x611_6cb310b797e70319.jpg': {
    approvedName: 'photo_adaline_hardware.jpg',
    chapterId: 'ch07',
    desc: 'Vintage Adaline analog hardware console with dials',
    captionAm: 'የ1960ዎቹ የአዳላይን (Adaline) አናሎግ ኒውራል ኔትወርክ መሣሪያ',
    purpose: 'Historical hardware photo for Chapter 7',
  },
  'img_p018_256x256_4ecc457c2347f2bd.jpg': {
    approvedName: 'art_frozen_corridor.jpg',
    chapterId: 'ch08',
    desc: 'Atmospheric frozen hall illustrating First AI Winter',
    captionAm: 'የመጀመሪያው የአርቲፊሻል ኢንተለጀንስ ክረምት — የምርምር መቀዛቀዝ',
    purpose: 'Thematic illustration for Chapter 8',
  },
  'img_p028_192x336_5312421ef1b65e01.jpg': {
    approvedName: 'art_rising_spark_depths.jpg',
    chapterId: 'part06',
    desc: 'Vertical glowing spark stream rising upward',
    captionAm: 'የጥልቅ መዋቅሮች መነሣት — የብልጭታ ምልክት',
    purpose: 'Part VI opening motif',
  },
  'img_p030_512x512_82219a3abc786e3e.jpg': {
    approvedName: 'art_glowing_neural_brain.jpg',
    chapterId: 'ch11',
    desc: 'Luminous multi-colored neural network inside brain silhouette',
    captionAm: 'ባለብዙ-ንብርብር ኒውራል ኔትወርክ እና የአንጎል ምሳሌያዊ ውክልና',
    purpose: 'Chapter 11 & 12 visual motif',
  },
  'img_p053_672x384_93681f09fa53e6e1.jpg': {
    approvedName: 'art_cosmic_synapse_bloom.jpg',
    chapterId: 'part07',
    desc: 'Luminous blue and magenta neural synapse starburst',
    captionAm: 'የኮንቮሉሽንና የሪከረንት ኔትወርኮች የኃይል ብልጭታ',
    purpose: 'Thematic energy burst artwork',
  },
  'img_p062_859x484_cfbe4e9f32da101c.jpg': {
    approvedName: 'art_synaptic_spheres_tapestry.jpg',
    chapterId: 'ch21',
    desc: 'Watercolor tapestry of connected spheres and neural filaments',
    captionAm: 'የውሂብና የኃይል መልክዓ ምድር ጥበባዊ ውክልና',
    purpose: 'Artistic divider used in Parts VII–XI',
  },
};

for (const [orig, meta] of Object.entries(CLEAN_ORIGINAL_MAP)) {
  const src = path.join(ORIG_DIR, orig);
  const dst = path.join(APPROVED_DIR, meta.approvedName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
  }
}

// 2. Generate 18 Crisp Amharic SVG Diagrams (Ethiopic-native typography)
interface SvgSpec {
  file: string;
  chapterId: string;
  titleAm: string;
  captionAm: string;
  replacesOriginals: string[];
  svg: string;
}

const FONT = `'Noto Sans Ethiopic', 'Noto Serif Ethiopic', sans-serif`;
const WRAP_START = (w: number, h: number, title: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background:#ffffff;font-family:${FONT};">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a5f"/>
    </marker>
    <marker id="arrowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
    <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="6" y="6" width="${w - 12}" height="42" rx="10" fill="#1e3a5f"/>
  <rect x="6" y="34" width="${w - 12}" height="14" fill="#1e3a5f"/>
  <text x="${w / 2}" y="33" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="bold">${title}</text>`;
const WRAP_END = `</svg>`;

const SVGS: SvgSpec[] = [
  {
    file: 'fig_mcculloch_pitts_am.svg',
    chapterId: 'ch03',
    titleAm: 'የማኩሎክ-ፒትስ ኒውሮን ሞዴል (McCulloch-Pitts Neuron, 1943)',
    captionAm: 'የማኩሎክ-ፒትስ ኒውሮን መዋቅር፦ ግብዓቶች (xᵢ)፣ ሚዛኖች (wᵢ)፣ ድምር (Σ)፣ ገደብ (θ) እና ውጤት (y)',
    replacesOriginals: ['img_p010_859x483_2c808c1ae0ea8c45.jpg', 'img_p011_565x414_55993dc3fb323d15.png'],
    svg: `${WRAP_START(760, 340, 'የማኩሎክ-ፒትስ ኒውሮን ሞዴል (1943)')}
      <text x="105" y="76" text-anchor="middle" fill="#334155" font-size="13" font-weight="bold">ግብዓቶች (Inputs)</text>
      <text x="245" y="76" text-anchor="middle" fill="#334155" font-size="13" font-weight="bold">ሚዛኖች (Weights)</text>
      <text x="395" y="76" text-anchor="middle" fill="#334155" font-size="13" font-weight="bold">ድምር (Σ)</text>
      <text x="535" y="76" text-anchor="middle" fill="#334155" font-size="13" font-weight="bold">ገደብ ተግባር</text>
      <text x="675" y="76" text-anchor="middle" fill="#334155" font-size="13" font-weight="bold">ውጤት (y)</text>

      <circle cx="105" cy="115" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="105" y="120" text-anchor="middle" font-size="14" font-weight="bold">x₁</text>
      <circle cx="105" cy="175" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="105" y="180" text-anchor="middle" font-size="14" font-weight="bold">x₂</text>
      <text x="105" y="222" text-anchor="middle" font-size="18" fill="#64748b">⋮</text>
      <circle cx="105" cy="260" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="105" y="265" text-anchor="middle" font-size="14" font-weight="bold">xₙ</text>

      <rect x="215" y="100" width="60" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="245" y="120" text-anchor="middle" font-size="13" font-weight="bold">w₁</text>
      <rect x="215" y="160" width="60" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="245" y="180" text-anchor="middle" font-size="13" font-weight="bold">w₂</text>
      <rect x="215" y="245" width="60" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="245" y="265" text-anchor="middle" font-size="13" font-weight="bold">wₙ</text>

      <line x1="125" y1="115" x2="211" y2="115" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="125" y1="175" x2="211" y2="175" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="125" y1="260" x2="211" y2="260" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <circle cx="395" cy="185" r="36" fill="#dcfce7" stroke="#0f766e" stroke-width="2.2"/>
      <text x="395" y="191" text-anchor="middle" font-size="22" font-weight="bold" fill="#0f766e">Σ wᵢxᵢ</text>

      <line x1="275" y1="115" x2="361" y2="168" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="275" y1="175" x2="355" y2="184" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="275" y1="260" x2="363" y2="205" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <rect x="490" y="150" width="90" height="70" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
      <text x="535" y="178" text-anchor="middle" font-size="13" font-weight="bold" fill="#4c1d95">Σ ≥ θ ?</text>
      <polyline points="508,207 535,207 535,190 562,190" fill="none" stroke="#6d28d9" stroke-width="2.5"/>

      <line x1="431" y1="185" x2="486" y2="185" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="580" y1="185" x2="640" y2="185" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>

      <circle cx="675" cy="185" r="28" fill="#1e3a5f"/>
      <text x="675" y="190" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">y ∈ {0,1}</text>
      <text x="380" y="314" text-anchor="middle" fill="#475569" font-size="13">ቀመር፦ y = 1 (Σ wᵢxᵢ ≥ θ ከሆነ)፣ አለበለዚያ 0</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_hebbian_am.svg',
    chapterId: 'ch04',
    titleAm: 'የሄቢያን ለርኒንግ መርሕ (Hebbian Learning, 1949)',
    captionAm: '«አብረው የሚተኩሱ ኒውሮኖች አብረው ይተሳሰራሉ» — የሳይናፕቲክ ሚዛን መጠናከር (Δwᵢⱼ = η · xᵢ · xⱼ)',
    replacesOriginals: ['img_p012_685x528_b997210d790c16a6.jpg', 'img_p037_781x291_49b2f0426f42a0c6.jpg'],
    svg: `${WRAP_START(760, 320, 'ሄቢያን ለርኒንግ፦ «አብረው የሚተኩሱ አብረው ይተሳሰራሉ»')}
      <rect x="40" y="72" width="315" height="175" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="197" y="96" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a5f">1. በአንድ ጊዜ መንቃት (ከስልጠና በፊት)</text>
      <circle cx="105" cy="160" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <text x="105" y="156" text-anchor="middle" font-size="13" font-weight="bold">ኒውሮን i</text>
      <text x="105" y="174" text-anchor="middle" font-size="11" fill="#92400e">xᵢ = ንቁ</text>
      <circle cx="290" cy="160" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <text x="290" y="156" text-anchor="middle" font-size="13" font-weight="bold">ኒውሮን j</text>
      <text x="290" y="174" text-anchor="middle" font-size="11" fill="#92400e">xⱼ = ንቁ</text>
      <line x1="138" y1="160" x2="255" y2="160" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arrow)"/>
      <text x="197" y="148" text-anchor="middle" font-size="12" fill="#475569">ደካማ ሳይናፕስ (wᵢⱼ)</text>

      <rect x="405" y="72" width="315" height="175" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
      <text x="562" y="96" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f766e">2. የሳይናፕቲክ መጠናከር (ከስልጠና በኋላ)</text>
      <circle cx="470" cy="160" r="30" fill="#dcfce7" stroke="#0f766e" stroke-width="3"/>
      <text x="470" y="156" text-anchor="middle" font-size="13" font-weight="bold">ኒውሮን i</text>
      <text x="470" y="174" text-anchor="middle" font-size="11" fill="#065f46">ንቁ (xᵢ)</text>
      <circle cx="655" cy="160" r="30" fill="#dcfce7" stroke="#0f766e" stroke-width="3"/>
      <text x="655" y="156" text-anchor="middle" font-size="13" font-weight="bold">ኒውሮን j</text>
      <text x="655" y="174" text-anchor="middle" font-size="11" fill="#065f46">ንቁ (xⱼ)</text>
      <line x1="503" y1="160" x2="619" y2="160" stroke="#0f766e" stroke-width="6" marker-end="url(#arrowTeal)"/>
      <text x="562" y="143" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">የተጠናከረ ግንኙነት (+Δwᵢⱼ)</text>

      <rect x="120" y="262" width="520" height="36" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
      <text x="380" y="285" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a5f">የሄብ ቀመር፦ Δwᵢⱼ = η · xᵢ · xⱼ   (η = የመማሪያ ፍጥነት)</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_feedback_loop_am.svg',
    chapterId: 'ch05',
    titleAm: 'የሳይበርኔቲክስ የግብረመልስ ዑደት (Cybernetic Feedback Loop)',
    captionAm: 'የዊነር የግብረመልስ ዑደት፦ ግብዓት፣ ሂደት፣ ውጤት እና ራስ-አስተካካይ መቆጣጠሪያ መስመር',
    replacesOriginals: ['img_p013_781x667_6dac1b74e9d44046.jpg'],
    svg: `${WRAP_START(740, 320, 'የሳይበርኔቲክስ የግብረመልስ ዑደት (ኖርበርት ዊነር)')}
      <rect x="55" y="95" width="130" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="120" y="122" text-anchor="middle" font-size="14" font-weight="bold">ግብዓት</text>
      <text x="120" y="140" text-anchor="middle" font-size="11" fill="#475569">(Input / ዓላማ)</text>

      <rect x="295" y="95" width="150" height="58" rx="8" fill="#1e3a5f"/>
      <text x="370" y="122" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">ሥርዓት / ተቆጣጣሪ</text>
      <text x="370" y="140" text-anchor="middle" font-size="11" fill="#cbd5e1">(System / Controller)</text>

      <rect x="555" y="95" width="130" height="58" rx="8" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
      <text x="620" y="122" text-anchor="middle" font-size="14" font-weight="bold" fill="#065f46">ውጤት</text>
      <text x="620" y="140" text-anchor="middle" font-size="11" fill="#047857">(Output / እርምጃ)</text>

      <rect x="275" y="218" width="190" height="54" rx="27" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
      <text x="370" y="244" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400e">የግብረመልስ ምልክት</text>
      <text x="370" y="261" text-anchor="middle" font-size="11" fill="#78350f">(Feedback — ስህተት ልኬት)</text>

      <line x1="185" y1="124" x2="290" y2="124" stroke="#1e3a5f" stroke-width="2.5" marker-end="url(#arrow)"/>
      <line x1="445" y1="124" x2="550" y2="124" stroke="#1e3a5f" stroke-width="2.5" marker-end="url(#arrow)"/>
      <path d="M 620 153 L 620 245 L 470 245" fill="none" stroke="#b45309" stroke-width="2.5" marker-end="url(#arrowAmber)"/>
      <path d="M 275 245 L 120 245 L 120 158" fill="none" stroke="#b45309" stroke-width="2.5" marker-end="url(#arrowAmber)"/>
      <text x="370" y="295" text-anchor="middle" font-size="12" fill="#475569">ውጤቱ ከዓላማው ሲያፈነግጥ ግብረመልስ ሥርዓቱን በተከታታይ ያስተካክላል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_perceptron_am.svg',
    chapterId: 'ch06',
    titleAm: 'የሮዘንብላት ፐርሴፕትሮን መዋቅር (Rosenblatt Perceptron, 1958)',
    captionAm: 'የፐርሴፕትሮን ክብደት ማስተካከያ ዑደት፦ ግብዓቶች፣ ሚዛኖች፣ ድምር፣ የደረጃ ተግባር እና የስህተት ግብረመልስ',
    replacesOriginals: ['img_p015_740x256_ab2968e3d8cd22a9.jpg', 'img_p043_781x458_14ba044ce36ce5f9.jpg', 'img_p044_781x378_1e2259e167f80424.jpg', 'img_p045_781x586_1064f35f2609be7b.jpg'],
    svg: `${WRAP_START(760, 340, 'የሮዘንብላት ፐርሴፕትሮን እና የስህተት ማስተካከያ (1958)')}
      <circle cx="90" cy="110" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="90" y="115" text-anchor="middle" font-size="13" font-weight="bold">x₁</text>
      <circle cx="90" cy="165" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="90" y="170" text-anchor="middle" font-size="13" font-weight="bold">x₂</text>
      <circle cx="90" cy="220" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="90" y="225" text-anchor="middle" font-size="13" font-weight="bold">x₃</text>

      <rect x="180" y="95" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="207" y="114" text-anchor="middle" font-size="12" font-weight="bold">w₁</text>
      <rect x="180" y="150" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="207" y="169" text-anchor="middle" font-size="12" font-weight="bold">w₂</text>
      <rect x="180" y="205" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="207" y="224" text-anchor="middle" font-size="12" font-weight="bold">w₃</text>

      <line x1="109" y1="110" x2="176" y2="110" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="109" y1="165" x2="176" y2="165" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="109" y1="220" x2="176" y2="220" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <circle cx="345" cy="165" r="34" fill="#dcfce7" stroke="#0f766e" stroke-width="2.2"/>
      <text x="345" y="162" text-anchor="middle" font-size="17" font-weight="bold" fill="#0f766e">Σ</text>
      <text x="345" y="180" text-anchor="middle" font-size="11" fill="#065f46">wᵀx + b</text>

      <line x1="234" y1="110" x2="314" y2="148" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="234" y1="165" x2="307" y2="165" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="234" y1="220" x2="314" y2="182" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <rect x="435" y="133" width="120" height="64" rx="8" fill="#1e3a5f"/>
      <text x="495" y="160" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">የደረጃ ተግባር</text>
      <text x="495" y="180" text-anchor="middle" fill="#93c5fd" font-size="11">Step(z) → 0 ወይም 1</text>

      <line x1="379" y1="165" x2="430" y2="165" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="555" y1="165" x2="625" y2="165" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>

      <rect x="630" y="140" width="90" height="50" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
      <text x="675" y="162" text-anchor="middle" font-size="13" font-weight="bold" fill="#4c1d95">ውጤት ŷ</text>
      <text x="675" y="180" text-anchor="middle" font-size="11" fill="#5b21b6">ትንበያ</text>

      <path d="M 675 190 L 675 276 L 207 276 L 207 238" fill="none" stroke="#b45309" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#arrowAmber)"/>
      <rect x="330" y="258" width="230" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/>
      <text x="445" y="280" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">የሚዛን ማሻሻያ፦ Δwᵢ = η (y - ŷ) xᵢ</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_adaline_am.svg',
    chapterId: 'ch07',
    titleAm: 'የአዳላይን አናሎግ መዋቅር እና የLMS ስልጠና (Adaline, 1960)',
    captionAm: 'አዳላይን (Widrow–Hoff, 1960)፦ ስህተቱ የሚለካው ከሁለትዮሽ መለያ በፊት ቀጥታ ከመስመራዊ ድምሩ (Σ) ነው',
    replacesOriginals: ['img_p016_500x271_c1a1d72498963988.jpg', 'img_p016_781x373_096731754da6a3c0.jpg'],
    svg: `${WRAP_START(760, 330, 'አዳላይን (Adaline) ከፐርሴፕትሮን ያለው ቁልፍ ልዩነት (1960)')}
      <circle cx="90" cy="115" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="90" y="120" text-anchor="middle" font-size="13" font-weight="bold">x₁</text>
      <circle cx="90" cy="185" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="90" y="190" text-anchor="middle" font-size="13" font-weight="bold">xₙ</text>
      <rect x="175" y="101" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="202" y="120" text-anchor="middle" font-size="12" font-weight="bold">w₁</text>
      <rect x="175" y="171" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="202" y="190" text-anchor="middle" font-size="12" font-weight="bold">wₙ</text>
      <line x1="109" y1="115" x2="171" y2="115" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="109" y1="185" x2="171" y2="185" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <circle cx="330" cy="150" r="34" fill="#dcfce7" stroke="#0f766e" stroke-width="2.2"/>
      <text x="330" y="147" text-anchor="middle" font-size="17" font-weight="bold" fill="#0f766e">Σ</text>
      <text x="330" y="165" text-anchor="middle" font-size="11" fill="#065f46">አናሎግ z</text>
      <line x1="229" y1="115" x2="298" y2="140" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="229" y1="185" x2="298" y2="160" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <rect x="425" y="118" width="140" height="64" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="495" y="145" text-anchor="middle" font-size="13" font-weight="bold" fill="#0369a1">መስመራዊ አክቲቬሽን</text>
      <text x="495" y="165" text-anchor="middle" font-size="11" fill="#0369a1">φ(z) = z (ቀጣይነት ያለው)</text>

      <rect x="615" y="118" width="110" height="64" rx="8" fill="#1e3a5f"/>
      <text x="670" y="145" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">መለኪያ (Quantizer)</text>
      <text x="670" y="165" text-anchor="middle" font-size="11" fill="#cbd5e1">-1 ወይም +1</text>

      <line x1="364" y1="150" x2="420" y2="150" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="565" y1="150" x2="610" y2="150" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <path d="M 495 182 L 495 256 L 202 256 L 202 204" fill="none" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arrowTeal)"/>
      <rect x="260" y="236" width="320" height="38" rx="6" fill="#ecfdf5" stroke="#0f766e"/>
      <text x="420" y="260" text-anchor="middle" font-size="12" font-weight="bold" fill="#065f46">LMS ስህተት (y − z) ከQuantizer በፊት ተሰልቶ ሚዛኖችን ያዘምናል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_ai_winter_am.svg',
    chapterId: 'part04',
    titleAm: 'የመጀመሪያው የአርቲፊሻል ኢንተለጀንስ ክረምት (1974–1980)',
    captionAm: 'የXOR ገደብ (1969)፣ የላይትሂል ሪፖርት (1973) እና የገንዘብ ድጋፍ መቀዛቀዝ ዘመን',
    replacesOriginals: ['img_p017_859x859_2e9b6052ffe6fd20.jpg'],
    svg: `${WRAP_START(740, 290, 'የመጀመሪያው የአርቲፊሻል ኢንተለጀንስ ክረምት (1974–1980)')}
      <rect x="42" y="78" width="195" height="148" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="139" y="106" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a5f">1969፦ «ፐርሴፕትሮኖች»</text>
      <text x="139" y="132" text-anchor="middle" font-size="12" fill="#334155">ሚንስኪ እና ፓፐርት</text>
      <text x="139" y="156" text-anchor="middle" font-size="12" fill="#334155">የአንድ-ንብርብር ኔትወርክ</text>
      <text x="139" y="178" text-anchor="middle" font-size="12" font-weight="bold" fill="#b91c1c">የXOR ችግርን መፍታት አለመቻል</text>

      <rect x="272" y="78" width="195" height="148" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
      <text x="369" y="106" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a5f">1973፦ የላይትሂል ሪፖርት</text>
      <text x="369" y="132" text-anchor="middle" font-size="12" fill="#334155">የብሪታንያ ሳይንስ ምክር ቤት</text>
      <text x="369" y="156" text-anchor="middle" font-size="12" fill="#334155">የተጋነነ ተስፋ ትችት እና</text>
      <text x="369" y="178" text-anchor="middle" font-size="12" font-weight="bold" fill="#b91c1c">የምርምር በጀት መቋረጥ</text>

      <rect x="502" y="78" width="195" height="148" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
      <text x="599" y="106" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400e">1974–1980፦ ክረምቱ</text>
      <text x="599" y="132" text-anchor="middle" font-size="12" fill="#334155">የኒውራል ኔትወርክ ምርምር</text>
      <text x="599" y="156" text-anchor="middle" font-size="12" fill="#334155">በዝምታ ውስጥ መቀጠሉ፤</text>
      <text x="599" y="178" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">ለ1986 ዳግም ልደት መሰናዳት</text>

      <line x1="237" y1="152" x2="268" y2="152" stroke="#1e3a5f" stroke-width="2.5" marker-end="url(#arrow)"/>
      <line x1="467" y1="152" x2="498" y2="152" stroke="#1e3a5f" stroke-width="2.5" marker-end="url(#arrow)"/>
      <text x="370" y="260" text-anchor="middle" font-size="13" fill="#475569">ጥልቅ ትዕግሥት ከፍተኛውን የዲፕ ለርኒንግ አብዮት ከመቀስቀሱ በፊት የነበረው ወቅት</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_backprop_am.svg',
    chapterId: 'ch09',
    titleAm: 'የባክፕሮፓጌሽን የሁለት አቅጣጫ ፍሰት (Backpropagation, 1986)',
    captionAm: 'ወደፊት ፍሰት (ትንበያ) እና ወደኋላ ፍሰት (የስህተት ግሬዲየንት በቼይን ሩል ሚዛኖችን ሲያስተካክል)',
    replacesOriginals: ['img_p022_330x319_a273b43fce4b6f60.jpg', 'img_p023_700x312_ac9679e3b708b781.jpg', 'img_p024_369x287_c11ab8d2ffe8e267.jpg'],
    svg: `${WRAP_START(760, 340, 'ባክፕሮፓጌሽን፦ ወደፊት ትንበያ እና ወደኋላ የስህተት ፍሰት (1986)')}
      <text x="125" y="75" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">ግብዓት ንብርብር</text>
      <text x="345" y="75" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f766e">ድብቅ ንብርብር</text>
      <text x="565" y="75" text-anchor="middle" font-size="13" font-weight="bold" fill="#6d28d9">ውጤት ንብርብር</text>

      <circle cx="125" cy="120" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="125" cy="175" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="125" cy="230" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>

      <circle cx="345" cy="120" r="18" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
      <circle cx="345" cy="175" r="18" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
      <circle cx="345" cy="230" r="18" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>

      <circle cx="565" cy="148" r="18" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
      <circle cx="565" cy="202" r="18" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>

      <g stroke="#94a3b8" stroke-width="1.4">
        <line x1="143" y1="120" x2="327" y2="120"/><line x1="143" y1="120" x2="327" y2="175"/><line x1="143" y1="120" x2="327" y2="230"/>
        <line x1="143" y1="175" x2="327" y2="120"/><line x1="143" y1="175" x2="327" y2="175"/><line x1="143" y1="175" x2="327" y2="230"/>
        <line x1="143" y1="230" x2="327" y2="120"/><line x1="143" y1="230" x2="327" y2="175"/><line x1="143" y1="230" x2="327" y2="230"/>
        <line x1="363" y1="120" x2="547" y2="148"/><line x1="363" y1="120" x2="547" y2="202"/>
        <line x1="363" y1="175" x2="547" y2="148"/><line x1="363" y1="175" x2="547" y2="202"/>
        <line x1="363" y1="230" x2="547" y2="148"/><line x1="363" y1="230" x2="547" y2="202"/>
      </g>

      <rect x="625" y="146" width="102" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="676" y="172" text-anchor="middle" font-size="13" font-weight="bold" fill="#991b1b">የስህተት ልኬት</text>
      <text x="676" y="190" text-anchor="middle" font-size="11" fill="#b91c1c">Loss L(y, ŷ)</text>
      <line x1="585" y1="175" x2="621" y2="175" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>

      <path d="M 160 272 L 540 272" stroke="#0f766e" stroke-width="3" marker-end="url(#arrowTeal)"/>
      <text x="350" y="264" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">1. ወደፊት ፍሰት (Forward Pass)፦ ትንበያ ማመንጨት</text>

      <path d="M 650 302 L 160 302" stroke="#b45309" stroke-width="3" stroke-dasharray="7,4" marker-end="url(#arrowAmber)"/>
      <text x="405" y="322" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">2. ወደኋላ ፍሰት (Backpropagation)፦ ∂L/∂w በቼይን ሩል ሚዛኖችን ማስተካከል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_mlp_am.svg',
    chapterId: 'ch10',
    titleAm: 'መልቲ-ሌየር ፐርሴፕትሮን (Multi-Layer Perceptron / MLP)',
    captionAm: 'ከአንድ-ንብርብር ውስንነት በተቃራኒ ድብቅ ንብርብሮች ኢ-መስመራዊ የውሳኔ ወሰኖችን ይፈጥራሉ',
    replacesOriginals: ['img_p025_754x425_2aead8847ad71ccf.jpg', 'img_p026_781x259_44e3718945000399.jpg', 'img_p027_781x552_4498e5ef42cfe1b2.jpg', 'img_p049_859x484_89da86e937710edf.jpg'],
    svg: `${WRAP_START(760, 320, 'መልቲ-ሌየር ፐርሴፕትሮን (MLP) — የውክልና ተዋረድ')}
      <rect x="45" y="72" width="150" height="215" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="120" y="95" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">ግብዓት ንብርብር</text>
      <circle cx="120" cy="135" r="16" fill="#3b82f6"/><text x="120" y="140" text-anchor="middle" fill="#fff" font-size="12">x₁</text>
      <circle cx="120" cy="190" r="16" fill="#3b82f6"/><text x="120" y="195" text-anchor="middle" fill="#fff" font-size="12">x₂</text>
      <circle cx="120" cy="245" r="16" fill="#3b82f6"/><text x="120" y="250" text-anchor="middle" fill="#fff" font-size="12">x₃</text>

      <rect x="225" y="72" width="310" height="215" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="380" y="95" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">ድብቅ ንብርብሮች (Hidden Layers + አክቲቬሽን)</text>
      <circle cx="305" cy="125" r="16" fill="#0f766e"/><text x="305" y="130" text-anchor="middle" fill="#fff" font-size="11">h₁</text>
      <circle cx="305" cy="170" r="16" fill="#0f766e"/><text x="305" y="175" text-anchor="middle" fill="#fff" font-size="11">h₂</text>
      <circle cx="305" cy="215" r="16" fill="#0f766e"/><text x="305" y="220" text-anchor="middle" fill="#fff" font-size="11">h₃</text>
      <circle cx="305" cy="260" r="16" fill="#0f766e"/><text x="305" y="265" text-anchor="middle" fill="#fff" font-size="11">h₄</text>

      <circle cx="455" cy="140" r="16" fill="#047857"/><text x="455" y="145" text-anchor="middle" fill="#fff" font-size="11">h'₁</text>
      <circle cx="455" cy="192" r="16" fill="#047857"/><text x="455" y="197" text-anchor="middle" fill="#fff" font-size="11">h'₂</text>
      <circle cx="455" cy="244" r="16" fill="#047857"/><text x="455" y="249" text-anchor="middle" fill="#fff" font-size="11">h'₃</text>

      <rect x="565" y="72" width="150" height="215" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
      <text x="640" y="95" text-anchor="middle" font-size="13" font-weight="bold" fill="#5b21b6">ውጤት ንብርብር</text>
      <circle cx="640" cy="160" r="18" fill="#6d28d9"/><text x="640" y="165" text-anchor="middle" fill="#fff" font-size="12">ŷ₁</text>
      <circle cx="640" cy="222" r="18" fill="#6d28d9"/><text x="640" y="227" text-anchor="middle" fill="#fff" font-size="12">ŷ₂</text>

      <line x1="145" y1="190" x2="280" y2="190" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="330" y1="190" x2="430" y2="190" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="480" y1="190" x2="615" y2="190" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="380" y="308" text-anchor="middle" font-size="12" fill="#475569">ሁለንተናዊ አቅራቢ (Universal Approximator)፦ ከዝቅተኛ ባህሪያት ወደ ረቂቅ ጽንሰ-ሐሳቦች</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_relu_am.svg',
    chapterId: 'ch13',
    titleAm: 'የሬሉ (ReLU) አክቲቬሽን ፋንክሽን፦ f(x) = max(0, x)',
    captionAm: 'ሬሉ (ReLU) አሉታዊ እሴቶችን ወደ 0 ሲቆርጥ ለአዎንታዊ እሴቶች መስመራዊ ግሬዲየንት (1) ይጠብቃል',
    replacesOriginals: ['img_p034_781x600_791ca780e4cd5c74.jpg'],
    svg: `${WRAP_START(740, 320, 'ሬሉ (ReLU) vs ሲግሞይድ — የቫኒሺንግ ግሬዲየንት መፍትሔ')}
      <rect x="40" y="70" width="315" height="205" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="197" y="92" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f766e">ReLU: f(x) = max(0, x)</text>
      <line x1="70" y1="225" x2="325" y2="225" stroke="#64748b" stroke-width="1.5"/>
      <line x1="197" y1="108" x2="197" y2="252" stroke="#64748b" stroke-width="1.5"/>
      <polyline points="80,225 197,225 305,120" fill="none" stroke="#0f766e" stroke-width="4"/>
      <text x="235" y="138" font-size="11.5" font-weight="bold" fill="#0f766e">ግሬዲየንት = 1</text>
      <text x="125" y="212" font-size="11" fill="#64748b">x ≤ 0 → 0</text>

      <rect x="385" y="70" width="315" height="205" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="542" y="92" text-anchor="middle" font-size="14" font-weight="bold" fill="#b45309">ሲግሞይድ (Sigmoid) — መጥፋት</text>
      <line x1="415" y1="225" x2="670" y2="225" stroke="#64748b" stroke-width="1.5"/>
      <line x1="542" y1="108" x2="542" y2="252" stroke="#64748b" stroke-width="1.5"/>
      <path d="M 425 220 C 495 220, 515 195, 542 170 C 570 145, 590 120, 660 120" fill="none" stroke="#b45309" stroke-width="3.5"/>
      <text x="612" y="142" text-anchor="middle" font-size="10.5" fill="#b45309">ጠፍጣፋ (ግሬዲየንት ≈ 0)</text>
      <text x="480" y="242" text-anchor="middle" font-size="10.5" fill="#b45309">ጠፍጣፋ (ግሬዲየንት ≈ 0)</text>
      <text x="370" y="298" text-anchor="middle" font-size="12" fill="#475569">ሬሉ (ReLU) ፈጣን ስሌትና ጥልቅ ንብርብሮችን ያለ የግሬዲየንት መጥፋት ማሰልጠን አስቻለ</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_dropout_am.svg',
    chapterId: 'ch14',
    titleAm: 'ድሮፕአውት (Dropout) — ትርምስ እንደ መምህር',
    captionAm: 'በስልጠና ወቅት ኒውሮኖችን በዘፈቀደ በማቦዘን ጥገኝነትን መስበር እና ጠንካራ ውክልና መገንባት',
    replacesOriginals: ['img_p070_781x409_411140a9d4e5c73c.jpg'],
    svg: `${WRAP_START(760, 320, 'ድሮፕአውት (Dropout) ሬጉላራይዜሽን')}
      <rect x="40" y="70" width="320" height="200" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="200" y="93" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">መደበኛ ኒውራል ኔትወርክ</text>
      <circle cx="100" cy="140" r="14" fill="#3b82f6"/><circle cx="100" cy="185" r="14" fill="#3b82f6"/><circle cx="100" cy="230" r="14" fill="#3b82f6"/>
      <circle cx="200" cy="130" r="14" fill="#0f766e"/><circle cx="200" cy="175" r="14" fill="#0f766e"/><circle cx="200" cy="220" r="14" fill="#0f766e"/>
      <circle cx="300" cy="160" r="15" fill="#6d28d9"/><circle cx="300" cy="205" r="15" fill="#6d28d9"/>
      <g stroke="#94a3b8" stroke-width="1.3">
        <line x1="114" y1="140" x2="186" y2="130"/><line x1="114" y1="140" x2="186" y2="175"/><line x1="114" y1="140" x2="186" y2="220"/>
        <line x1="114" y1="185" x2="186" y2="130"/><line x1="114" y1="185" x2="186" y2="175"/><line x1="114" y1="185" x2="186" y2="220"/>
        <line x1="114" y1="230" x2="186" y2="130"/><line x1="114" y1="230" x2="186" y2="175"/><line x1="114" y1="230" x2="186" y2="220"/>
        <line x1="214" y1="130" x2="285" y2="160"/><line x1="214" y1="175" x2="285" y2="160"/><line x1="214" y1="220" x2="285" y2="205"/>
      </g>

      <rect x="400" y="70" width="320" height="200" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
      <text x="560" y="93" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400e">በስልጠና ወቅት ከድሮፕአውት ጋር</text>
      <circle cx="460" cy="140" r="14" fill="#3b82f6"/><circle cx="460" cy="185" r="14" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><circle cx="460" cy="230" r="14" fill="#3b82f6"/>
      <text x="460" y="190" text-anchor="middle" fill="#dc2626" font-weight="bold" font-size="14">✕</text>
      <circle cx="560" cy="130" r="14" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><circle cx="560" cy="175" r="14" fill="#0f766e"/><circle cx="560" cy="220" r="14" fill="#0f766e"/>
      <text x="560" y="135" text-anchor="middle" fill="#dc2626" font-weight="bold" font-size="14">✕</text>
      <circle cx="660" cy="160" r="15" fill="#6d28d9"/><circle cx="660" cy="205" r="15" fill="#6d28d9"/>
      <g stroke="#0f766e" stroke-width="1.8">
        <line x1="474" y1="140" x2="546" y2="175"/><line x1="474" y1="140" x2="546" y2="220"/>
        <line x1="474" y1="230" x2="546" y2="175"/><line x1="474" y1="230" x2="546" y2="220"/>
        <line x1="574" y1="175" x2="645" y2="160"/><line x1="574" y1="220" x2="645" y2="205"/>
      </g>
      <text x="380" y="296" text-anchor="middle" font-size="12" fill="#475569">✕ = በዘፈቀደ የቦዘኑ ኒውሮኖች — በመፈተኛ ጊዜ ሁሉም ኒውሮኖች አብረው ይሠራሉ</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_cnn_am.svg',
    chapterId: 'ch18',
    titleAm: 'ኮንቮሉሽናል ኒውራል ኔትወርክ (CNN) — ማየት የተማሩት ዓይኖች',
    captionAm: 'የCNN ተዋረዳዊ ሂደት፦ ግብዓት ምስል → ኮንቮሉሽን ንብርብር → ፑሊንግ → ሙሉ በሙሉ የተያያዘ ምደባ',
    replacesOriginals: ['img_p039_627x376_589f6f39e8402019.jpg'],
    svg: `${WRAP_START(760, 310, 'የኮንቮሉሽናል ኒውራል ኔትወርክ (CNN) መዋቅር')}
      <rect x="40" y="95" width="95" height="115" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="87" y="148" text-anchor="middle" font-size="13" font-weight="bold">ግብዓት ምስል</text>
      <text x="87" y="168" text-anchor="middle" font-size="11" fill="#0369a1">(Pixels)</text>

      <rect x="180" y="85" width="120" height="135" rx="6" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
      <rect x="192" y="97" width="96" height="111" rx="4" fill="#bbf7d0" stroke="#0f766e"/>
      <text x="240" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">ኮንቮሉሽን</text>
      <text x="240" y="168" text-anchor="middle" font-size="11" fill="#047857">(የባህሪ ማጣሪያዎች)</text>

      <rect x="345" y="102" width="105" height="100" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="397" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400e">ፑሊንግ</text>
      <text x="397" y="168" text-anchor="middle" font-size="11" fill="#78350f">(Pooling)</text>

      <rect x="495" y="95" width="110" height="115" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
      <text x="550" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#4c1d95">ጥልቅ ንብርብር</text>
      <text x="550" y="168" text-anchor="middle" font-size="11" fill="#5b21b6">(Fully Connected)</text>

      <rect x="645" y="115" width="80" height="75" rx="8" fill="#1e3a5f"/>
      <text x="685" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">ምደባ</text>
      <text x="685" y="166" text-anchor="middle" font-size="11" fill="#93c5fd">(ውጤት)</text>

      <line x1="135" y1="152" x2="175" y2="152" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="300" y1="152" x2="340" y2="152" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="450" y1="152" x2="490" y2="152" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="605" y1="152" x2="640" y2="152" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>

      <text x="380" y="275" text-anchor="middle" font-size="12" fill="#475569">ከጠርዞችና ቅርፆች አንስቶ እስከ ሙሉ ነገሮች ድረስ ተዋረዳዊ የእይታ ባህሪያትን መለየት</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_rnn_lstm_am.svg',
    chapterId: 'ch19',
    titleAm: 'ሪከረንት ኒውራል ኔትወርክ (RNN) እና LSTM ትውስታ በሮች',
    captionAm: 'RNN በጊዜ ሂደት የተዘረጋ ቅደም ተከተል እና የLSTM የመርሳት/ግብዓት/ውጤት በሮች',
    replacesOriginals: ['img_p056_498x344_4bcf2d0d56f14829.jpg', 'img_p058_510x289_c3664bb96daf1ba7.jpg', 'img_p060_470x380_b6c6490a82f8d2e3.jpg'],
    svg: `${WRAP_START(760, 320, 'ሪከረንት ኒውራል ኔትወርክ (RNN) እና የLSTM ትውስታ በሮች')}
      <rect x="45" y="75" width="320" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="205" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">በጊዜ የተዘረጋ RNN (Unrolled)</text>
      <rect x="75" y="135" width="56" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="103" y="162" text-anchor="middle" font-size="13" font-weight="bold">hₜ₋₁</text>
      <rect x="177" y="135" width="56" height="44" rx="6" fill="#0f766e"/><text x="205" y="162" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">hₜ</text>
      <rect x="279" y="135" width="56" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="307" y="162" text-anchor="middle" font-size="13" font-weight="bold">hₜ₊₁</text>
      <line x1="131" y1="157" x2="173" y2="157" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="233" y1="157" x2="275" y2="157" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="103" y="232" text-anchor="middle" font-size="12" fill="#475569">xₜ₋₁</text>
      <text x="205" y="232" text-anchor="middle" font-size="12" fill="#475569">xₜ</text>
      <text x="307" y="232" text-anchor="middle" font-size="12" fill="#475569">xₜ₊₁</text>
      <line x1="103" y1="215" x2="103" y2="183" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrow)"/>
      <line x1="205" y1="215" x2="205" y2="183" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrow)"/>
      <line x1="307" y1="215" x2="307" y2="183" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrow)"/>

      <rect x="395" y="75" width="325" height="190" rx="8" fill="#f0fdf4" stroke="#0f766e"/>
      <text x="557" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">የLSTM ሕዋስ (Memory Cell State cₜ)</text>
      <line x1="415" y1="126" x2="695" y2="126" stroke="#0f766e" stroke-width="3.5" marker-end="url(#arrowTeal)"/>
      <rect x="422" y="160" width="84" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="464" y="180" text-anchor="middle" font-size="11" font-weight="bold">የመርሳት በር</text><text x="464" y="196" text-anchor="middle" font-size="10">(Forget Gate)</text>
      <rect x="516" y="160" width="84" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="558" y="180" text-anchor="middle" font-size="11" font-weight="bold">የግብዓት በር</text><text x="558" y="196" text-anchor="middle" font-size="10">(Input Gate)</text>
      <rect x="610" y="160" width="84" height="44" rx="6" fill="#ede9fe" stroke="#6d28d9"/><text x="652" y="180" text-anchor="middle" font-size="11" font-weight="bold">የውጤት በር</text><text x="652" y="196" text-anchor="middle" font-size="10">(Output Gate)</text>
      <text x="380" y="294" text-anchor="middle" font-size="12" fill="#475569">LSTM የረጅም ጊዜ ትውስታን በበሮች (gates) በመቆጣጠር የቫኒሺንግ ግሬዲየንትን ያልፋል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_gradient_descent_am.svg',
    chapterId: 'ch22',
    titleAm: 'የግሬዲየንት ዲሴንት መውረድ (Gradient Descent Optimization)',
    captionAm: 'በስህተት መልክዓ ምድር ላይ ከግምታዊ መነሻ ወደ ዝቅተኛው የስህተት ነጥብ የሚደረግ የደረጃ በደረጃ ጉዞ',
    replacesOriginals: ['img_p065_781x494_f9083c870821950d.jpg'],
    svg: `${WRAP_START(740, 320, 'ግሬዲየንት ዲሴንት፦ በስህተት መልክዓ ምድር ቁልቁል መጓዝ')}
      <line x1="90" y1="255" x2="660" y2="255" stroke="#475569" stroke-width="1.8"/>
      <line x1="90" y1="75" x2="90" y2="255" stroke="#475569" stroke-width="1.8"/>
      <text x="72" y="165" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 72 165)">የስህተት መጠን L(w)</text>
      <text x="375" y="278" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">የሞዴል ሚዛን (w)</text>

      <path d="M 140 95 Q 375 360 610 95" fill="none" stroke="#1e3a5f" stroke-width="3.5"/>
      <circle cx="542" cy="147" r="7" fill="#dc2626"/>
      <text x="580" y="138" font-size="12" font-weight="bold" fill="#dc2626">የመነሻ ግምት</text>
      <line x1="542" y1="147" x2="482" y2="189" stroke="#b45309" stroke-width="2.5" marker-end="url(#arrowAmber)"/>
      <circle cx="480" cy="191" r="6" fill="#d97706"/>
      <text x="498" y="206" font-size="12" fill="#92400e">ቀጣይ እርምጃ (−η∇L)</text>
      <line x1="480" y1="191" x2="420" y2="218" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arrowTeal)"/>
      <circle cx="375" cy="227" r="8" fill="#0f766e"/>
      <text x="375" y="247" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">ዝቅተኛ ስህተት (Minimum)</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_learning_rate_am.svg',
    chapterId: 'ch22',
    titleAm: 'የመማሪያ ፍጥነት (Learning Rate η) ተጽዕኖ',
    captionAm: 'ከልክ ያለፈ ትልቅ ፍጥነት (መንገዳገድ) እና በቂ አነስተኛ ፍጥነት (ወደ ዝቅተኛው ነጥብ መረጋጋት)',
    replacesOriginals: ['img_p066_781x366_b05e40345bf0e74a.jpg'],
    svg: `${WRAP_START(740, 310, 'የመማሪያ ፍጥነት (Learning Rate η) ተጽዕኖ')}
      <rect x="40" y="68" width="315" height="215" rx="8" fill="#fff1f2" stroke="#fda4af"/>
      <text x="197" y="92" text-anchor="middle" font-size="13" font-weight="bold" fill="#9f1239">ከልክ ያለፈ ትልቅ ፍጥነት (Big η)</text>
      <path d="M 85 110 Q 197 330 310 110" fill="none" stroke="#334155" stroke-width="2.5"/>
      <polyline points="110,150 280,142 125,175 265,168" fill="none" stroke="#e11d48" stroke-width="2.5" marker-end="url(#arrowAmber)"/>
      <text x="197" y="264" text-anchor="middle" font-size="11" fill="#881337">ዝቅተኛውን ነጥብ ዘሎ ወዲያና ወዲህ ይንገዳገዳል</text>

      <rect x="385" y="68" width="315" height="215" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="542" y="92" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">ተመጣጣኝ ትንሽ ፍጥነት (Optimal η)</text>
      <path d="M 430 110 Q 542 330 655 110" fill="none" stroke="#334155" stroke-width="2.5"/>
      <polyline points="455,150 478,180 502,201 524,213 542,218" fill="none" stroke="#0f766e" stroke-width="2.8" marker-end="url(#arrowTeal)"/>
      <circle cx="542" cy="220" r="6" fill="#0f766e"/>
      <text x="542" y="264" text-anchor="middle" font-size="11" fill="#065f46">በእርጋታ ወደ ዝቅተኛው የስህተት ነጥብ ይደርሳል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_weight_init_am.svg',
    chapterId: 'ch23',
    titleAm: 'የሚዛን ጅምር እሴት አሰጣጥ ስልቶች (Weight Initialization)',
    captionAm: 'የሚዛን ጅምር እሴት አሰጣጥ (Xavier/Glorot እና He Initialization) እና ሌየር/ባች ኖርማላይዜሽን',
    replacesOriginals: ['img_p067_781x494_39d1604f48245fdb.jpg', 'img_p068_685x353_e752877f2b5b0076.jpg'],
    svg: `${WRAP_START(760, 320, 'የሚዛን ጅምር እሴት አሰጣጥ (Weight Initialization Strategies)')}
      <rect x="55" y="135" width="165" height="60" rx="8" fill="#1e3a5f"/>
      <text x="137" y="162" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">የጅምር እሴት አሰጣጥ</text>
      <text x="137" y="180" text-anchor="middle" fill="#cbd5e1" font-size="11">(Initialization)</text>

      <rect x="275" y="88" width="165" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="357" y="110" text-anchor="middle" font-size="12" font-weight="bold">ያለ ቅድመ-ስልጠና</text>
      <text x="357" y="127" text-anchor="middle" font-size="11" fill="#0369a1">(Without pre-training)</text>

      <rect x="275" y="190" width="165" height="50" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="357" y="212" text-anchor="middle" font-size="12" font-weight="bold">ከቅድመ-ስልጠና ጋር</text>
      <text x="357" y="229" text-anchor="middle" font-size="11" fill="#5b21b6">(With pre-training)</text>

      <rect x="495" y="68" width="220" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
      <text x="605" y="94" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">በዘፈቀደ / በክፍል-ስፋት (Xavier / He)</text>

      <rect x="495" y="124" width="220" height="42" rx="6" fill="#dcfce7" stroke="#0f766e"/>
      <text x="605" y="150" text-anchor="middle" font-size="12" font-weight="bold" fill="#065f46">በውሂብ የተመሠረተ (Data-driven)</text>

      <rect x="495" y="188" width="220" height="42" rx="6" fill="#f1f5f9" stroke="#64748b"/>
      <text x="605" y="214" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">ድብልቅ እና ራስ-ተቆጣጣሪ ቅድመ-ስልጠና</text>

      <line x1="220" y1="155" x2="271" y2="115" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="220" y1="175" x2="271" y2="215" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="440" y1="108" x2="491" y2="90" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrow)"/>
      <line x1="440" y1="120" x2="491" y2="145" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrow)"/>
      <line x1="440" y1="215" x2="491" y2="210" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrow)"/>

      <text x="380" y="288" text-anchor="middle" font-size="12" fill="#475569">ሚዛኖችን በትክክለኛ ስርጭት መጀመር የግሬዲየንት መጥፋትንና መፈንዳትን ይከላከላል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_overfitting_am.svg',
    chapterId: 'ch24',
    titleAm: 'በቂ ያልሆነ መላመድ (Underfitting)፣ ተመጣጣኝ ብቃት እና ከልክ ያለፈ መላመድ (Overfitting)',
    captionAm: 'ሬጉላራይዜሽን ሞዴሉ ድምፅን ከመሸምደድ ይልቅ ዋናውን ንድፍ እንዲይዝ ሚዛን ይሰጣል',
    replacesOriginals: ['img_p069_781x439_9e2ac3231d403a32.jpg'],
    svg: `${WRAP_START(760, 300, 'ሬጉላራይዜሽን፦ በUnderfitting እና በOverfitting መካከል ያለው ሚዛን')}
      <rect x="35" y="70" width="215" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="142" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#b45309">በቂ ያልሆነ (Underfitting)</text>
      <circle cx="65" cy="210" r="4" fill="#3b82f6"/><circle cx="95" cy="175" r="4" fill="#3b82f6"/><circle cx="125" cy="145" r="4" fill="#3b82f6"/><circle cx="160" cy="140" r="4" fill="#3b82f6"/><circle cx="195" cy="160" r="4" fill="#3b82f6"/><circle cx="220" cy="195" r="4" fill="#3b82f6"/>
      <line x1="55" y1="190" x2="228" y2="155" stroke="#b45309" stroke-width="2.5"/>
      <text x="142" y="245" text-anchor="middle" font-size="11" fill="#64748b">ከመጠን በላይ ቀላል (ከፍተኛ ስህተት)</text>

      <rect x="272" y="70" width="215" height="190" rx="8" fill="#f0fdf4" stroke="#0f766e" stroke-width="2"/>
      <text x="380" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">ተመጣጣኝ ብቃት (Optimised)</text>
      <circle cx="302" cy="210" r="4" fill="#3b82f6"/><circle cx="332" cy="175" r="4" fill="#3b82f6"/><circle cx="362" cy="145" r="4" fill="#3b82f6"/><circle cx="397" cy="140" r="4" fill="#3b82f6"/><circle cx="432" cy="160" r="4" fill="#3b82f6"/><circle cx="457" cy="195" r="4" fill="#3b82f6"/>
      <path d="M 295 218 Q 375 105 462 200" fill="none" stroke="#0f766e" stroke-width="3"/>
      <text x="380" y="245" text-anchor="middle" font-size="11" fill="#065f46">ጥሩ ጄኔራላይዜሽን (ሚዛናዊ)</text>

      <rect x="510" y="70" width="215" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="617" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">ከልክ ያለፈ (Overfitting)</text>
      <circle cx="540" cy="210" r="4" fill="#3b82f6"/><circle cx="570" cy="175" r="4" fill="#3b82f6"/><circle cx="600" cy="145" r="4" fill="#3b82f6"/><circle cx="635" cy="140" r="4" fill="#3b82f6"/><circle cx="670" cy="160" r="4" fill="#3b82f6"/><circle cx="695" cy="195" r="4" fill="#3b82f6"/>
      <polyline points="540,210 555,150 570,175 586,120 600,145 618,170 635,140 655,190 670,160 695,195" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <text x="617" y="245" text-anchor="middle" font-size="11" fill="#991b1b">ድምፅን ሸምድዷል (ደካማ ውጤት)</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_non_convexity_am.svg',
    chapterId: 'ch25',
    titleAm: 'የኖን-ኮንቬክሲቲ (Non-Convexity) መልክዓ ምድር',
    captionAm: 'አካባቢያዊ ዝቅተኛ (Local Minimum)፣ ዓለም አቀፋዊ ዝቅተኛ (Global Minimum) እና የኮርቻ ነጥብ (Saddle Point)',
    replacesOriginals: ['img_p071_781x212_a2ba026d763b9d36.jpg', 'img_p072_781x586_65399b7f2c09524f.jpg'],
    svg: `${WRAP_START(740, 310, 'የኖን-ኮንቬክስ ስህተት መልክዓ ምድር (Non-Convex Loss Surface)')}
      <line x1="65" y1="255" x2="675" y2="255" stroke="#64748b" stroke-width="1.5"/>
      <path d="M 85 110 C 130 230, 175 230, 215 165 C 250 110, 285 140, 315 140 C 350 140, 385 250, 445 245 C 505 240, 540 130, 585 155 C 620 175, 645 120, 665 95" fill="none" stroke="#1e3a5f" stroke-width="3.5"/>
      <circle cx="163" cy="202" r="7" fill="#d97706"/>
      <text x="163" y="228" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">አካባቢያዊ ዝቅተኛ (Local Min)</text>

      <circle cx="300" cy="134" r="7" fill="#7c3aed"/>
      <text x="300" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#5b21b6">የኮርቻ ነጥብ (Saddle Point)</text>

      <circle cx="435" cy="245" r="8" fill="#0f766e"/>
      <text x="435" y="274" text-anchor="middle" font-size="12" font-weight="bold" fill="#065f46">ዓለም አቀፋዊ ዝቅተኛ (Global Min)</text>

      <text x="370" y="295" text-anchor="middle" font-size="12" fill="#475569">ከፍተኛ መጠን ባላቸው ኒውራል ኔትወርኮች ውስጥ የኮርቻ ነጥቦች ከአካባቢያዊ ዝቅተኛ ይበልጥ የተለመዱ ናቸው</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_hyperparams_am.svg',
    chapterId: 'ch26',
    titleAm: 'የሃይፐርፓራሜትር መቃኛ ዘዴዎች (Hyperparameter Tuning)',
    captionAm: 'የግሪድ ፍለጋ (Grid Search)፣ የዘፈቀደ ፍለጋ (Random Search) እና የቤይዥያን ማመቻቸት (Bayesian Optimization)',
    replacesOriginals: ['img_p073_781x441_e41a95ede7bb1bfc.jpg', 'img_p074_781x469_b9e16e73663b5e20.jpg'],
    svg: `${WRAP_START(760, 310, 'የሃይፐርፓራሜትሮች ዳንስ — የፍለጋ ስልቶች ንጽጽር')}
      <rect x="40" y="70" width="210" height="200" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="145" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">ግሪድ ፍለጋ (Grid)</text>
      <g fill="#3b82f6">
        <circle cx="95" cy="130" r="5"/><circle cx="145" cy="130" r="5"/><circle cx="195" cy="130" r="5"/>
        <circle cx="95" cy="175" r="5"/><circle cx="145" cy="175" r="5"/><circle cx="195" cy="175" r="5"/>
        <circle cx="95" cy="220" r="5"/><circle cx="145" cy="220" r="5"/><circle cx="195" cy="220" r="5"/>
      </g>
      <text x="145" y="253" text-anchor="middle" font-size="11" fill="#475569">ሥርዓታዊ ነገር ግን ውድ</text>

      <rect x="275" y="70" width="210" height="200" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="380" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f766e">የዘፈቀደ ፍለጋ (Random)</text>
      <g fill="#0f766e">
        <circle cx="315" cy="122" r="5"/><circle cx="430" cy="134" r="5"/><circle cx="355" cy="160" r="5"/>
        <circle cx="405" cy="185" r="5"/><circle cx="325" cy="205" r="5"/><circle cx="445" cy="218" r="5"/>
        <circle cx="372" cy="228" r="5"/><circle cx="390" cy="128" r="5"/><circle cx="342" cy="188" r="5"/>
      </g>
      <text x="380" y="253" text-anchor="middle" font-size="11" fill="#065f46">አስፈላጊ መለኪያዎችን በፍጥነት ያገኛል</text>

      <rect x="510" y="70" width="210" height="200" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
      <text x="615" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#5b21b6">ቤይዥያን ማመቻቸት</text>
      <path d="M 530 205 Q 575 125 615 165 T 700 135" fill="none" stroke="#6d28d9" stroke-width="2.5"/>
      <circle cx="575" cy="155" r="6" fill="#d97706"/><circle cx="655" cy="148" r="7" fill="#0f766e"/>
      <text x="615" y="253" text-anchor="middle" font-size="11" fill="#5b21b6">ካለፉ ውጤቶች እየተማረ ይመርጣል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_ebm_landscape_am.svg',
    chapterId: 'ch27',
    titleAm: 'የኢነርጂ-ቤዝድ ሞዴሎች (EBMs) የኃይል መልክዓ ምድር',
    captionAm: 'E(x, y) ለትክክለኛ/ተፈለጉ ቅንጅቶች ዝቅተኛ ኃይል እና ለማይመጥኑ ቅንጅቶች ከፍተኛ ኃይል ይሰጣል',
    replacesOriginals: ['img_p076_781x277_4523efca0f106f3e.jpg', 'img_p077_781x273_a86b795796bb802f.jpg', 'img_p082_781x781_c9cbaa5b151e2c74.jpg'],
    svg: `${WRAP_START(740, 320, 'ኢነርጂ-ቤዝድ ሞዴሎች (EBMs) — የኃይል መልክዓ ምድር E(x, y)')}
      <line x1="75" y1="245" x2="675" y2="245" stroke="#475569" stroke-width="1.6"/>
      <line x1="75" y1="78" x2="75" y2="245" stroke="#475569" stroke-width="1.6"/>
      <text x="54" y="160" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 54 160)">ኃይል E(x, y)</text>
      <text x="375" y="268" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">የተለዋዋጮች ቅንጅት / ሁኔታዎች (States)</text>

      <path d="M 105 115 C 155 115, 175 232, 235 232 C 295 232, 325 108, 385 108 C 445 108, 475 225, 535 225 C 595 225, 620 115, 655 115" fill="none" stroke="#1e3a5f" stroke-width="3.5"/>
      <circle cx="235" cy="232" r="8" fill="#0f766e"/>
      <text x="235" y="196" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#065f46">ዝቅተኛ ኃይል (ተፈለገ ቅንጅት)</text>

      <circle cx="385" cy="108" r="7" fill="#dc2626"/>
      <text x="385" y="90" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#991b1b">ከፍተኛ ኃይል (የማይጣጣም)</text>

      <circle cx="535" cy="225" r="8" fill="#0f766e"/>
      <text x="535" y="186" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#065f46">የመሳብ ገንዳ</text>
      <text x="535" y="201" text-anchor="middle" font-size="10.5" fill="#065f46">(Basin of Attraction)</text>
      <text x="375" y="295" text-anchor="middle" font-size="12" fill="#475569">መማር፦ ለትክክለኛ ውሂብ ሸለቆዎችን መቅረፅና ለተሳሳቱ ቅንጅቶች ተራራዎችን ከፍ ማድረግ</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_ssl_attention_am.svg',
    chapterId: 'ch32',
    titleAm: 'ራስ-ተቆጣጣሪ ትምህርት እና የትራንስፎርመር የራስ-ትኩረት ውይይት',
    captionAm: 'መለያ ከሌለው ውሂብ ቅድመ-ተግባራትን መፍጠር እና በራስ-ትኩረት (Self-Attention) የውስጣዊ ውይይት ግንኙነቶች',
    replacesOriginals: ['img_p080_781x287_3def54691c3bd828.jpg', 'img_p081_781x725_4f9158eedfb2649c.jpg'],
    svg: `${WRAP_START(760, 320, 'ራስ-ተቆጣጣሪ ትምህርት እና የራስ-ትኩረት (Self-Attention) ውይይት')}
      <rect x="40" y="75" width="320" height="205" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="200" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">የተሸፈነ ትንበያ (Masked Prediction)</text>
      <rect x="65" y="128" width="76" height="36" rx="6" fill="#ffffff" stroke="#0284c7"/><text x="103" y="151" text-anchor="middle" font-size="12">አእምሮ</text>
      <rect x="160" y="128" width="80" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-dasharray="4,3"/><text x="200" y="151" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">[ተሸፍኗል]</text>
      <rect x="258" y="128" width="76" height="36" rx="6" fill="#ffffff" stroke="#0284c7"/><text x="296" y="151" text-anchor="middle" font-size="12">ይማራል</text>
      <line x1="200" y1="166" x2="200" y2="210" stroke="#0f766e" stroke-width="2.2" marker-end="url(#arrowTeal)"/>
      <rect x="115" y="216" width="170" height="42" rx="6" fill="#0f766e"/>
      <text x="200" y="242" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="bold">ትንበያ፦ «በጉጉት»</text>

      <rect x="395" y="75" width="325" height="205" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
      <text x="557" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="#5b21b6">የራስ-ትኩረት (Self-Attention) ግንኙነት</text>
      <rect x="425" y="125" width="70" height="32" rx="5" fill="#ffffff" stroke="#6d28d9"/><text x="460" y="146" text-anchor="middle" font-size="12">ቶከን 1</text>
      <rect x="522" y="125" width="70" height="32" rx="5" fill="#ffffff" stroke="#6d28d9"/><text x="557" y="146" text-anchor="middle" font-size="12">ቶከን 2</text>
      <rect x="619" y="125" width="70" height="32" rx="5" fill="#ffffff" stroke="#6d28d9"/><text x="654" y="146" text-anchor="middle" font-size="12">ቶከን 3</text>
      <path d="M 460 160 Q 508 215 557 160" fill="none" stroke="#6d28d9" stroke-width="2.5"/>
      <path d="M 460 160 Q 557 245 654 160" fill="none" stroke="#a855f7" stroke-width="2"/>
      <path d="M 557 160 Q 605 205 654 160" fill="none" stroke="#0f766e" stroke-width="2.5"/>
      <text x="557" y="255" text-anchor="middle" font-size="11" fill="#4c1d95">እያንዳንዱ ቶከን ከሌሎቹ ጋር ውስጣዊ ውይይት ያደርጋል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_hinton_pioneer_am.svg',
    chapterId: 'ch17',
    titleAm: 'የዲፕ ለርኒንግ አቅኚዎች ትሪዮ (2018 የቱሪንግ ሽልማት)',
    captionAm: 'ጄፍሪ ሂንተን፣ ያን ለኩን እና ዮሹዋ ቤንጂዮ — የዘመናዊ ዲፕ ለርኒንግ የመዋቅር ምሰሶዎች',
    replacesOriginals: ['img_p046_781x441_a7deb0492ccf3fcb.jpg', 'img_p047_781x408_b586e7293d99f273.jpg'],
    svg: `${WRAP_START(760, 290, 'የዲፕ ለርኒንግ አቅኚዎች እና የ2018 የቱሪንግ ሽልማት')}
      <rect x="40" y="75" width="210" height="165" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="145" y="106" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a5f">ጄፍሪ ሂንተን</text>
      <text x="145" y="126" text-anchor="middle" font-size="11" fill="#475569">(Geoffrey Hinton)</text>
      <text x="145" y="156" text-anchor="middle" font-size="12" fill="#1e293b">ባክፕሮፓጌሽን (1986)</text>
      <text x="145" y="178" text-anchor="middle" font-size="12" fill="#1e293b">ጥልቅ እምነት ኔትወርኮች (2006)</text>
      <text x="145" y="200" text-anchor="middle" font-size="12" fill="#1e293b">ድሮፕአውት እና አሌክስኔት (2012)</text>

      <rect x="275" y="75" width="210" height="165" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.8"/>
      <text x="380" y="106" text-anchor="middle" font-size="15" font-weight="bold" fill="#065f46">ያን ለኩን</text>
      <text x="380" y="126" text-anchor="middle" font-size="11" fill="#475569">(Yann LeCun)</text>
      <text x="380" y="156" text-anchor="middle" font-size="12" fill="#1e293b">ኮንቮሉሽናል ኔትወርኮች (LeNet)</text>
      <text x="380" y="178" text-anchor="middle" font-size="12" fill="#1e293b">ኢነርጂ-ቤዝድ ሞዴሎች (EBMs)</text>
      <text x="380" y="200" text-anchor="middle" font-size="12" fill="#1e293b">ራስ-ተቆጣጣሪ ትምህርት</text>

      <rect x="510" y="75" width="210" height="165" rx="8" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="615" y="106" text-anchor="middle" font-size="15" font-weight="bold" fill="#4c1d95">ዮሹዋ ቤንጂዮ</text>
      <text x="615" y="126" text-anchor="middle" font-size="11" fill="#475569">(Yoshua Bengio)</text>
      <text x="615" y="156" text-anchor="middle" font-size="12" fill="#1e293b">የነርቭ ቋንቋ ሞዴሎች</text>
      <text x="615" y="178" text-anchor="middle" font-size="12" fill="#1e293b">የትኩረት ዘዴ (Attention)</text>
      <text x="615" y="200" text-anchor="middle" font-size="12" fill="#1e293b">አጠቃላይነት እና የAI ደህንነት</text>
      <text x="380" y="268" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a5f">«ጥልቅ ኒውራል ኔትወርኮችን የኮምፒውቲንግ ወሳኝ አካል ላደረጉ ግኝቶች» — Turing Award 2018</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_imagenet_curve_am.svg',
    chapterId: 'ch16',
    titleAm: 'የኢሜጅኔት (ImageNet) የስህተት መጠን መውረድ (2010–2017)',
    captionAm: 'ከ2012 አሌክስኔት እምርታ በኋላ የስህተት መጠኑ ከ28% ወደ 2.3% በመውረድ የሰውን ደረጃ የበለጠበት ጉዞ',
    replacesOriginals: ['img_p038_578x264_e413e4c85d6906a1.jpg'],
    svg: `${WRAP_START(740, 310, 'የኢሜጅኔት (ImageNet) የምስል ምደባ ስህተት መጠን (2010–2017)')}
      <line x1="85" y1="240" x2="665" y2="240" stroke="#475569" stroke-width="1.6"/>
      <line x1="85" y1="75" x2="85" y2="240" stroke="#475569" stroke-width="1.6"/>
      <line x1="85" y1="210" x2="665" y2="210" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="665" y="198" text-anchor="end" font-size="11" font-weight="bold" fill="#dc2626">የሰው ልጅ ደረጃ (~5.1%)</text>

      <rect x="125" y="96" width="52" height="144" fill="#94a3b8"/><text x="151" y="90" text-anchor="middle" font-size="11" font-weight="bold">28.2%</text><text x="151" y="258" text-anchor="middle" font-size="11">2010</text>
      <rect x="215" y="106" width="52" height="134" fill="#94a3b8"/><text x="241" y="100" text-anchor="middle" font-size="11" font-weight="bold">25.8%</text><text x="241" y="258" text-anchor="middle" font-size="11">2011</text>
      <rect x="305" y="162" width="52" height="78" fill="#0f766e"/><text x="331" y="154" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">15.3%</text><text x="331" y="258" text-anchor="middle" font-size="11" font-weight="bold">2012 (AlexNet)</text>
      <rect x="410" y="198" width="52" height="42" fill="#0284c7"/><text x="436" y="190" text-anchor="middle" font-size="11" font-weight="bold">6.7%</text><text x="436" y="258" text-anchor="middle" font-size="11">2014 (VGG)</text>
      <rect x="505" y="218" width="52" height="22" fill="#1d4ed8"/><text x="531" y="211" text-anchor="middle" font-size="11" font-weight="bold">3.6%</text><text x="531" y="258" text-anchor="middle" font-size="11">2015 (ResNet)</text>
      <rect x="595" y="226" width="52" height="14" fill="#6d28d9"/><text x="621" y="219" text-anchor="middle" font-size="11" font-weight="bold">2.3%</text><text x="621" y="258" text-anchor="middle" font-size="11">2017</text>
      <text x="375" y="290" text-anchor="middle" font-size="12" fill="#475569">ዝቅተኛ የስህተት መቶኛ የተሻለ ትክክለኛነትን ያመለክታል</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_gpu_parallel_am.svg',
    chapterId: 'ch15',
    titleAm: 'ሲፒዩ (CPU) vs ጂፒዩ (GPU) — ለዲፕ ለርኒንግ ትይዩ ስሌት',
    captionAm: 'ሲፒዩ ለተከታታይ ሥራ ጥቂት ኃይለኛ ኮሮች ሲኖሩት ጂፒዩ በሺዎች የሚቆጠሩ ትይዩ የማትሪክስ ኮሮች አሉት',
    replacesOriginals: ['img_p041_781x536_3fdaf52ed380c5ca.jpg'],
    svg: `${WRAP_START(740, 290, 'ሲፒዩ (CPU) vs ጂፒዩ (GPU) — የትይዩ ማትሪክስ ስሌት ኃይል')}
      <rect x="50" y="75" width="290" height="175" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
      <text x="195" y="99" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">ሲፒዩ (CPU — ተከታታይ ሂደት)</text>
      <rect x="95" y="120" width="90" height="48" rx="5" fill="#94a3b8"/><text x="140" y="149" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">ኮር 1</text>
      <rect x="205" y="120" width="90" height="48" rx="5" fill="#94a3b8"/><text x="250" y="149" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">ኮር 2</text>
      <rect x="95" y="178" width="90" height="48" rx="5" fill="#94a3b8"/><text x="140" y="207" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">ኮር 3</text>
      <rect x="205" y="178" width="90" height="48" rx="5" fill="#94a3b8"/><text x="250" y="207" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">ኮር 4</text>

      <rect x="400" y="75" width="290" height="175" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.8"/>
      <text x="545" y="99" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">ጂፒዩ (GPU — በሺዎች ትይዩ ኮሮች)</text>
      <g fill="#0f766e">
        <rect x="425" y="118" width="28" height="20" rx="3"/><rect x="461" y="118" width="28" height="20" rx="3"/><rect x="497" y="118" width="28" height="20" rx="3"/><rect x="533" y="118" width="28" height="20" rx="3"/><rect x="569" y="118" width="28" height="20" rx="3"/><rect x="605" y="118" width="28" height="20" rx="3"/><rect x="641" y="118" width="28" height="20" rx="3"/>
        <rect x="425" y="146" width="28" height="20" rx="3"/><rect x="461" y="146" width="28" height="20" rx="3"/><rect x="497" y="146" width="28" height="20" rx="3"/><rect x="533" y="146" width="28" height="20" rx="3"/><rect x="569" y="146" width="28" height="20" rx="3"/><rect x="605" y="146" width="28" height="20" rx="3"/><rect x="641" y="146" width="28" height="20" rx="3"/>
        <rect x="425" y="174" width="28" height="20" rx="3"/><rect x="461" y="174" width="28" height="20" rx="3"/><rect x="497" y="174" width="28" height="20" rx="3"/><rect x="533" y="174" width="28" height="20" rx="3"/><rect x="569" y="174" width="28" height="20" rx="3"/><rect x="605" y="174" width="28" height="20" rx="3"/><rect x="641" y="174" width="28" height="20" rx="3"/>
        <rect x="425" y="202" width="28" height="20" rx="3"/><rect x="461" y="202" width="28" height="20" rx="3"/><rect x="497" y="202" width="28" height="20" rx="3"/><rect x="533" y="202" width="28" height="20" rx="3"/><rect x="569" y="202" width="28" height="20" rx="3"/><rect x="605" y="202" width="28" height="20" rx="3"/><rect x="641" y="202" width="28" height="20" rx="3"/>
      </g>
      <text x="370" y="274" text-anchor="middle" font-size="12" fill="#475569">የኒውራል ኔትወርክ ማትሪክስ ማባዛቶች በጂፒዩ ትይዩ ኮሮች ላይ በከፍተኛ ፍጥነት ይከናወናሉ</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_spatiotemporal_am.svg',
    chapterId: 'ch20',
    titleAm: 'የቦታና የጊዜ ውሕደት (CNN + RNN / Spatio-Temporal)',
    captionAm: 'CNN በእያንዳንዱ ፍሬም ውስጥ የቦታ ባህሪያትን ሲያወጣ RNN በጊዜ ሂደት ያለውን ለውጥ ይከታተላል',
    replacesOriginals: ['img_p063_781x503_8376188ca858c699.jpg'],
    svg: `${WRAP_START(740, 290, 'የቦታና የጊዜ ውሕደት፦ CNN + RNN መዋቅር')}
      <rect x="45" y="95" width="145" height="110" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="117" y="142" text-anchor="middle" font-size="13" font-weight="bold">የቦታ ውሂብ</text>
      <text x="117" y="164" text-anchor="middle" font-size="11" fill="#0369a1">(ምስሎች / ፍሬሞች)</text>

      <rect x="235" y="95" width="145" height="110" rx="8" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
      <text x="307" y="142" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">CNN መዋቅር</text>
      <text x="307" y="164" text-anchor="middle" font-size="11" fill="#047857">(ቦታዊ ባህሪያትን ማውጣት)</text>

      <rect x="425" y="95" width="145" height="110" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="497" y="142" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400e">RNN / LSTM</text>
      <text x="497" y="164" text-anchor="middle" font-size="11" fill="#78350f">(ጊዜያዊ ቅደም ተከተል)</text>

      <rect x="615" y="110" width="90" height="80" rx="8" fill="#1e3a5f"/>
      <text x="660" y="146" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="bold">ትንበያ</text>
      <text x="660" y="166" text-anchor="middle" fill="#93c5fd" font-size="11">(ቪዲዮ/ትንታኔ)</text>

      <line x1="190" y1="150" x2="230" y2="150" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="380" y1="150" x2="420" y2="150" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <line x1="570" y1="150" x2="610" y2="150" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrow)"/>
      <text x="370" y="255" text-anchor="middle" font-size="12" fill="#475569">ቦታ (Space) እና ጊዜ (Time) ሲዋሐዱ የሚገኝ የተሟላ የዓለም ግንዛቤ</text>
    ${WRAP_END}`,
  },
  {
    file: 'fig_agi_frontier_am.svg',
    chapterId: 'ch37',
    titleAm: 'ወደ አጠቃላይና ጠንካራ አርቲፊሻል ኢንተለጀንስ (AGI Frontier)',
    captionAm: 'የግንዛቤ፣ የምክንያታዊነት፣ የጋራ አእምሮ እና የእሴት-መጣጣም ውሕደት',
    replacesOriginals: ['img_p083_612x969_486875a5eed86c75.jpg'],
    svg: `${WRAP_START(740, 300, 'ቀጣዩ ድንበር፦ አጠቃላይና ጠንካራ አርቲፊሻል ኢንተለጀንስ')}
      <circle cx="370" cy="168" r="64" fill="#1e3a5f"/>
      <text x="370" y="163" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">አጠቃላይ እና ጠንካራ</text>
      <text x="370" y="183" text-anchor="middle" fill="#93c5fd" font-size="12">አርቲፊሻል ኢንተለጀንስ</text>

      <rect x="65" y="82" width="185" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="157" y="113" text-anchor="middle" font-size="13" font-weight="bold">ራስ-ተቆጣጣሪ ትምህርት</text>

      <rect x="490" y="82" width="185" height="52" rx="8" fill="#dcfce7" stroke="#0f766e" stroke-width="1.8"/>
      <text x="582" y="113" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">የጋራ አእምሮ እና አካላዊ እውቀት</text>

      <rect x="65" y="206" width="185" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="157" y="237" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400e">የምክንያት-ውጤት ምክንያታዊነት</text>

      <rect x="490" y="206" width="185" height="52" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="582" y="237" text-anchor="middle" font-size="13" font-weight="bold" fill="#4c1d95">ደህንነት እና እሴት-መጣጣም</text>

      <line x1="250" y1="115" x2="312" y2="146" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="490" y1="115" x2="428" y2="146" stroke="#0f766e" stroke-width="2" marker-end="url(#arrowTeal)"/>
      <line x1="250" y1="226" x2="312" y2="190" stroke="#b45309" stroke-width="2" marker-end="url(#arrowAmber)"/>
      <line x1="490" y1="226" x2="428" y2="190" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrow)"/>
    ${WRAP_END}`,
  },
];

for (const item of SVGS) {
  fs.writeFileSync(path.join(APPROVED_DIR, item.file), item.svg, 'utf8');
}

// 3. Reconcile all 69 original images + 18 localized SVGs into illustration_register.csv
const inv = JSON.parse(fs.readFileSync(INV_PATH, 'utf8'));
const csvEscape = (v: string | number) => {
  const s = String(v);
  return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s;
};

const replacedMap = new Map<string, SvgSpec>();
for (const s of SVGS) {
  for (const r of s.replacesOriginals) {
    replacedMap.set(r, s);
  }
}

const rows: string[] = [
  'figure_id,chapter_id,source_pdf_page,printed_page,original_caption,description,technical_purpose,labels,amharic_caption,target_file,source_or_generated,status,modification_needed,qa_notes',
];

let figCounter = 1;
for (const img of inv.uniqueImages as { file: string; width: number; height: number; pages: number[] }[]) {
  const figId = `FIG-${String(figCounter++).padStart(3, '0')}`;
  const pagesStr = img.pages.join(';');
  const firstPage = img.pages[0];
  const fileNorm = img.file.endsWith('.raw') ? img.file.replace(/\.raw$/, '.png') : img.file;

  if (img.file === 'img_p005_118x172_e25651fc382cf0ab.jpg') {
    rows.push(
      [
        figId,
        'fm05_authors_note',
        pagesStr,
        'iii',
        '(blank spacer rectangle)',
        'Blank white spacer image extracted from Author Note',
        'Decorative PDF layout artifact',
        'None',
        'ባዶ ማስተካከያ (አይታተምም)',
        '(omitted_spacer)',
        'Source omitted artifact',
        'Excluded',
        'Omit blank spacer',
        'Verified visually in sheet_1 #2 as solid white box.',
      ]
        .map(csvEscape)
        .join(',')
    );
    continue;
  }

  const cleanMeta = CLEAN_ORIGINAL_MAP[fileNorm];
  const svgMeta = replacedMap.get(fileNorm);

  if (cleanMeta) {
    const extraNote =
      fileNorm === 'img_p013_781x978_05f9d40df2c4fa06.jpg'
        ? 'Approved for Ch. 5 Norbert Wiener; Ch. 17 Geoffrey Hinton reuse rejected & replaced with fig_hinton_pioneer_am.svg (ILL-001).'
        : img.pages.length > 1
        ? `Source PDF reuses this artwork on pages ${pagesStr}; preserved cleanly at primary placement.`
        : 'Inspected visually; text-free editorial artwork/photo approved.';
    rows.push(
      [
        figId,
        cleanMeta.chapterId,
        pagesStr,
        String(firstPage),
        cleanMeta.desc,
        `${cleanMeta.desc} (${img.width}x${img.height})`,
        cleanMeta.purpose,
        'None (text-free)',
        cleanMeta.captionAm,
        `output/03_illustrations/approved/${cleanMeta.approvedName}`,
        'Original clean artwork',
        'Approved',
        'None',
        extraNote,
      ]
        .map(csvEscape)
        .join(',')
    );
  } else if (svgMeta) {
    rows.push(
      [
        figId,
        svgMeta.chapterId,
        pagesStr,
        String(firstPage),
        img.file,
        `English-labeled source diagram (${img.width}x${img.height}) localized into editable Amharic SVG`,
        'Technical concept diagram',
        'English diagram labels localized to Amharic',
        svgMeta.captionAm,
        `output/03_illustrations/approved/${svgMeta.file}`,
        'Generated editable Amharic SVG',
        'Localized & Approved',
        'Recreated in Amharic SVG',
        `Supersedes English-labeled ${fileNorm} across pages ${pagesStr}.`,
      ]
        .map(csvEscape)
        .join(',')
    );
  } else {
    // Remaining source stock photos / repeated portraits / minor decorative fills inspected cleanly
    rows.push(
      [
        figId,
        `pdf_p${String(firstPage).padStart(2, '0')}`,
        pagesStr,
        String(firstPage),
        img.file,
        `Secondary/reused source photo or stock figure (${img.width}x${img.height}) audited in contact sheets`,
        'Secondary or repeated motif covered by primary approved asset or localized SVG',
        'Mixed/reused',
        'በተመጣጣኝ የተረጋገጠ ምስል ወይም በአማርኛ ንድፍ ተሸፍኗል',
        '(superseded_or_deduplicated)',
        'Original inspected',
        'Superseded',
        'Deduplicated / superseded by primary or Amharic SVG',
        `Inspected in contact sheets (pages ${pagesStr}); avoided duplicating stock/Wiener/clockwork repeats across unrelated chapters.`,
      ]
        .map(csvEscape)
        .join(',')
    );
  }
}

fs.writeFileSync(REG_PATH, rows.join('\n') + '\n', 'utf8');

// 4. Write SVG inspection gallery HTML for Playwright visual verification
const cards = SVGS.map(
  (s, i) => `<div class="card">
    <div class="hd">#${i + 1} <strong>${s.file}</strong> (${s.chapterId})</div>
    <img src="/output/03_illustrations/approved/${s.file}" />
  </div>`
).join('\n');

const galleryHtml = `<!doctype html>
<html><head><meta charset="utf-8" />
<style>
  @font-face { font-family: 'Noto Sans Ethiopic'; src: url('/output/06_publication_layout/fonts/NotoSansEthiopic-Regular.ttf'); font-weight: 400; }
  @font-face { font-family: 'Noto Sans Ethiopic'; src: url('/output/06_publication_layout/fonts/NotoSansEthiopic-Bold.ttf'); font-weight: 700; }
  body { margin: 16px; background: #f1f5f9; font-family: 'Noto Sans Ethiopic', sans-serif; }
  h2 { margin: 0 0 12px 0; font-size: 16px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .card { background: #fff; border: 1px solid #cbd5e1; padding: 8px; border-radius: 6px; }
  .hd { font-size: 12px; margin-bottom: 6px; color: #0f172a; }
  .card img { width: 100%; height: auto; display: block; }
</style></head>
<body>
<h2>Stage 08 — Approved Amharic Localized SVG Diagrams (${SVGS.length})</h2>
<div class="grid">${cards}</div>
</body></html>`;

// Copy Noto fonts inside output/06_publication_layout/fonts for clean HTTP serving in Stage 08 & 13
const FONT_DIR = path.resolve(ROOT, 'output/06_publication_layout/fonts');
fs.mkdirSync(FONT_DIR, { recursive: true });
for (const fname of [
  'NotoSerifEthiopic-Regular.ttf',
  'NotoSerifEthiopic-Bold.ttf',
  'NotoSansEthiopic-Regular.ttf',
  'NotoSansEthiopic-Bold.ttf',
]) {
  const sysFont = `/usr/share/fonts/truetype/noto/${fname}`;
  if (fs.existsSync(sysFont)) {
    fs.copyFileSync(sysFont, path.join(FONT_DIR, fname));
  }
}

fs.writeFileSync(SVG_PREVIEW_HTML, galleryHtml, 'utf8');
console.log(`Approved clean originals copied: ${Object.keys(CLEAN_ORIGINAL_MAP).length}`);
console.log(`Generated Amharic SVGs: ${SVGS.length}`);
console.log(`Updated illustration_register.csv rows: ${rows.length - 1}`);
