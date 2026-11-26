# Workflow Orchestrator

## Operating loop
On every fresh session:
1. Read `state/CURRENT_STAGE.md`, `state/NEXT_ACTION.md`, `state/PROJECT_STATUS.md`, and `state/BLOCKERS.md`.
2. Inspect the project root and confirm completed outputs on disk.
3. Check that the source PDF exists and is readable before any source-dependent work.
4. Identify the earliest incomplete or failed verification gate.
5. Read only that stage's workflow file and referenced policies.
6. Execute a bounded batch, validate outputs, and update state.
7. Continue to the next eligible stage without waiting for routine user confirmation.
8. If context or execution is nearing its limit, checkpoint and leave a precise next action.

## Stage sequence
00 Initialization → 01 Source analysis → 02 Translation planning → 03 Translation execution → 04 Chapter QA → 05 Scientific verification → 06 Editorial review → 07 Illustration audit → 08 Illustration production → 09 Terminology audit → 10 Cross-chapter continuity → 11 Full-book verification → 12 Compilation → 13 Typesetting → 14 Final publication QA → 15 Delivery and archiving.

Stages may overlap only when dependencies are satisfied and records remain auditable. Do not skip a gate. Translation batches may proceed chapter by chapter while registers are maintained continuously, but the entire book must ultimately pass all applicable stages.

## Completion rules
- Each stage must produce its named durable artifacts and update the progress register.
- “Done” means the output exists, is readable, and has been checked against the criteria—not merely that a tool was invoked.
- If a blocker prevents a stage, record it and continue only with independent safe work.
- Resolve critical and major issues before final delivery. Document any accepted minor issues.
