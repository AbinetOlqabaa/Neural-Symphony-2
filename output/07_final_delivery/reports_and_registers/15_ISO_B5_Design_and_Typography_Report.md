# Stage 15 — ISO B5 Book Design and Typographic System Report

- **Date**: 2026-11-26
- **Design Implementation**: `.ai/scripts/compile_manuscript.ts` (native OOXML build via `docx`)

## 1. ISO B5 Page Geometry & Section Architecture
- **Trim Page Size**: **ISO B5 — `176 mm × 250 mm`** (`9,979 × 14,173` twips; verified in rendered PDF as `498.898 × 708.661 pts` = `176.00 × 250.00 mm`).
- **Margins & Binding Mirroring**:
  - Section 1 (Cover): `18 mm` top / bottom / left / right, vertically centered, headerless, footerless.
  - Sections 2–4 (Book Interior): Top `20 mm`, Bottom `20 mm`, Inner `20 mm`, Outer `17 mm` (`printable width = 139 mm`), with `<w:mirrorMargins/>` injected directly into `word/settings.xml` and odd/even headers enabled (`<w:evenAndOddHeaders/>`) for true recto/verso binding layout.
- **4-Section Book Architecture (`SectionType.NEXT_PAGE`)**:
  1. **Section 1 (Cover, p. 1)**: Unnumbered cover page with centered Neural Constellation medallion (`cover_constellation_emblem.png`), deep slate Amharic title, dual-rule border, subtitle, translator credit, and Addis Ababa imprint.
  2. **Section 2 (Front Prelims, pp. 2–3)**: Unnumbered, headerless/footerless Copyright (`fm02_copyright`, aligned cleanly above lower fold) and vertically offset centered italic Dedication (`fm03_dedication`).
  3. **Section 3 (Lower-Roman Front Matter, pp. iv–viii)**: Table of Contents (`iv`–`v`), Author's Note (`vi`), and Preface (`vii`–`viii`), formatted with `NumberFormat.LOWER_ROMAN` starting at `iv` and recto/verso running headers.
  4. **Section 4 (Arabic Main Body & Back Matter, pp. 1–149)**: Parts I–XI (`part01`–`part11`), Chapters 1–37 (`ch01`–`ch37`), Glossary (`bm01_glossary`), Index (`bm02_index`), and Source Variant Appendix (`var_p52_55_misbound`), formatted with `NumberFormat.DECIMAL` starting cleanly at `1`.

## 2. Script-Segmented Ethiopic & Scientific Typography
Every paragraph run is split deterministically by Unicode script block (`detectCharScript` + `segmentByScript`) inside `.ai/scripts/compile_manuscript.ts` so LibreOffice and Microsoft Word render crisp Ethiopic glyphs alongside Latin terms, math operators, and subscripts without emoji or tofu substitution:
- **Body Prose (Ethiopic)**: `Noto Serif Ethiopic` Regular/Bold at `10.5 pt` (`21` half-pt), `LineRuleType.AUTO` (`line: 300`, `1.25×` comfortable leading), justified (`AlignmentType.BOTH`), widow/orphan protection enabled.
- **Latin & Punctuation in Body**: Paired with `Noto Serif` (`Regular` / `Italic` / `Bold`), preserving true slanted Latin italics while keeping Ethiopic upright (since `Noto Ethiopic` ships Regular/Bold without italic TTFs).
- **Titles, Chapter Openers, Captions, Headers**: `Noto Sans Ethiopic` paired with `Noto Sans` in deep slate navy (`#0F172A`, `#1E3A5F`) and teal (`#0F766E`):
  - Book Title: `27 pt` Bold
  - Part Titles: `23 pt` Bold centered (under `14 pt` teal kicker)
  - Chapter Titles: `20 pt` Bold (under `12 pt` teal chapter number kicker + bottom rule)
  - Section Subheadings: `13 pt` Bold teal
  - Figure Captions: `9 pt` centered slate italic paired via `keepNext: true` on figure paragraphs
  - Quotations: `10 pt` indented blockquotes with `#0F766E` left accent rule and `#F1F5F9` shading (`keepLines: true`)
  - Scientific Editor Notes (`SCI-001`, `SCI-002`): `8.75 pt` sans callouts with amber `#B45309` left accent border and `#FFFBEB` tint (`keepLines: true`)
- **Mathematical Operators, Subscripts & Bullets**: Explicitly routed via `symbol` script rule to `DejaVu Sans` (`Δ`, `Σ`, `η`, `θ`, `−`, `≥`, `•`, superscript `ⁿ`), eliminating missing-glyph tofu boxes and eliminating `NotoColorEmoji` bullet spheres via custom Word numbering (`book-bullet`).
- **Equations & Code Boxes**: `DejaVu Sans Mono` + `Noto Sans Ethiopic` inside centered framed boxes (`#F8FAFC`).

## 3. Verdict
**PASSED** — Complete ISO B5 typographic and structural book specification implemented and verified.
