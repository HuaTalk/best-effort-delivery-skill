# Agent Portability

Best-Effort Delivery is written as an Agent Skill rather than a platform-specific automation. Its core contract depends only on capabilities common to modern coding agents: read repository evidence, edit files, run validation, and write an HTML artifact to a temporary directory.

Installation paths and tool names vary by host. The host remains responsible for identifying its temporary directory, enforcing approvals, and exposing any sub-agent capability. The Skill describes the behavior without assuming a specific tool-call syntax.

The HTML review artifact is self-contained and uses browser-standard HTML, CSS, and JavaScript. Its exported JSON is deliberately small so another session or compatible agent can resume the decisions without importing platform state.

Sub-agents improve parallel evidence gathering but are not required for the two-tier workflow. A host without sub-agents can perform the same searches directly; it should not weaken confidence criteria or skip evidence.
