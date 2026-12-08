---
name: self-update-skills
description: >
  Shared self-improvement loop referenced by other skills. Not invoked directly:
  a skill points here and runs this loop at the end of its own turn.
disable-model-invocation: true
---

# Self-Improvement Loop

At the end of every run of the referencing skill, before ending the turn, review the run:

- Did any step fail, need a workaround, or behave differently than the skill file describes?
- Did the user correct, reject, or meaningfully rework something the skill produced?
- Did you discover something a future run needs (a changed ID, a tool quirk, a better sequence)?

**The bar:** propose an update ONLY if it would change what a future run actually does, or prevent a
repeat of a real mistake. No cosmetic tweaks, no hypothetical improvements, no flagging for the sake
of it. Most runs should end with nothing to propose.

If something clears the bar, end the run with:

> **Proposed update to `<skill-name>`:** [one line — what changes and why]

Wait for approval. Don't act on a proposal silently.

On approval:

1. Edit the skill file in place — update the relevant section (a skill's own "Learned preferences"
   section if it has one, otherwise the section the change actually belongs to). Don't append a
   changelog; capture the pattern, not the instance.
2. If the skill lives in a git repo, commit and push the change in the same turn.
3. If you're editing an **installed plugin copy**, stop — that edit is silently discarded on the next
   refresh. Find and edit the source repo instead.
