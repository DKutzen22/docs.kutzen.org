---
title: Architecture
description: Directory layout, state layers, and governance hooks in Synapse.
sidebar:
  order: 2
---

Synapse organizes workspace state into explicit, git-tracked layers:

```text
.agents/
├── skills/           # Reusable agent procedures & checks
└── rules/            # Repository governance invariants
state/
├── handoff.md        # Latest session summary & next steps
└── active-roadmap.md # Prioritized milestones
```
