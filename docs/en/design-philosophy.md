# Design Philosophy

## Autonomy Needs an Uncertainty Boundary

An unattended agent faces two common failure modes. It can stop at every ambiguity and deliver little, or it can silently choose among equally valid business outcomes. Best-Effort Delivery makes the boundary explicit: evidence-backed implementation continues, while unresolved authority is converted into a reviewable decision.

## Why an HTML Artifact

A chat question interrupts execution and scatters decisions across conversation history. A temporary HTML document batches decisions, colocates evidence, supports safe defaults, and exports a machine-readable resume payload. Keeping it outside the repository prevents transient uncertainty from becoming project state.

Repository excerpts and user-facing choices are untrusted text. The artifact keeps them in one serialized data block and renders them through text-only DOM APIs, preserving the connection between visible choices and exported values without interpreting the text as markup.

## Why Exactly Two Tiers

A middle tier such as "probably safe" invites unfinished edits and ambiguous ownership. Two destinations force a useful outcome: either complete the work with evidence, or formulate the missing judgment precisely enough for one-pass review.

## Why Resume Must Be Idempotent

Review may happen after other edits or in another session. Replaying the whole task can overwrite completed work and duplicate side effects. A resume payload therefore applies only newly decided items after checking that their targets and evidence remain current.

## Authority Is Unchanged

The protocol reduces interaction overhead; it does not broaden permission. Consequential external actions remain subject to the host environment's normal confirmation and authorization requirements.
