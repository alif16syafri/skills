---
name: agent-comms
description: Choose a Claude model and effort, address an Orca worker, answer a worker question, or hand off an existing assignment.
---

# Agent comms

Honor an explicit model choice. Otherwise choose by the judgment the task requires.

| Assignment | Claude model | Effort |
|---|---|---|
| Short extraction, classification, or summary | Haiku | low |
| Well-specified coding with clear acceptance checks | Sonnet | medium |
| Multi-step work with open decisions, routine independent review | Opus | medium |
| Lead judgment, architecture, hard debugging, high-risk review | Opus | high |
| Exceptionally hard reasoning or long autonomous work | Fable if available and quota permits, otherwise Opus | high |

Use the existing Orca orchestration skill for launch, placement, recovery, and messages. On a new dispatch pass `--agent claude --model <supported-id> --effort <level>` alongside the Item, workspace, and brief. Keep automatic effort choices at high or below. If availability is unclear, verify the model on the worker host. Report any fallback. This skill applies to dispatches; the owner chooses the coordinator runtime.

Identify the worker by dispatch ID. Read its current assignment before redirecting work. Use orchestration send for follow-up work and reply against the message ID for a question. A handoff should include the target revision, completed work, evidence, blockers, and next action. Record results on the Item. Let Orca deliver worker reports and wake the coordinator.

Adapted from [Denny’s agent-comms](https://github.com/ngodn/denny-skills/tree/main/skills/misc/agent-comms).
