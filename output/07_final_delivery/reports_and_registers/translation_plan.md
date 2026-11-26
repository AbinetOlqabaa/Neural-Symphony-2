# Stage 02 — Translation & Production Plan

- Source: `Neural_Symphony.pdf` (101 PDF pages, 57 units, 1,171 segments, 33,911 words; SHA-256 `8beea3a8a9ff70095e636011991414088c6461ff281a6f14cb7d9940a1942c71`)
- Target language: Contemporary literary & scientifically rigorous Ethiopian Amharic.
- Numbering & formatting convention: Preserve Arabic numerals (`1`, `2`, `1943`, `0.5`, `15.3%`) consistently across technical prose, formulas, years, and metrics per `amharic_style_guide.md`; preserve standard mathematical symbols (`y = 1`, `Σ`, `θ`, `Δw_ij = η · x_i · x_j`, `f(x) = max(0, x)`, `h_t`, `E(x, y)`). Include English in parentheses at first occurrence for complex technical terms not in the immediate narrative context, then use the locked Amharic term consistently.

## Execution Sequence & Batching
1. **Batch 01 — Front Matter & Part I**: `fm01_cover`..`fm06_preface`, `part01`, `ch01`, `ch02` (PDF pp. 1–9)
2. **Batch 02 — Parts II–III**: `part02`, `ch03`, `ch04`, `ch05`, `part03`, `ch06`, `ch07` (PDF pp. 10–16)
3. **Batch 03 — Parts IV–V**: `part04`, `ch08`, `part05`, `ch09`, `ch10` (PDF pp. 17–27)
4. **Batch 04 — Part VI (Ch. 11–14)**: `part06`, `ch11`, `ch12`, `ch13`, `ch14` (PDF pp. 28–39)
5. **Batch 05 — Part VI (Ch. 15–17)**: `ch15`, `ch16`, `ch17` (PDF pp. 40–48)
6. **Batch 06 — Part VII (Ch. 18–21)**: `part07`, `ch18`, `ch19`, `ch20`, `ch21` (PDF pp. 49–51, 56–63)
7. **Batch 07 — Part VIII (Ch. 22–26)**: `part08`, `ch22`, `ch23`, `ch24`, `ch25`, `ch26` (PDF pp. 64–74)
8. **Batch 08 — Part IX (Ch. 27–30)**: `part09`, `ch27`, `ch28`, `ch29`, `ch30` (PDF pp. 75–83)
9. **Batch 09 — Part X (Ch. 31–34)**: `part10`, `ch31`, `ch32`, `ch33`, `ch34` (PDF pp. 84–92)
10. **Batch 10 — Part XI (Ch. 35–37)**: `part11`, `ch35`, `ch36`, `ch37` (PDF pp. 93–99)
11. **Batch 11 — Back Matter & Variant Pages**: `bm01_glossary` (p. 100), `bm02_index` (p. 101), `var_p52_55_misbound` (pp. 52–55)

## Quality & Production Gates After Translation
- **Stage 04**: Automated + manual segment-by-segment completeness, number/name/formula parity, and chapter QA reports (`output/04_registers_and_audits/qa_reports/`).
- **Stage 05**: Scientific accuracy verification report (`output/04_registers_and_audits/scientific_verification_report.md`) covering math equations, historical attributions (McCulloch-Pitts, Hebb, Wiener, Rosenblatt, Widrow-Hoff, Rumelhart-Hinton-Williams, Cybenko, Hochreiter-Schmidhuber, Cho, LeCun, Bengio, Krizhevsky, He, Huang, Ioffe-Szegedy, Shi, Vaswani, etc.).
- **Stage 06**: Literary editorial review & issue resolution across `output/02_reviewed_chapters/`.
- **Stage 07–08**: Complete illustration audit (`illustration_register.csv`) + Amharic SVG diagram localization in `output/03_illustrations/approved/` for diagrams containing English labels.
- **Stage 09–11**: Full terminology audit across all 57 units, cross-chapter continuity review, and full-book source-to-target verification report.
- **Stage 12–15**: Master Amharic DOCX compilation (`docx`), ISO B5 print-ready PDF typesetting (Chromium + `Noto Serif Ethiopic` / `Noto Sans Ethiopic`), visual page inspection (`playwright-cli`), final publication QA report, and complete archive in `output/07_final_delivery/` & `output/08_project_archive/`.
