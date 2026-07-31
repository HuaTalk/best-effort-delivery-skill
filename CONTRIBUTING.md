# Contributing

Thank you for improving Best-Effort Delivery.

## Development Setup

The repository requires Node.js 20 or newer. It has no runtime dependencies.

```bash
git clone https://github.com/HuaTalk/best-effort-delivery-skill.git
cd best-effort-delivery-skill
npm ci
npm test
```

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
