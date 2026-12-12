---
title: Session Handoffs
description: Standard workflow for concluding and resuming work sessions with zero context drift.
sidebar:
  order: 3
---

## Concluding a Session (`/handoff`)

1. Inspect `git diff` and verify all tests/checks pass.
2. Overwrite `state/handoff.md` with completed work, modified files, and the next concrete action.
3. Update `state/active-roadmap.md` to reflect milestone status.

## Resuming a Session (`/resume`)

1. Read `state/handoff.md` and `state/active-roadmap.md`.
2. Check `git status` for any uncommitted local state.
3. Confirm the next action before editing code.
