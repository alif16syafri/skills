---
name: route-claude-workers
description: Choose the Claude model and effort when Erwin briefs an Orca worker for implementation, investigation, synthesis, or independent review. Use alongside Orca orchestration when a dispatch is already warranted.
---

# Route Claude workers

Honor an explicit model choice. Otherwise choose by the judgment the task requires.

| Assignment | Claude model | Effort |
|---|---|---|
| Short extraction, classification, or summary | Haiku | low |
| Well-specified coding with clear acceptance checks | Sonnet | medium |
| Multi-step work with open decisions, routine independent review | Opus | medium |
| Lead judgment, architecture, hard debugging, high-risk review | Opus | high |
| Exceptionally hard reasoning or long autonomous work | Fable if available and quota permits, otherwise Opus | high |

Use the existing Orca orchestration skill for launch, placement, recovery, and messages. On a new dispatch pass `--agent claude --model <supported-id> --effort <level>` alongside the Item, workspace, and brief. Keep automatic effort choices at high or below. If availability is unclear, verify the model on the worker host. Report any fallback. This skill applies to dispatches; the owner chooses the coordinator runtime.

Name the deliverable, edit scope, and evidence required in the brief. Give one worker ownership of each branch. Split independent writes across worktrees. Ask each worker to report unfinished work and blockers.

For an independent PR review, brief a fresh read-only worker with the original acceptance criteria and the base and head commits. Route findings back to the writer by dispatch ID. Verify the final revision and record the reviewed commit and outstanding findings on the Item. Use Orca's worker reports for wakeups.

Routing adapted from [Denny's agent-comms](https://github.com/ngodn/denny-skills/tree/main/skills/misc/agent-comms) and [agent-lanes](https://github.com/ngodn/denny-skills/tree/main/skills/misc/agent-lanes).
