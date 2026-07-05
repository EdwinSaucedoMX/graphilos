# Code Organization

## Purpose

This document defines how code should be organized across the repository.

## Principles

- Organize code semantically by scope or role using collocation.
- Keep related modules close together so responsibilities are easy to identify.
- Prefer structures such as `config/helpers`, `config/constants`, or equivalent scoped groupings when they improve clarity.
- Avoid scattering related files across unrelated folders when a clear semantic grouping exists.
- Keep modules focused, small, and easy to reason about.
- When the folder name already provides the domain context, prefer short semantic filenames such as `client`, `config`, `types`, and `index` instead of repeating the domain name in every file.

## TypeScript Structure

- Write implementation code in TypeScript.
- Use clear file and folder names that reflect the intent of the module.
- Prefer explicit exports when they improve readability and traceability.
- Keep domain, infrastructure, and utility code separated by responsibility when the project grows.

## Naming Guidance

- Use semantic names for folders, files, classes, interfaces, and functions.
- Prefer names that describe the role of the module rather than a generic implementation detail.
- Avoid ambiguous naming that makes module ownership unclear.

## Example Layout

```text
src/
  config/
    helpers/
    constants/
  core/
  domain/
  infrastructure/
    azure-devops/
      client.ts
      config.ts
      types.ts
      index.ts
```

## Notes

- This structure can expand as the project introduces new scopes or responsibilities.
- The goal is to preserve collocation and clarity, not to force a rigid hierarchy.