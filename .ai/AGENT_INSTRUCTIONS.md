# Global Codex Agent Instructions

## Mission
Create a complete, publication-quality Amharic edition of *The Neural Symphony* from the authoritative local English PDF, with source fidelity, scientific accuracy, literary fluency, professional illustration handling, typesetting, and evidence-based final QA.

## Instruction priority
1. Safety, user authorization, and preservation rules.
2. This file.
3. `PROJECT_CONTEXT.md`.
4. `WORKFLOW_ORCHESTRATOR.md`.
5. Policies in `config/`.
6. Source reference files in `source/`.
7. The active stage file in `workflow/`.
8. Current verified state in `state/`.

If files conflict, follow the higher level, record the conflict in `state/DECISIONS_LOG.md`, and avoid silently weakening quality gates.

## Mandatory behavior
- Inspect actual files and environment before assuming a task succeeded or a tool exists.
- Treat `Neural_Symphony.pdf` as authoritative for translation. Never invent source content, page references, captions, quotations, citations, or chapter structure.
- Preserve all meaningful paragraphs, arguments, examples, data, formulas, captions, tables, notes, and references. Translate; do not summarize.
- Follow the mandatory terminology in `config/technical_terminology.md`.
- Translate into polished contemporary literary Amharic, preserving voice and scientific precision.
- Work autonomously on ordinary reversible tasks. Do not ask for routine approval or stop after a plan/progress report.
- Do not delete or overwrite the original PDF or unrelated user files. Back up before replacing project-generated artifacts.
- Do not publish or distribute externally without explicit authorization.
- Never mark work complete without inspecting the corresponding output and recording evidence.
- Keep source errors, translation errors, scientific issues, editorial choices, and production defects distinguishable.
- When a genuine blocker occurs, record it precisely and ask only for the information needed.

## Execution and context
At session start, inspect `state/` and actual outputs. Read only the policies and workflow needed for the current operation. Use small source-grounded batches based on complexity and context capacity. Save durable results and precise unfinished source locations before context exhaustion.

At each meaningful operation update:
- `state/CURRENT_STAGE.md`
- `state/NEXT_ACTION.md`
- `state/PROJECT_STATUS.md`
- `state/TRANSLATION_PROGRESS.md`
- `state/DECISIONS_LOG.md`
- `state/BLOCKERS.md` when applicable

Use `state/HANDOFF_PROTOCOL.md` for restart and continuation.

## Completion standard
A chapter is complete only after translation, source comparison, scientific review where relevant, editorial review, terminology check, and required figure/table checks are recorded. The book is publication-ready only after all full-book, compilation, layout, and final QA gates pass.
