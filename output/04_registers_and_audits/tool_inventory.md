# Stage 00 — Environment, Tool, and Backup Inventory

Verified on: 2026-11-26

## Source PDF Check
- Expected path: `./Neural_Symphony.pdf`
- Workspace search (`find . -maxdepth 4 -iname "*.pdf"`): **Not found** (no PDF files exist in workspace).
- Blocker logged: `B-001` in `.ai/state/BLOCKERS.md`.

## Runtime & CLI Tools Verified
- `node`: v22.23.5 (`/usr/local/bin/node`)
- `npm`: 10.9.9 (`/usr/local/bin/npm`)
- `bun`: installed (`/usr/local/bin/bun`)
- `python3`: installed (`/usr/bin/python3`)
- `convert` (ImageMagick): installed (`/usr/bin/convert`)
- `playwright-cli` + headless Chromium (`/ms-playwright`): installed for visual/PDF/HTML inspection if needed

## Missing System PDF/LaTeX/Office Binaries (Installable via npm/Node or container tools when source PDF arrives)
- Missing CLI binaries: `pip3`, `pdftotext`, `pdfinfo`, `pdfimages`, `mutool`, `qpdf`, `pandoc`, `soffice`/`libreoffice`, `xelatex`, `lualatex`, `pdflatex`, `weasyprint`
- Missing Python modules: `pypdf`, `PyPDF2`, `fitz`, `pdfplumber`, `python-docx`, `reportlab`, `PIL`, `weasyprint`
- Mitigation plan once `Neural_Symphony.pdf` is present: use Node.js/TypeScript tooling (`pdf-parse`, `pdfjs-dist`, `pdf-lib`, `docx`, plus Playwright Chromium print-to-PDF with installed Ethiopic fonts) in `.ai/scripts/`.

## Installed Amharic / Ethiopic Fonts Verified (`fc-list :lang=am`)
- `Noto Serif Ethiopic` (Regular, Bold) — `/usr/share/fonts/truetype/noto/NotoSerifEthiopic-Regular.ttf`, `NotoSerifEthiopic-Bold.ttf`
- `Noto Sans Ethiopic` (Regular, Bold) — `/usr/share/fonts/truetype/noto/NotoSansEthiopic-Regular.ttf`, `NotoSansEthiopic-Bold.ttf`
- `Unifont` / `Unifont-JP`

## Backup Policy
- Original `Neural_Symphony.pdf` must remain unmodified at project root once supplied.
- Generated deliverables will be backed up in `output/08_project_archive/` before replacement.
