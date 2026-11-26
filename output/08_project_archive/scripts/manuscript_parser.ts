import fs from 'node:fs';
import path from 'node:path';

export interface BookUnitMeta {
  unitId: string;
  order: number;
  kind: 'front_matter' | 'part_opener' | 'chapter' | 'back_matter' | 'appendix_variant';
  part: string;
  exactTitle: string;
  pdfPages: number[];
  printedPages: (number | string)[];
}

export interface BookStructure {
  totalPdfPages: number;
  totalUnits: number;
  totalSegments: number;
  totalWords: number;
  units: BookUnitMeta[];
}

export interface FigureAsset {
  id: string;
  kind: 'jpg' | 'svg';
  filename: string; // e.g. art_cover_backdrop.jpg or fig_mcculloch_pitts_am.svg
  approvedPath: string; // relative to root
  pngPath?: string; // rasterized PNG for DOCX embedding
  captionAm: string;
}

export interface ParsedSegment {
  segId: string;
  blocks: ParsedBlock[];
}

export type ParsedBlock =
  | { type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'blockquote'; text: string }
  | { type: 'list_item'; text: string }
  | { type: 'caption'; text: string }
  | { type: 'code'; text: string }
  | { type: 'editorial_note'; text: string }
  | { type: 'figure'; asset: FigureAsset; captionOverride?: string };

export interface ParsedUnit {
  meta: BookUnitMeta;
  titleAm: string;
  subtitleAm?: string;
  blocks: ParsedBlock[];
  skippedHeaderSegments: string[];
}

