# Best-Effort Delivery - autonomous progress with explicit uncertainty

Best-Effort Delivery handles broad or ambiguous tasks without repeated user interruption. It lands evidence-backed work directly and routes unresolved judgment into one interactive pending-confirmation document.

## Core Operating Contract

- Decompose work into independently assessable units.
- Assign every unit to exactly one tier: high confidence or low confidence.
- Land high-confidence work completely in source-of-truth files.
- Put low-confidence decisions in one interactive HTML document in the OS temporary directory.
- Never leave speculative partial work or uncertainty TODOs in source files.
- Include concrete options, a safe preselected recommendation, and evidence for every pending decision.
- Export a machine-readable JSON resume payload.
- Resume idempotently: apply new decisions only, after checking that evidence is current.
- Preserve all host-agent approval, authorization, and destructive-action boundaries.

## Confidence Boundary

| Tier | Destination | Required evidence |
|---|---|---|
| High confidence | Source-of-truth files | Repository or user-provided evidence establishes the result, and validation can expose mistakes quickly |
| Low confidence | Temporary interactive HTML | Business judgment or authority is missing, multiple interpretations remain valid, or reversal is costly |

When uncertain, use the low-confidence path. Best effort means progress without hidden risk, not permission to guess.

## Review Artifact Contract

- One single-choice question per independently resolvable decision.
- Two to four concrete fixed options plus an `Other` write-in.
- First option is safe, recommended, and selected by default.
- Every question includes a target and concise evidence excerpt.
- The page shows completion progress and exports `id`, `target`, `choice`, `choiceLabel`, and `other`.
- Keep task-derived text in one serialized data block, apply the required Unicode escaping, and render it with `textContent`.
- The page remains usable on 16:9 desktop and mobile viewports.
- The artifact is temporary and never committed to the target repository.

## Repository Maintenance

- Keep the canonical Skill at `skills/best-effort-delivery/SKILL.md`.
- Keep runtime references one level below the Skill in `references/`.
- Keep `README.md` and `README-zh.md` structurally aligned and equivalent in meaning.
- Bump versions together in `package.json`, `.claude-plugin/plugin.json`, and Skill frontmatter.
- Run `npm ci && npm test` before release.
- Use public Conventional Commit messages. Do not use internal work-item prefixes.
