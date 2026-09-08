# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## Repository Identity

This is the standalone Best-Effort Delivery Agent Skill. It contains no runtime service or build output. The canonical behavior lives in `skills/best-effort-delivery/SKILL.md`; the remaining files provide runtime references, documentation, distribution metadata, and static validation.

## Commands

```bash
npm ci                                # Install pinned development dependencies
npm test                              # Run version and Skill contract checks
node scripts/check-versions.js        # Check version consistency
node scripts/check-skill-contract.js  # Check references, HTML schema, and behavioral anchors
```

CI also parses plugin JSON and Skill YAML and checks that English documents do not contain Chinese prose.

## Distribution

| Channel | Mechanism |
|---|---|
| Agent Skills | `npx skills add monadrome/best-effort-delivery-skill` |
| npm | `npm install -D @huatalk/best-effort-delivery-skill` plus `npx skills-npm setup` |
| Claude Code | Marketplace `best-effort-delivery`, plugin `best-effort-delivery` |

## Version Tracking

The current version is declared in:

- `package.json`
- `.claude-plugin/plugin.json`
- `skills/best-effort-delivery/SKILL.md` frontmatter

`scripts/check-versions.js` requires all three to match and checks release tags.

## Architecture

The Skill's always-loaded instructions define the two-tier contract, execution protocol, safety boundary, resume behavior, and reporting format.

`references/sample.html` is the self-contained pending-confirmation template. It is a structural reference, not an artifact to publish unchanged. Agents copy its contract into an OS temporary file and populate its single JSON data block using the documented escaping rules.

`references/langgraph-hitl-pattern-notes.md` is conditionally loaded only when implementing the workflow with interrupt/resume frameworks.

## Maintenance Rules

1. Preserve the exactly-two-tier contract.
2. Do not convert low-confidence decisions into repository TODOs.
3. Keep the review payload fields and idempotent resume rule stable, or document a schema migration.
4. Update English and Chinese README files together.
5. Bump all three version fields for releases.
6. Run `npm ci`, `npm test`, and `npm pack --dry-run` before publishing.
