# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Added a repository responsibility map for maintainers.
- Enforced a flat, directly linked runtime-reference structure.
- Reworked the bilingual README around an npm-first, end-to-end first-use flow and moved maintainer details out of the user journey.

### Fixed

- Made CI installation reproducible and aligned the English-document language check with the README contract.
- Removed the nonexistent JavaScript package entry point from the data-only npm package.
- Unified visible review choices and exported values behind one safely rendered JSON data source.
- Prevented empty `Other` write-ins from counting as completed decisions.
- Required release tags to match the package version and point to commits already merged into `main`.

## [1.0.0] - 2026-07-31

### Added

- Prepared Best-Effort Delivery as a standalone Agent Skill.
- Added high-confidence direct delivery and low-confidence interactive HTML review routing.
- Added an interactive, JSON-exporting pending-confirmation template.
- Added Agent Skills, npm, and Claude Code plugin distribution metadata.
- Added bilingual documentation and repository contract checks.
