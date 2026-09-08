# Contributing

Thank you for improving Best-Effort Delivery.

## Development Setup

The repository requires Node.js 20 or newer. It has no runtime dependencies.

```bash
git clone https://github.com/monadrome/best-effort-delivery-skill.git
cd best-effort-delivery-skill
npm ci
npm test
```

## Repository Layout

This repository is a data-only package with no runtime JavaScript entry point or build output.

| Change | Files to edit |
|---|---|
| Always-loaded Skill behavior or routing | `skills/best-effort-delivery/SKILL.md` |
| Conditional runtime guidance | A directly linked file in `skills/best-effort-delivery/references/` |
| Interactive review artifact | `skills/best-effort-delivery/references/sample.html` and its contract checks |
| User-facing installation, usage, or examples | `README.md`, `README-zh.md`, and the corresponding `docs/` pages |
| Repository invariants | `scripts/check-skill-contract.js` |
| Version consistency | `scripts/check-versions.js` and the three version-bearing files |
| Pull-request and release gates | `.github/workflows/test.yml` and `.github/workflows/publish.yml` |

`AGENTS.md` is the portable repository contract, while `CLAUDE.md` is maintainer guidance for Claude Code. Keep shared maintenance facts consistent, but do not duplicate the full Skill instructions into either file.

## Making Changes

Create a feature branch; do not commit directly to `main`.

Behavior changes must preserve or deliberately version:

- The exact high-confidence/low-confidence split.
- The rule that pending artifacts live outside the target repository.
- Concrete, evidence-backed, preselected review choices.
- JSON export fields used by resumed runs.
- Idempotent resume and stale-evidence checks.
- Host approval and authorization boundaries.

Keep runtime instructions in `skills/best-effort-delivery/SKILL.md`. Put detailed conditional material in a directly linked, one-level `references/` file. Avoid duplicating the same contract across runtime files.

Update `README.md` and `README-zh.md` together when user-visible behavior, installation, or examples change. Keep the section order and meaning aligned.

## Versioning

This project follows Semantic Versioning. Update these files together:

- `package.json`
- `.claude-plugin/plugin.json`
- `skills/best-effort-delivery/SKILL.md`

Add the release notes to `CHANGELOG.md` and run:

```bash
npm ci
npm test
npm pack --dry-run
```

## Pull Requests

Use the repository's public contribution conventions, preferably Conventional Commits. Pull requests should explain the behavior change, list verification performed, and note any documentation or schema impact.

Do not include internal work-item identifiers, private links, credentials, generated review artifacts, or machine-local settings.
