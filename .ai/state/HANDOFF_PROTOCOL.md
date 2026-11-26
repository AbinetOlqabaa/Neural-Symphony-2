# Handoff and Resume Protocol

When restarting after context exhaustion, Codex restart, app/computer restart, interruption, or tool failure:

1. Read `CURRENT_STAGE.md`, `NEXT_ACTION.md`, `PROJECT_STATUS.md`, `TRANSLATION_PROGRESS.md`, `DECISIONS_LOG.md`, and `BLOCKERS.md`.
2. Inspect the project root and outputs on disk. Do not trust conversational claims alone.
3. Verify the last completed output exists, opens, and matches its recorded checksum/version if available.
4. Resume from the earliest incomplete verified stage or batch; do not repeat completed work unless validation fails.
5. Re-read the active workflow file and only its required policies.
6. Record exact source PDF page, segment ID, target file, and last completed QA check.
7. If a tool failed, inspect partial files before retrying; preserve backups and avoid duplicate output.
8. Update all state files after meaningful work and leave a concrete next action.

Never mark a checkpoint complete without checking actual artifacts. Never use conversation memory as the primary project record.
