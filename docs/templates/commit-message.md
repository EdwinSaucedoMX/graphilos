# Commit Message Template

## Format

```text
[type](scope): Title
```

## Body

Write the body in Markdown. Use headings, sublists, tables, or any other Markdown structure only when it adds clarity.

### Required Sections

- Summary
- Changes
- Scope
- Impact
- Important Notes

## Template

```md
[type](scope): Title

## Summary

Brief description of the change.

## Changes

- Change 1
- Change 2
- Change 3

## Scope

- Files, modules, features, or areas affected.

## Impact

- Expected effect on the project, behavior, or documentation.

## Important Notes

- Any relevant constraints, follow-up items, or special considerations.
```

## Example

```md
docs(readme): refine project overview and documentation structure

## Summary

Updated the initial project documentation to better reflect the current scope and structure.

## Changes

- Refined the README content.
- Added documentation guidance for reusable templates.
- Introduced a dedicated commit message template.

## Scope

- `README.md`
- `AGENTS.md`
- `docs/templates/commit-message.md`

## Impact

- Improves documentation consistency.
- Provides a standardized format for future commit messages.

## Important Notes

- The template should be reused for future documentation and code changes where applicable.
```