export const FIGURE_BY_SEG: Record<string, FigureAsset> = {
  fm01_cover_opener: {
    id: 'FIG-001',
    kind: 'jpg',
    filename: 'art_cover_backdrop.jpg',
    approvedPath: 'output/03_illustrations/approved/art_cover_backdrop.jpg',
    pngPath: 'output/03_illustrations/generated/svg_png/cover_constellation_emblem.png',
    captionAm: 'የመጽሐፉ ሽፋን የኒውራል ህብረ-ከዋክብት ንድፍ',
  },
  fm06_preface_s004: {
    id: 'FIG-003',
    kind: 'jpg',
    filename: 'art_neural_constellation.jpg',
    approvedPath: 'output/03_illustrations/approved/art_neural_constellation.jpg',
    captionAm: 'የተያያዙ ኒውሮኖች ህብረ-ከዋክብት ምስላዊ ጥበብ',
  },
  part01_s004: {
    id: 'FIG-004',
    kind: 'jpg',
    filename: 'art_school_of_athens.jpg',
    approvedPath: 'output/03_illustrations/approved/art_school_of_athens.jpg',
    captionAm: 'የጥንት ግሪክ ፈላስፎች — የአመክንዮና የብልህነት ዘሮች',
  },
  ch01_s004: {
    id: 'FIG-005',
    kind: 'jpg',
    filename: 'art_ancient_scrolls_hall.jpg',
    approvedPath: 'output/03_illustrations/approved/art_ancient_scrolls_hall.jpg',
    captionAm: 'የጥንት ጥበብና የመረጃ አደረጃጀት ምሳሌያዊ አዳራሽ',
  },
  ch02_s004: {
    id: 'FIG-006',
    kind: 'jpg',
    filename: 'art_clockwork_mechanism.jpg',
    approvedPath: 'output/03_illustrations/approved/art_clockwork_mechanism.jpg',
    captionAm: 'እንደ ሰዓት የሚሠራ አእምሮ — የሜካኒካል ስሌት ምሳሌ',
  },
  ch02_s010: {
    id: 'FIG-007',
    kind: 'jpg',
    filename: 'art_brass_astrolabe_clock.jpg',
    approvedPath: 'output/03_illustrations/approved/art_brass_astrolabe_clock.jpg',
    captionAm: 'ታሪካዊ የሰዓት ማርሽና ትክክለኛ የስሌት ዘመን',
  },
  ch02_s012: {
    id: 'FIG-008',
    kind: 'jpg',
    filename: 'photo_mathematician_chalkboard.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_mathematician_chalkboard.jpg',
    captionAm: 'የሎጂክና የሒሳብ መሠረቶች ተመራማሪ በጥቁር ሰሌዳ ፊት',
  },
  ch03_s012: {
    id: 'FIG-009',
    kind: 'svg',
    filename: 'fig_mcculloch_pitts_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_mcculloch_pitts_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_mcculloch_pitts_am.png',
    captionAm: 'የማኩሎክ-ፒትስ ኒውሮን መዋቅር፦ ግብዓቶች (xᵢ)፣ ሚዛኖች (wᵢ)፣ ድምር (Σ)፣ ገደብ (θ) እና ውጤት (y)',
  },
  ch04_s004: {
    id: 'FIG-011',
    kind: 'jpg',
    filename: 'photo_donald_hebb.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_donald_hebb.jpg',
    captionAm: 'ዶናልድ ኦ. ሄብ (Donald O. Hebb) — የሄቢያን ለርኒንግ መሥራች',
  },
  ch04_s012: {
    id: 'FIG-012',
    kind: 'svg',
    filename: 'fig_hebbian_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_hebbian_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_hebbian_am.png',
    captionAm: '«አብረው የሚተኩሱ ኒውሮኖች አብረው ይተሳሰራሉ» — የሳይናፕቲክ ሚዛን መጠናከር (Δwᵢⱼ = η · xᵢ · xⱼ)',
  },
  ch05_s004: {
    id: 'FIG-013',
    kind: 'jpg',
    filename: 'photo_cybernetics_chalkboard.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_cybernetics_chalkboard.jpg',
    captionAm: 'የሳይበርኔቲክስ ዘመን ተመራማሪዎች በውይይት ላይ',
  },
  ch05_s012: {
    id: 'FIG-014',
    kind: 'svg',
    filename: 'fig_feedback_loop_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_feedback_loop_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_feedback_loop_am.png',
    captionAm: 'የዊነር የግብረመልስ ዑደት፦ ግብዓት፣ ሂደት፣ ውጤት እና ራስ-አስተካካይ መቆጣጠሪያ መስመር',
  },
  ch05_s019: {
    id: 'FIG-015',
    kind: 'jpg',
    filename: 'photo_norbert_wiener.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_norbert_wiener.jpg',
    captionAm: 'ኖርበርት ዊነር (Norbert Wiener) — የሳይበርኔቲክስ መሥራች',
  },
  part03_s004: {
    id: 'FIG-016',
    kind: 'jpg',
    filename: 'photo_rosenblatt_wiring.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_rosenblatt_wiring.jpg',
    captionAm: 'ፍራንክ ሮዘንብላት የማርክ 1 ፐርሴፕትሮን ሽቦዎችን ሲያገናኝ',
  },
  ch06_s004: {
    id: 'FIG-017',
    kind: 'jpg',
    filename: 'photo_rosenblatt_perceptron.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_rosenblatt_perceptron.jpg',
    captionAm: 'ፍራንክ ሮዘንብላት እና የመጀመሪያው አካላዊ ፐርሴፕትሮን ማሽን',
  },
  ch06_s014: {
    id: 'FIG-018',
    kind: 'svg',
    filename: 'fig_perceptron_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_perceptron_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_perceptron_am.png',
    captionAm: 'የፐርሴፕትሮን ክብደት ማስተካከያ ዑደት፦ ግብዓቶች፣ ሚዛኖች፣ ድምር፣ የደረጃ ተግባር እና የስህተት ግብረመልስ',
  },
  ch06_s023: {
    id: 'FIG-019',
    kind: 'jpg',
    filename: 'art_biological_neuron_synapse.jpg',
    approvedPath: 'output/03_illustrations/approved/art_biological_neuron_synapse.jpg',
    captionAm: 'ሕይወታዊ ኒውሮን እና የሲናፕቲክ ግንኙነቶች ምስል',
  },
  ch07_s004: {
    id: 'FIG-022',
    kind: 'jpg',
    filename: 'photo_adaline_hardware.jpg',
    approvedPath: 'output/03_illustrations/approved/photo_adaline_hardware.jpg',
    captionAm: 'የ1960ዎቹ የአዳላይን (Adaline) አናሎግ ኒውራል ኔትወርክ መሣሪያ',
  },
  ch07_s011: {
    id: 'FIG-020',
    kind: 'svg',
    filename: 'fig_adaline_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_adaline_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_adaline_am.png',
    captionAm: 'አዳላይን (Widrow–Hoff, 1960)፦ ስህተቱ የሚለካው ከሁለትዮሽ መለያ በፊት ቀጥታ ከመስመራዊ ድምሩ (Σ) ነው',
  },
  part04_s004: {
    id: 'FIG-023',
    kind: 'svg',
    filename: 'fig_ai_winter_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_ai_winter_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_ai_winter_am.png',
    captionAm: 'የXOR ገደብ (1969)፣ የላይትሂል ሪፖርት (1973) እና የገንዘብ ድጋፍ መቀዛቀዝ ዘመን',
  },
  ch08_s007: {
    id: 'FIG-024',
    kind: 'jpg',
    filename: 'art_frozen_corridor.jpg',
    approvedPath: 'output/03_illustrations/approved/art_frozen_corridor.jpg',
    captionAm: 'የመጀመሪያው የአርቲፊሻል ኢንተለጀንስ ክረምት — የምርምር መቀዛቀዝ',
  },
  ch09_s020: {
    id: 'FIG-027',
    kind: 'svg',
    filename: 'fig_backprop_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_backprop_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_backprop_am.png',
    captionAm: 'ወደፊት ፍሰት (ትንበያ) እና ወደኋላ ፍሰት (የስህተት ግሬዲየንት በቼይን ሩል ሚዛኖችን ሲያስተካክል)',
  },
  ch10_s007: {
    id: 'FIG-029',
    kind: 'svg',
    filename: 'fig_mlp_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_mlp_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_mlp_am.png',
    captionAm: 'ከአንድ-ንብርብር ውስንነት በተቃራኒ ድብቅ ንብርብሮች ኢ-መስመራዊ የውሳኔ ወሰኖችን ይፈጥራሉ',
  },
  part06_s004: {
    id: 'FIG-032',
    kind: 'jpg',
    filename: 'art_rising_spark_depths.jpg',
    approvedPath: 'output/03_illustrations/approved/art_rising_spark_depths.jpg',
    captionAm: 'የጥልቅ መዋቅሮች መነሣት — የብልጭታ ምልክት',
  },
  ch11_s008: {
    id: 'FIG-033',
    kind: 'jpg',
    filename: 'art_glowing_neural_brain.jpg',
    approvedPath: 'output/03_illustrations/approved/art_glowing_neural_brain.jpg',
    captionAm: 'ባለብዙ-ንብርብር ኒውራል ኔትወርክ እና የአንጎል ምሳሌያዊ ውክልና',
  },
  ch13_s007: {
    id: 'FIG-034',
    kind: 'svg',
    filename: 'fig_relu_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_relu_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_relu_am.png',
    captionAm: 'ሬሉ (ReLU) አሉታዊ እሴቶችን ወደ 0 ሲቆርጥ ለአዎንታዊ እሴቶች መስመራዊ ግሬዲየንት (1) ይጠብቃል',
  },
  ch14_s007: {
    id: 'FIG-059',
    kind: 'svg',
    filename: 'fig_dropout_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_dropout_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_dropout_am.png',
    captionAm: 'በስልጠና ወቅት ኒውሮኖችን በዘፈቀደ በማቦዘን ጥገኝነትን መስበር እና ጠንካራ ውክልና መገንባት',
  },
  ch15_s007: {
    id: 'FIG-039',
    kind: 'svg',
    filename: 'fig_gpu_parallel_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_gpu_parallel_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_gpu_parallel_am.png',
    captionAm: 'ሲፒዩ ለተከታታይ ሥራ ጥቂት ኃይለኛ ኮሮች ሲኖሩት ጂፒዩ በሺዎች የሚቆጠሩ ትይዩ የማትሪክስ ኮሮች አሉት',
  },
  ch16_s028: {
    id: 'FIG-036',
    kind: 'svg',
    filename: 'fig_imagenet_curve_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_imagenet_curve_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_imagenet_curve_am.png',
    captionAm: 'ከ2012 አሌክስኔት እምርታ በኋላ የስህተት መጠኑ ከ28% ወደ 2.3% በመውረድ የሰውን ደረጃ የበለጠበት ጉዞ',
  },
  ch17_s027: {
    id: 'FIG-044',
    kind: 'svg',
    filename: 'fig_hinton_pioneer_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_hinton_pioneer_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_hinton_pioneer_am.png',
    captionAm: 'ጄፍሪ ሂንተን፣ ያን ለኩን እና ዮሹዋ ቤንጂዮ — የዘመናዊ ዲፕ ለርኒንግ የመዋቅር ምሰሶዎች',
  },
  part07_s004: {
    id: 'FIG-048',
    kind: 'jpg',
    filename: 'art_cosmic_synapse_bloom.jpg',
    approvedPath: 'output/03_illustrations/approved/art_cosmic_synapse_bloom.jpg',
    captionAm: 'የኮንቮሉሽንና የሪከረንት ኔትወርኮች የኃይል ብልጭታ',
  },
  ch18_s007: {
    id: 'FIG-037',
    kind: 'svg',
    filename: 'fig_cnn_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_cnn_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_cnn_am.png',
    captionAm: 'የCNN ተዋረዳዊ ሂደት፦ ግብዓት ምስል → ኮንቮሉሽን ንብርብር → ፑሊንግ → ሙሉ በሙሉ የተያያዘ ምደባ',
  },
  ch19_s007: {
    id: 'FIG-049',
    kind: 'svg',
    filename: 'fig_rnn_lstm_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_rnn_lstm_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_rnn_lstm_am.png',
    captionAm: 'RNN በጊዜ ሂደት የተዘረጋ ቅደም ተከተል እና የLSTM የመርሳት/ግብዓት/ውጤት በሮች',
  },
  ch20_s007: {
    id: 'FIG-053',
    kind: 'svg',
    filename: 'fig_spatiotemporal_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_spatiotemporal_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_spatiotemporal_am.png',
    captionAm: 'CNN በእያንዳንዱ ፍሬም ውስጥ የቦታ ባህሪያትን ሲያወጣ RNN በጊዜ ሂደት ያለውን ለውጥ ይከታተላል',
  },
  ch21_s007: {
    id: 'FIG-052',
    kind: 'jpg',
    filename: 'art_synaptic_spheres_tapestry.jpg',
    approvedPath: 'output/03_illustrations/approved/art_synaptic_spheres_tapestry.jpg',
    captionAm: 'የውሂብና የኃይል መልክዓ ምድር ጥበባዊ ውክልና',
  },
  ch22_s007: {
    id: 'FIG-054',
    kind: 'svg',
    filename: 'fig_gradient_descent_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_gradient_descent_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_gradient_descent_am.png',
    captionAm: 'በስህተት መልክዓ ምድር ላይ ከግምታዊ መነሻ ወደ ዝቅተኛው የስህተት ነጥብ የሚደረግ የደረጃ በደረጃ ጉዞ',
  },
  ch22_s017: {
    id: 'FIG-055',
    kind: 'svg',
    filename: 'fig_learning_rate_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_learning_rate_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_learning_rate_am.png',
    captionAm: 'ከልክ ያለፈ ትልቅ ፍጥነት (መንገዳገድ) እና በቂ አነስተኛ ፍጥነት (ወደ ዝቅተኛው ነጥብ መረጋጋት)',
  },
  ch23_s018: {
    id: 'FIG-056',
    kind: 'svg',
    filename: 'fig_weight_init_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_weight_init_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_weight_init_am.png',
    captionAm: 'የሚዛን ጅምር እሴት አሰጣጥ (Xavier/Glorot እና He Initialization) እና ሌየር/ባች ኖርማላይዜሽን',
  },
  ch24_s007: {
    id: 'FIG-058',
    kind: 'svg',
    filename: 'fig_overfitting_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_overfitting_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_overfitting_am.png',
    captionAm: 'ሬጉላራይዜሽን ሞዴሉ ድምፅን ከመሸምደድ ይልቅ ዋናውን ንድፍ እንዲይዝ ሚዛን ይሰጣል',
  },
  ch25_s007: {
    id: 'FIG-060',
    kind: 'svg',
    filename: 'fig_non_convexity_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_non_convexity_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_non_convexity_am.png',
    captionAm: 'አካባቢያዊ ዝቅተኛ (Local Minimum)፣ ዓለም አቀፋዊ ዝቅተኛ (Global Minimum) እና የኮርቻ ነጥብ (Saddle Point)',
  },
  ch26_s007: {
    id: 'FIG-062',
    kind: 'svg',
    filename: 'fig_hyperparams_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_hyperparams_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_hyperparams_am.png',
    captionAm: 'የግሪድ ፍለጋ (Grid Search)፣ የዘፈቀደ ፍለጋ (Random Search) እና የቤይዥያን ማመቻቸት (Bayesian Optimization)',
  },
  ch27_s007: {
    id: 'FIG-064',
    kind: 'svg',
    filename: 'fig_ebm_landscape_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_ebm_landscape_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_ebm_landscape_am.png',
    captionAm: 'E(x, y) ለትክክለኛ/ተፈለጉ ቅንጅቶች ዝቅተኛ ኃይል እና ለማይመጥኑ ቅንጅቶች ከፍተኛ ኃይል ይሰጣል',
  },
  ch32_s007: {
    id: 'FIG-066',
    kind: 'svg',
    filename: 'fig_ssl_attention_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_ssl_attention_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_ssl_attention_am.png',
    captionAm: 'መለያ ከሌለው ውሂብ ቅድመ-ተግባራትን መፍጠር እና በራስ-ትኩረት (Self-Attention) የውስጣዊ ውይይት ግንኙነቶች',
  },
  ch37_s007: {
    id: 'FIG-069',
    kind: 'svg',
    filename: 'fig_agi_frontier_am.svg',
    approvedPath: 'output/03_illustrations/approved/fig_agi_frontier_am.svg',
    pngPath: 'output/03_illustrations/generated/svg_png/fig_agi_frontier_am.png',
    captionAm: 'የግንዛቤ፣ የምክንያታዊነት፣ የጋራ አእምሮ እና የእሴት-መጣጣም ውሕደት',
  },
};

