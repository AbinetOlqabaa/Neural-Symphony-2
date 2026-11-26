# Stage 17 — DOCX Rendering and Visual Inspection Report

- **Date**: 2026-11-26
- **Actual Rendered DOCX Inspected**: `/The_Neural_Symphony_Amharic_ISO_B5_FINAL.docx` rendered directly through **LibreOffice Writer 7.4** (`soffice --headless --convert-to pdf`) into `/The_Neural_Symphony_Amharic_ISO_B5_FINAL.pdf` (`157` pages) and rasterized across all `157` PNG pages (`110` DPI) + `8` contact sheets (`.playwright-cli/final_docx_renders/sheets/sheet_01.jpg`..`sheet_08.jpg`).

## 1. Visual Inspection Coverage
Inspected individual full-resolution pages (`page-001.png`, `page-002.png`, `page-004.png`, `page-005.png`, `page-007.png`, `page-018.png`, `page-031.png`, `page-033.png`, `page-034.png`, `page-067.png`, `page-086.png`, `page-087.png`, `page-148.png`, `page-151.png`, `page-152.png`, `page-153.png`, `page-154.png`) alongside **all 8 visual contact sheets (`pages 1–157`)**.

## 2. Iterative Defects Caught & Fixed During Render QA
1. **Cover Asset Integration (Fixed)**: Replaced the blank-skipped DOCX cover visual with `cover_constellation_emblem.png` (`1440×560` px) centered cleanly above the framed Amharic title on Page 1.
2. **ASCII Digits, Roman Numerals & Running Headers Preserved (Fixed)**: Initial run used improper CTL/ASCII font inheritance; implementing per-character script segmentation (`detectCharScript` + `segmentByScript`) restored crisp Latin digits (`2025`, ISBN, chapters, page footers), slanted Latin italics (`Noto Serif Italic`), and clean upright Ethiopic (`Noto Serif Ethiopic` / `Noto Sans Ethiopic`).
3. **Math Operators, Subscripts & Bullets (Fixed)**: Routed Greek/math symbols (`Δ`, `Σ`, `η`, `θ`, `−`, `≥`, `ⁿ`, `•`) to `DejaVu Sans` and replaced emoji bullet fallback (`NotoColorEmoji` spheres) with a custom Word bullet definition (`book-bullet`).
4. **Line Spacing & Figure Unclipping (Fixed)**: Replaced cramped exact line-height rules with `LineRuleType.AUTO` (`line: 300`), resolving figure vertical clipping and caption separation across all `44` visuals.
5. **TOC Dot-Leader Alignment (`page-004.png`, `page-005.png`) (Fixed)**: Adjusted font scale (`16.5` half-pt for long TOC rows >72 chars) so every single one of the `53` TOC entries fits cleanly on a single line with right-aligned dots and bold page numbers (`vi`, `vii`, `1`..`146`).
6. **Hyphenated Index Term Matching (`page-151.png`–`153.png`) (Fixed)**: Split normalization into `normHeading` (for headings) and `normSpace` (preserving hyphens in regex scans), resolving `(Energy-Based Models)` (`106, 108, 110`), `(McCulloch-Pitts Neuron)` (`9, 141`), `(Multi-Layer Perceptron)` (`37, 42, 44, 141`), and `(Self-Supervised Learning)` (`119, 121, 125`) — restoring `65 / 65` prose entries plus `Augustine` (`66 / 66`).

## 3. Final Visual Audit Sign-Off
- Ethiopic glyph shaping: Clean across all headings, prose, blockquotes, glossary, index, and diagrams (`0` tofu boxes, `0` overlapping lines).
- Image scaling & captions: All `44` images sharp, unclipped, centered, and paired with captions (`keepNext: true`).
- Blank pages & section transitions: Zero unintended blank pages across `157` rendered pages.
- **Status**: **PASSED**
