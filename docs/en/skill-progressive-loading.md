# Skill Progressive Loading

The frontmatter description carries discovery terms in English and Chinese so a host can trigger the Skill without loading its body for every task.

When triggered, `SKILL.md` loads the universal two-tier workflow, review contract, safety boundary, and resume rules. This is the smallest complete behavioral contract needed on every invocation.

Runtime references remain one level below the Skill:

- `references/sample.html` is read when low-confidence decisions require an interactive review artifact.
- `references/langgraph-hitl-pattern-notes.md` is read only when implementing or explaining interrupt/resume behavior in LangGraph or Deep Agents.

Keeping conditional material out of the main file preserves context while making every dependency discoverable through a direct link.
