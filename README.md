# Best-Effort Delivery

[![CI](https://github.com/monadrome/best-effort-delivery-skill/actions/workflows/test.yml/badge.svg)](https://github.com/monadrome/best-effort-delivery-skill/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Chinese](https://img.shields.io/badge/lang-Chinese-blue.svg)](README-zh.md)

**Leave the agent working. Return to completed work and one focused review.**

Best-Effort Delivery is an Agent Skill for broad or ambiguous tasks that should keep moving without repeated clarification. The agent completes everything supported by available evidence and collects only the decisions that genuinely require you into one local review page.

## Quickstart

Install through npm (recommended):

```bash
npm install -D @huatalk/best-effort-delivery-skill
npx skills-npm setup
```

Then give your agent a task and explicitly request unattended delivery:

```text
Use best-effort delivery. Update the integration guide across this repository.
Do not ask me questions; finish everything you can and collect decisions that need me for one review.
```

The agent now works through the task without stopping at each ambiguity.

### What happens next

If repository evidence settles everything, the agent finishes the task and reports the completed changes. No review page is created.

If some choices require your judgment, the agent still completes the rest and returns a result like this:

```text
High-confidence landed (4 items):
- Corrected installation commands from package scripts.
- Repaired three broken documentation links.
- Aligned product names with the manifest.
- Updated verified examples in both languages.

Low-confidence pending (2 items):
-> /tmp/best-effort-integration-guide-a1b2c3.html
```

Open the HTML file in a browser. Each pending decision contains concrete choices, a recommended default, and the evidence needed to decide:

```text
Default installation channel
Target: docs/getting-started.md

(*) Recommend npm installation
( ) Recommend direct GitHub installation
( ) Present both without a default

Evidence: package.json publishes @huatalk/best-effort-delivery-skill,
while the existing guide still leads with the GitHub command.
```

Review the choices, click **Copy JSON**, and paste the result back to the agent:

```text
Continue with this review payload:
{
  "schemaVersion": 1,
  "items": [
    {
      "id": "default-installation-channel",
      "target": "docs/getting-started.md",
      "choice": "npm",
      "choiceLabel": "Recommend npm installation",
      "other": null
    }
  ]
}
```

The agent checks that the referenced files and evidence are still current, applies only the reviewed decisions, validates the result, and completes the task without repeating work that already landed.

## When to Use It

Best-Effort Delivery works well when:

- The task spans several files, modules, or documentation sections.
- You want the agent to continue while you are away.
- Most decisions can be established from repository evidence, but a few may need product or business judgment.
- You prefer one focused review instead of a sequence of clarification questions.

It is usually unnecessary for a small task where one quick answer would settle the result. It also does not replace approvals for destructive or externally consequential actions.

## How It Works

The user-facing outcome comes first: complete what can be established, and make the remaining decisions easy to review. Internally, the Skill gives each independently assessable unit exactly one destination:

| Term | What it means | Result |
|---|---|---|
| High confidence | Repository or user-provided evidence establishes the answer, and validation can expose mistakes quickly | Complete and verify the work in the project's authoritative files |
| Low confidence | Business judgment is missing, several interpretations remain valid, or a wrong choice would be costly to reverse | Put the decision in the local review page instead of guessing or leaving a TODO |

When you return the exported review payload, the agent resumes idempotently: it verifies that the evidence is still current, applies only newly decided items, and leaves completed work untouched.

## Other Installation Options

### Agent Skills

For Codex, Cursor, Windsurf, Gemini CLI, GitHub Copilot, Cline, and other Agent Skills-compatible tools:

```bash
npx skills add monadrome/best-effort-delivery-skill
```

### Claude Code

Register the repository as a plugin marketplace:

```text
/plugin marketplace add https://github.com/monadrome/best-effort-delivery-skill.git
```

Install the plugin in a separate prompt:

```text
/plugin install best-effort-delivery@best-effort-delivery
```

Restart Claude Code after installation. The native command is `/best-effort-delivery:best-effort-delivery`; the shorter `/best-effort-delivery` works when unambiguous.

## Review Experience

The review page is created only when unresolved decisions remain. It:

- Groups all pending decisions into one pass.
- Provides concrete choices and a safe recommended default.
- Shows the relevant target and evidence beside every decision.
- Supports an `Other` write-in when the fixed choices are insufficient.
- Exports one JSON payload that can be pasted into the next agent message.
- Lives in the operating system's temporary directory, not in the target repository.

See [worked examples](docs/en/examples.md) for more task shapes and the [design rationale](docs/en/design-philosophy.md) for the reasoning behind the workflow.

## Safety and Limits

Best effort changes the interaction pattern, not the agent's authority. The Skill does not grant permission to delete data, force-push, publish packages, contact people, alter production systems, or perform other actions that normally require explicit approval.

Confidence remains a judgment based on the evidence available to the agent. The Skill reduces interruptions and makes uncertainty reviewable, but it cannot supply missing business authority or guarantee that every repository rule is documented. Important changes still require the target project's normal tests and review.

## Project Documentation

Runtime behavior lives in [`skills/best-effort-delivery/SKILL.md`](skills/best-effort-delivery/SKILL.md). Maintainer-oriented details are kept outside this user guide:

- [Agent portability](docs/en/agent-portability.md)
- [Platform integration](docs/en/platform-native.md)
- [Progressive loading](docs/en/skill-progressive-loading.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## Updating

npm:

```bash
npm install -D @huatalk/best-effort-delivery-skill@latest
npx skills-npm setup
```

Agent Skills:

```bash
npx skills add monadrome/best-effort-delivery-skill
```

Claude Code:

```text
/plugin update best-effort-delivery@best-effort-delivery
```

## License

[MIT](LICENSE)
