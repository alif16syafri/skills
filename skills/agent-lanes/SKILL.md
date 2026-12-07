---
name: agent-lanes
description: Plan, brief, and verify Claude workers when coordinating delegated work in Orca.
---

# Agent lanes

Before dispatch, state each assignment, model, effort, write scope, and completion check. Use agent-comms for Claude routing and handoffs. Follow Orca orchestration for workspace placement and launch.

Name the deliverable, edit scope, and evidence required in the brief. Give one worker ownership of each branch. Split independent writes across worktrees. Ask each worker to report unfinished work and blockers.

For an independent PR review, brief a fresh read-only worker with the original acceptance criteria and the base and head commits. Route findings back to the writer by dispatch ID. Verify the final revision and record the reviewed commit and outstanding findings on the Item. Use Orca's worker reports for wakeups.

When workers need the same exclusive resource, assign its use in sequence. Start dependent work after its input is ready.

Adapted from [Denny’s agent-lanes](https://github.com/ngodn/denny-skills/tree/main/skills/misc/agent-lanes).
