# Project Architecture

## Root layout
- `AGENTS.md`: concise root-level project rules, created during initialization if absent.
- `.ai/`: persistent agent instructions, policies, workflows, references, templates, and state.
- `output/`: generated translation and publication artifacts.

## Output layout
```text
output/
  01_translation_drafts/
    chapters/
    installments/
  02_reviewed_chapters/
  03_illustrations/
    original/
    generated/
    approved/
  04_registers_and_audits/
  05_compiled_manuscript/
  06_publication_layout/
  07_final_delivery/
  08_project_archive/
```

## Naming and durability
Use stable chapter IDs based on the verified source order, e.g. `ch01_<slug>.md` and `ch01_<slug>.docx`. Never derive chapter IDs from guessed titles. Keep one authoritative current version and dated/versioned milestones for important releases. Avoid duplicate “final-final” files.

## Registers
Use CSV for row-oriented registers that benefit from filtering and spreadsheet use; Markdown for narrative reports and workflow guidance. Keep register headers stable. Use UTF-8. Preserve Amharic Unicode without transliteration in manuscript files.

## Root AGENTS.md
Initialization should create `AGENTS.md` only if absent. If it exists, inspect and preserve user-authored content; merge only necessary concise project rules with a backup and record the decision.
