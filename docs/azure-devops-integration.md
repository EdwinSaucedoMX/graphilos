# Azure DevOps Integration

## Purpose

This document defines the safe integration pattern for Azure DevOps planning workflows in ProjectGraph.

## Security Model

- Azure DevOps credentials must stay in local environment variables or a local secret store.
- The skill must not reveal secret values in chat responses.
- The model should work with sanitized results only.
- The PAT must use the minimum permissions required for the intended work item operations.

## Recommended Runtime Flow

1. Load `AZDO_ORG_URL`, `AZDO_PROJECT`, `AZDO_PAT`, and `AZDO_API_VERSION` from the local runtime environment.
2. Read optional planning defaults such as area path, iteration path, and assignee when available.
3. Perform the Azure DevOps API request in the local execution layer.
4. Return only the structured, non-sensitive result to the chat model.

## Skill Responsibilities

- Describe the supported Azure DevOps workflow.
- Decide which operation is allowed.
- Ask for confirmation when a change is destructive or broadly impactful.
- Keep deletions out of the workflow.

## Runtime Responsibilities

- Read secrets from the environment.
- Authenticate against Azure DevOps.
- Execute create, read, update, query, comment, and state transition actions.
- Sanitize outputs before returning them to the model.

## Notes

- The skill is a controller, not the secret storage layer.
- The runtime helper or script should own the actual secret access.