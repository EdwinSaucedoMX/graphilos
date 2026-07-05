---
name: docs-from-template
description: Generate a documentation file in docs/ from an existing template in docs/templates by filling the skeleton with project-specific content and preserving semantic naming conventions.
context: fork
user-invocable: true
---

# Docs From Template Skill

Use this skill when the user wants to create a documentation file in `docs/` based on an existing template in `docs/templates/`.

## Goal

Turn a reusable documentation template into a concrete documentation file with project-specific content.

## Rules

- Read the selected template first.
- Create the new documentation file under `docs/`.
- Use a semantic file name that matches the document purpose.
- Preserve the template structure unless a section is clearly unnecessary.
- Fill placeholders with the best available project-specific content.
- Do not invent details that have not been defined.

## Workflow

1. Identify the template in `docs/templates/`.
2. Determine the target document name and scope.
3. Fill the template with the correct project-specific content.
4. Save the generated document in `docs/`.
5. Keep the result consistent with the repository documentation rules.

## Expected Output

Return the completed documentation draft suitable for saving as a file under `docs/`.
