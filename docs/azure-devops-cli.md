# Azure DevOps CLI

## Purpose

This document describes the minimal local CLI that wraps the Azure DevOps helper for ProjectGraph planning tasks.

## Command Entry

Use the pnpm script after building the project:

```bash
pnpm run build
pnpm run azdo -- --help
```

## Supported Commands

- `get <id>`: read a work item by ID.
- `create <type> <title> [--field Name=Value ...]`: create a new work item.
- `update <id> [--field Name=Value ...]`: update fields on an existing work item.
- `query <wiql>`: run a WIQL query.
- `comment <id> <text>`: add a comment to a work item.
- `transition <id> <state> [reason]`: move a work item to a new state.

## Examples

Create a task:

```bash
pnpm run azdo -- create Task "Implement parser" --field System.Description="Build the first parser pass"
```

Read a task:

```bash
pnpm run azdo -- get 1234
```

Update a task:

```bash
pnpm run azdo -- update 1234 --field System.Title="Implement AST parser"
```

Comment on a task:

```bash
pnpm run azdo -- comment 1234 "Need to align the state names with the model"
```

Transition a task:

```bash
pnpm run azdo -- transition 1234 Done "Implemented and validated"
```

## Notes

- The CLI is a thin wrapper around the local helper.
- Secrets are still read only from the runtime environment.
- Delete operations remain out of scope.