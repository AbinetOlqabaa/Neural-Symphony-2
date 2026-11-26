# Stage 03 — Translation Corpus and Version Reconciliation Report

- **Audit Date**: 2026-11-26
- **Register**: `output/04_registers_and_audits/Translation_Version_Register.csv`

## 1. Corpus Versions Compared
1. **Initial Drafts**: `output/01_translation_drafts/chapters/*.md` (`57` files)
2. **Reviewed Chapters**: `output/02_reviewed_chapters/*.md` (`57` files)
3. **Archived Reviewed Copy**: `output/08_project_archive/reviewed_chapters/*.md` (`57` files)
4. **Compiled Manuscript**: `output/05_compiled_manuscript/The_Neural_Symphony_Amharic.md` (`409,240` bytes)
5. **Baseline DOCX & Delivery Copy**: `output/05_compiled_manuscript/The_Neural_Symphony_Amharic.docx` & `output/07_final_delivery/The_Neural_Symphony_Amharic.docx` (`1,728,102` bytes, SHA-256 `bba19792...`)

## 2. Reconciliation Findings
- **File Completeness (`57 / 57` Units)**: Every front-matter division (`6`), Part opener (`11`), chapter (`37`), back-matter division (`2`), and variant appendix (`1`) is present in both `01_translation_drafts/chapters/` and `02_reviewed_chapters/`.
- **Archive Parity**: `02_reviewed_chapters/*.md` was byte-for-byte `IDENTICAL` to `08_project_archive/reviewed_chapters/*.md` at baseline (`57 / 57` hashes matched). Pre-Stage-21 backups were preserved under `output/08_project_archive/pre_stage21_backup/`.
- **Authoritative Working Corpus**: `output/02_reviewed_chapters/` is the authoritative reviewed text corpus, incorporating Stage 06 calendar (`እ.ኤ.አ.`), ISBN, formula, and terminology refinements over `01_translation_drafts/`.
- **Defects Identified During Content & Compilation Reconciliation**:
  1. **Unremapped TOC & Index in Compiled DOCX**: `output/05_compiled_manuscript/The_Neural_Symphony_Amharic.docx` compiled `fm04_toc.md` and `bm02_index.md` directly with raw English print page numbers (`xi`, `3`–`489`), whereas `output/06_publication_layout/book_b5.html` had remapped them only for the HTML/Chromium PDF.
  2. **Omitted Appendix Entry in `fm04_toc`**: `var_p52_55_misbound` was absent from `fm04_toc.md`.
  3. **25 Mid-Sentence Segment Breaks**: In 25 places where a single English sentence crossed a PDF page or callout boundary (e.g., `ch03_s013->s014`, `ch16_s015->s016`, `part08_s008->s009`, `ch34_s013->s014`, `ch37_s013->s014`), `manuscript_parser.ts` split one continuous Amharic sentence into two separate paragraphs.
  4. **34 Repeated Page-2 Running Headers (`ch21`–`ch37`)**: Source extraction captured page-2 `CHAPTER N / Title` headers inside the chapter segments; `manuscript_parser.ts` deduplicates them cleanly without dropping prose.
  5. **`ch19_s009` Equation Block Classification**: Formatted as a `>` blockquote instead of centered equation display blocks.
  6. **Localized Phrase Refinements**: `ch16_s008` (`የAmazon's Mechanical Turkን` English possessive), `ch16_s010` (long untranslated competition title outside parentheses), and `ch16_s020` (`በልጠው ይታያሉ` tense flow).

## 3. Verdict
All 57 units reconciled (`1,171 / 1,171` segments). Corrections to identified compilation, continuity, and style items proceed cleanly in Stages 04–16 without losing any segment traceability.
