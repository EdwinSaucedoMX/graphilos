---
name: azure-devops-work-items
description: Manage Azure DevOps work items from the repository planning workflow by creating, reading, updating, and commenting on Epics, Features, User Stories, Tasks, and Bugs using connection values loaded at runtime from the repository .env file through a local helper. Do not use this skill for deletions.
context: fork
user-invocable: true
---

# Azure DevOps Work Items Skill

Use this skill when the user asks to create, update, query, comment on, or transition Azure DevOps work items for the ProjectGraph planning workflow.

## Goal

Operate on Azure DevOps work items as the single source of truth for planning and tracking.

## Supported Work Item Types

- Epic
- Feature
- User Story
- Task
- Bug

## Supported Operations

- Create work items
- Read and query work items
- Update titles, descriptions, tags, states, assignments, and relationships
- Add comments and planning notes
- Transition items through their lifecycle states

## Not Supported

- Delete work items

If the user asks to remove a resource, prefer a safe alternative such as closing, resolving, or marking it as inactive when the workflow allows it.

## Configuration

Read Azure DevOps connection values from the repository environment variables at runtime through a local helper or script.

The skill must never expose secret values in chat output. It only relies on the runtime environment being available to the local execution layer.

- `AZDO_ORG_URL`
- `AZDO_PROJECT`
- `AZDO_PAT`
- `AZDO_API_VERSION`
- Optional defaults:
  - `AZDO_DEFAULT_AREA_PATH`
  - `AZDO_DEFAULT_ITERATION_PATH`
  - `AZDO_DEFAULT_ASSIGNEE`

## Rules

- Treat Azure DevOps as the source of truth for planning data.
- Prefer updating existing work items over creating duplicates.
- Keep work item titles concise and specific.
- Preserve traceability by adding comments when changes need context.
- Ask for confirmation before performing destructive or irreversible actions that are not deletions, such as large state transitions or broad reassignment changes.

## Workflow

1. Load the connection settings from the local runtime environment or helper.
2. Identify the target work item type and action.
3. Validate the request against the supported operations.
4. Query or update the relevant Azure DevOps resource.
5. Return a concise summary of the result.

## Expected Output

Return a short, actionable summary of the Azure DevOps change or query result.
