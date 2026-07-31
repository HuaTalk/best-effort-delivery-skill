# Examples

## Broad Documentation Update

Request:

```text
Update the integration guide across the repository. Use best effort and do not ask me questions.
```

High-confidence work may include correcting commands that are proven by package scripts, repairing links, and synchronizing names with manifests. Product positioning or an undocumented support promise belongs in the review artifact, with the relevant source excerpts beside each option.

## Feature with an Unsettled Product Choice

Request:

```text
Implement export support autonomously. Collect anything that needs my product judgment.
```

The agent can implement shared serialization, error handling, and tests when existing contracts establish them. If CSV and JSON are both plausible defaults and no product source decides between them, the default format becomes one concrete review question instead of a repository TODO.

## Batch Resume

After reviewing the HTML artifact, the user returns its exported JSON. The next run verifies each target and evidence anchor, applies only those newly selected decisions, and leaves the already-completed high-confidence changes untouched.

If the target changed after the document was generated, the agent reports the stale choice rather than applying it against different evidence.
