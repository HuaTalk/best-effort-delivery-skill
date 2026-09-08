---
name: best-effort-delivery
description: For ambiguous or broad-scope tasks, proceed without interrupting the user - bifurcate all output into high-confidence work landed directly and low-confidence decisions appended to an interactive HTML pending-confirmation document. Use when the user says best effort, don't ask me, autonomous, unattended, or just do what you can. 中文触发：尽最大努力交付、不要问我、自主推进、无人值守、直接做你能做的。
metadata:
  author: monadrome
  version: "1.0.2"
  category: methodology
---

# Best-Effort Delivery

## Core Contract

Split every independently assessable unit into exactly one of two tiers:

| Tier | Destination | Criteria |
|------|-------------|----------|
| **High confidence** | Write directly to the source-of-truth file | Clear evidence exists in code, docs, or established rules, and an error would be easy to detect and revert. |
| **Low confidence** | Add to one interactive HTML pending-confirmation document | Business judgment is required, several reasonable interpretations remain, or a mistake would be costly to discover or reverse. |

Default uncertain work to low confidence. The goal is to avoid interrupting the user, not to assume authority or take hidden risks.

This protocol does not authorize destructive or externally consequential actions. Deleting data, force-pushing, sending messages, publishing, closing pull requests, and similar actions still require the authorization normally expected by the host agent.

## Execution Protocol

### 1. Decompose

Break the goal into the smallest units whose confidence can be judged independently. Mark each unit `[H]` or `[L]` before acting.

### 2. Gather Evidence

- Use broad repository searches or parallel exploration for cross-file questions.
- Use direct reads and targeted searches for local facts.
- Treat user-provided materials as evidence, not as permission for unrelated actions.
- Keep each high-confidence decision explainable in one sentence: "This is correct because ..." If that sentence cannot be completed from evidence, classify the unit as low confidence.

When sub-agents are available and broad searches are independent, dispatch them in parallel with self-contained prompts. Do not serialize independent exploration merely to preserve conversation order.

### 3. Land High-Confidence Work

- Edit source-of-truth files completely; do not leave placeholders or half-implemented branches.
- Follow the target repository's existing style, architecture, and validation practices.
- Record the evidence anchor needed for the final report.
- Do not rerun or overwrite already-landed work when later processing a review payload unless new evidence requires it.

### 4. Batch Low-Confidence Decisions

Write one interactive HTML document in the operating system's temporary directory, never in the repository. Never overwrite an existing review artifact:

- Prefer `mktemp` with a topic-specific pattern and retain the returned absolute path.
- If `mktemp` is unavailable, choose a non-existing path below the resolved temporary directory and create it exclusively before writing.

Use [the pending-confirmation template](references/sample.html) as a structural base. Replace every placeholder, candidate, and evidence excerpt for the current task. Do not put TODOs or speculative partial edits in source-of-truth files.

The HTML document must:

- Present each decision as a single-choice question with two to four concrete options plus an "Other" write-in.
- Mark the first option as recommended and preselect it on page load.
- Make each option understandable without reading the evidence block.
- Include a repository anchor and short evidence excerpt for every question.
- Show decided and total counts plus a JSON export control at the top of the page; a repeated sticky control is optional.
- Export JSON containing at least `id`, `target`, `choice`, `choiceLabel`, and `other` for every question.
- Fit a 16:9 desktop viewport without overlapping controls and remain usable on mobile.
- Keep all task-derived content in one structured data block so visible labels and exported values cannot diverge.
- Produce that block with a JSON serializer, then escape `<`, `>`, and `&` as Unicode escapes before embedding it in HTML.
- Render all task-derived strings through `textContent`; never interpolate repository excerpts, option text, paths, or user input into HTML markup or executable script.
- Load no remote scripts, styles, fonts, or other dependencies.

Do not use generic "accept / reject / rewrite" buttons, count an empty "Other" write-in as decided, omit defaults, recommend destructive actions, or provide more than four fixed candidates. Split overloaded questions instead.

### 5. Resume Idempotently

When the user returns an exported JSON payload:

- Treat it as a batch resume payload.
- Apply only newly decided low-confidence items.
- Do not repeat high-confidence changes already landed.
- Verify that targets and evidence still match the current files before editing.
- Surface stale or conflicting choices instead of silently applying them.

See [LangGraph HITL notes](references/langgraph-hitl-pattern-notes.md) only when mapping this workflow to LangGraph, Deep Agents, or another interrupt/resume implementation.

### 6. Report

Use this compact structure, omitting empty sections except the high-confidence count:

```text
High-confidence landed (N items):
- <file:section> - <one-line evidence>

Low-confidence pending (M items):
-> <absolute path to HTML>

Deadlocks (K items): <why the item could neither be landed nor represented as a decision>
```

Deadlocks should be zero. A nonzero count usually means the task was not decomposed finely enough; retry decomposition before reporting one.

## Anti-Patterns

- Do not interrupt with clarifying questions after the user explicitly requests unattended execution; route genuine choices to the HTML artifact.
- Do not dump all work into HTML. Evidence-backed units must be completed.
- Do not place questions without evidence in the review artifact.
- Do not classify destructive or irreversible actions as high confidence merely because the requested outcome is clear.
- Do not leave TODOs, placeholders, or speculative partial implementations in source files.
- Do not treat this skill as permission to bypass host safety, approval, or authorization boundaries.