export const EDITORIAL_NOTES_AFTER_SEG: Record<string, string> = {
  ch06_s019:
    'የሳይንስ አርታዒ ማስታወሻ (SCI-001)፦ ደራሲው የሮዘንብላትን የፐርሴፕትሮን መማሪያ ሕግ «ዴልታ ሕግ (delta rule)» በማለት የገለጹትን ቃል በታማኝነት አስቀምጠናል፤ በቴክኒክ ትርጉም ግን የዴልታ ሕግ (Widrow–Hoff LMS) በመስመራዊ ውጤት ላይ ሲሠራ የፐርሴፕትሮን ሕግ በሁለትዮሽ የገደብ ውጤት ላይ የተመሠረተ ነው።',
  ch14_s010:
    'የሳይንስ አርታዒ ማስታወሻ (SCI-002)፦ የደራሲው አገላለጽ በታማኝነት ቢቀመጥም፣ በቴክኒክ ደረጃ በመፈተኛ ጊዜ ሚዛኖች የሚመጠኑት በማቆያ ዕድሉ (retention probability, 1 − p) ወይም በስልጠና ጊዜ በ inverted dropout (1 / (1 − p)) አማካኝነት ነው።',
};

function classifyLineBlock(chunk: string, preserveBreaks = false): ParsedBlock[] {
  const s = chunk.trim();
  if (!s) return [];
  if (s.startsWith('# ')) return [{ type: 'h1', text: s.slice(2).trim() }];
  if (s.startsWith('## ')) return [{ type: 'h2', text: s.slice(3).trim() }];
  if (s.startsWith('### ')) return [{ type: 'h3', text: s.slice(4).trim() }];
  if (s.startsWith('#### ')) return [{ type: 'h4', text: s.slice(5).trim() }];
  if (s.startsWith('##### ')) return [{ type: 'h5', text: s.slice(6).trim() }];
  if (s.startsWith('> ')) {
    const rawLines = s
      .split('\n')
      .map((l) => l.replace(/^>\s?/, '').trim())
      .filter(Boolean);
    // If every line inside the blockquote is a pure backticked mathematical formula, emit dedicated code/formula boxes
    if (rawLines.length > 0 && rawLines.every((l) => /^`[^`]+`$/.test(l))) {
      return rawLines.map((l) => ({ type: 'code', text: l.slice(1, -1).trim() }));
    }
    return [{ type: 'blockquote', text: rawLines.join(' ') }];
  }
  if (s.startsWith('- ')) {
    return [{ type: 'list_item', text: s.slice(2).trim() }];
  }
  if (/^`[^`]+`$/.test(s)) {
    return [{ type: 'code', text: s.slice(1, -1).trim() }];
  }
  if (
    s.startsWith('`y = 1`') ||
    s.startsWith('`Δw') ||
    (s.includes('Σ(') && s.length < 100)
  ) {
    return [{ type: 'code', text: s.replace(/`/g, '') }];
  }
  if (/^\*[^*].*\*$/.test(s)) {
    return [{ type: 'caption', text: s.slice(1, -1).trim() }];
  }
  return [
    {
      type: 'paragraph',
      text: preserveBreaks ? s : s.replace(/\n+/g, ' ').trim(),
    },
  ];
}

export function loadBookStructure(root = process.cwd()): BookStructure {
  const p = path.resolve(
    root,
    'output/04_registers_and_audits/source_extraction/book_structure.json'
  );
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

export function parseReviewedManuscript(
  root = process.cwd(),
  reviewedDir = 'output/02_reviewed_chapters'
): ParsedUnit[] {
  const book = loadBookStructure(root);
  const units: ParsedUnit[] = [];

  for (const meta of book.units) {
    const filePath = path.resolve(root, reviewedDir, `${meta.unitId}.md`);
    const raw = fs.readFileSync(filePath, 'utf8');
    const afterHeading = raw.split(/\n## Translation\s*\n/)[1] ?? raw;
    const bodyRaw = afterHeading.split(/\n## Notes for QA\b/)[0].trim();

    const parts = bodyRaw.split(/<!--\s*seg:([a-z0-9_]+)\s*-->/g);
    const segEntries: { segId: string; rawText: string }[] = [];
    for (let i = 1; i < parts.length; i += 2) {
      segEntries.push({
        segId: parts[i].trim(),
        rawText: (parts[i + 1] ?? '').trim(),
      });
    }

    const blocks: ParsedBlock[] = [];
    const skippedHeaderSegments: string[] = [];

    if (meta.unitId === 'fm01_cover' && FIGURE_BY_SEG.fm01_cover_opener) {
      blocks.push({ type: 'figure', asset: FIGURE_BY_SEG.fm01_cover_opener });
    }

    let seenPrimaryChapterHeading = false;
    let skipNextSubheading = false;

    for (let idx = 0; idx < segEntries.length; idx++) {
      const { segId, rawText } = segEntries[idx];

      // Deduplicate page-2 repeated running headers in Ch. 21..37
      if (meta.kind === 'chapter') {
        const trimmed = rawText.trim();
        if (idx <= 1 && /^##\s+ምዕራፍ\s+\d+\s*$/.test(trimmed)) {
          seenPrimaryChapterHeading = true;
        } else if (seenPrimaryChapterHeading && /^##\s+ምዕራፍ\s+\d+\s*$/.test(trimmed)) {
          skippedHeaderSegments.push(segId);
          skipNextSubheading = true;
          continue;
        } else if (skipNextSubheading && /^###\s+/.test(trimmed)) {
          skippedHeaderSegments.push(segId);
          skipNextSubheading = false;
          continue;
        } else {
          skipNextSubheading = false;
        }
      }

      // Insert localized SVG / Artwork right before its caption segment
      const fig = FIGURE_BY_SEG[segId];
      if (fig) {
        blocks.push({ type: 'figure', asset: fig });
      }

      // Split rawText by blank lines or list items so every paragraph/quote/caption is clean
      const subChunks = rawText
        .split(/\n{2,}/)
        .map((c) => c.trim())
        .filter(Boolean);

      for (const sc of subChunks) {
        // Handle multi-line lists (like fm04_toc bullet groups)
        const lines = sc.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length > 1 && lines.every((l) => l.startsWith('- '))) {
          for (const line of lines) {
            blocks.push(...classifyLineBlock(line, meta.unitId === 'fm02_copyright'));
          }
        } else {
          blocks.push(...classifyLineBlock(sc, meta.unitId === 'fm02_copyright'));
        }
      }

      if (EDITORIAL_NOTES_AFTER_SEG[segId]) {
        blocks.push({
          type: 'editorial_note',
          text: EDITORIAL_NOTES_AFTER_SEG[segId],
        });
      }
    }

    // Stage 14 continuity fix: merge mid-sentence breaks across adjacent paragraph segments
    const shouldMergeParagraphs = !['fm01_cover', 'fm02_copyright', 'fm04_toc', 'bm01_glossary', 'bm02_index'].includes(
      meta.unitId
    );
    const mergedBlocks: ParsedBlock[] = [];
    for (const blk of blocks) {
      const prev = mergedBlocks[mergedBlocks.length - 1];
      if (
        shouldMergeParagraphs &&
        prev &&
        prev.type === 'paragraph' &&
        blk.type === 'paragraph' &&
        prev.text.length > 0 &&
        !/[።!?»\.\:፦]$/.test(prev.text)
      ) {
        prev.text = `${prev.text} ${blk.text}`;
      } else {
        mergedBlocks.push(blk);
      }
    }

    const h2 = mergedBlocks.find((b) => b.type === 'h2' || b.type === 'h1');
    const h3 = mergedBlocks.find((b) => b.type === 'h3');
    units.push({
      meta,
      titleAm: (h2 && 'text' in h2 ? h2.text : meta.exactTitle),
      subtitleAm: h3 && 'text' in h3 ? h3.text : undefined,
      blocks: mergedBlocks,
      skippedHeaderSegments,
    });
  }

  return units;
}

export function stripMarkdownInline(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`(.+?)`/g, '$1');
}

export interface InlineRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
}

export function tokenizeInline(text: string): InlineRun[] {
  const runs: InlineRun[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) {
      runs.push({ text: text.slice(last, m.index) });
    }
    const tok = m[0];
    if (tok.startsWith('**')) {
      runs.push({ text: tok.slice(2, -2), bold: true });
    } else if (tok.startsWith('*')) {
      runs.push({ text: tok.slice(1, -1), italic: true });
    } else if (tok.startsWith('`')) {
      runs.push({ text: tok.slice(1, -1), code: true });
    }
    last = m.index + tok.length;
  }
  if (last < text.length) {
    runs.push({ text: text.slice(last) });
  }
  return runs.length ? runs : [{ text }];
}
