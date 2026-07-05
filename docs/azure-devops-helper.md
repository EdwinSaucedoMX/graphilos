# Azure DevOps Helper

## Purpose

This document describes the local runtime helper that will execute Azure DevOps requests for ProjectGraph.

## Responsibility Boundary

- The Agent Skill defines the workflow and allowed operations.
- The helper reads environment variables at runtime.
- The helper performs the Azure DevOps REST requests.
- The model only receives sanitized outputs.

## Recommended Folder Layout

When the folder already establishes the domain, use short semantic file names instead of repeating `azure-devops` in every filename.

```text
src/
  infrastructure/
    azure-devops/
      client.ts
      config.ts
      types.ts
      index.ts
```

## Runtime Flow

1. Load Azure DevOps connection values from `process.env`.
2. Validate required variables.
3. Build a client with the configured organization URL, project, and PAT.
4. Execute the requested REST operation.
5. Sanitize the response before returning it to the model.

## Security Notes

- Never print the PAT or other secrets.
- Fail fast when a required environment variable is missing.
- Keep the helper local to the runtime environment.
- Prefer minimal Azure DevOps scopes for the PAT.

## Notes

- The helper should be the only component that touches raw environment values.
- The skill should remain focused on orchestration and constraints.