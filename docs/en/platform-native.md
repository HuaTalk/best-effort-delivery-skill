# Platform-Native Integration

## Agent Skills

The canonical installation surface is `skills/best-effort-delivery/SKILL.md`. Agent Skills-compatible installers discover that directory and place or link it into the host's configured Skill location.

## Claude Code

Claude Code additionally supports the `.claude-plugin/` manifests. The repository acts as a marketplace containing one plugin, and that plugin exposes the same canonical Skill. There is no parallel copy of the runtime instructions.

## npm

The npm package is a distribution archive, not a JavaScript runtime library. `skills-npm` discovers the packaged `skills/` directory. Repository scripts are included so consumers and maintainers can inspect the same static contract checks used in CI.

All channels carry the same version. `scripts/check-versions.js` prevents releases where package, plugin, and Skill metadata disagree.
