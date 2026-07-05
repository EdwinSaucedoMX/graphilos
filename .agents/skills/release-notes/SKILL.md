---
name: release-notes
description: Generate release notes by comparing the remote staging branch against the remote main branch, then summarize notable changes using Keep a Changelog style sections aligned with Semantic Versioning and clear release dates.
context: fork
user-invocable: true
---

# Release Notes Skill

Use this skill when the user asks to generate release notes, summarize a release, or compare `staging` against `main` on the remote.

## Goal

Produce human-readable release notes from the differences between the remote `staging` branch and the remote `main` branch.

## Reference Conventions

- Follow the Keep a Changelog approach.
- Align release interpretation with Semantic Versioning.
- Prefer curated release notes over raw commit logs.

## Recommended Sections

- Unreleased
- Added
- Changed
- Deprecated
- Removed
- Fixed
- Security

## Rules

- Treat release notes as human-facing documentation.
- Group related changes by impact and user relevance.
- Avoid dumping raw git logs into the final output.
- Mention breaking changes, deprecations, removals, and security issues explicitly.
- Use ISO 8601 dates when a release date is included.
- If the comparison reveals no meaningful changes, state that clearly.

## Workflow

1. Compare `origin/staging` against `origin/main`.
2. Identify notable changes from commits, merges, and code differences.
3. Group changes into the recommended sections.
4. Summarize the release in concise Markdown.
5. Call out any breaking changes or migration considerations.

## Expected Output

Return a Markdown release notes draft suitable for inclusion in repository documentation or a release announcement.
