---
name: docs-template-generator
description: Create reusable documentation templates under docs/templates using semantic filenames, Markdown structure, and clear placeholder sections for future documentation workflows.
user-invocable: true
---

# Docs Template Generator Skill

Use this skill when the user wants to create a reusable documentation template for the repository.

## Goal

Generate a semantic Markdown template file under `docs/templates/` that can be reused for future documentation tasks.

## Rules

- Create the template under `docs/templates/`.
- Use a semantic file name that reflects the template purpose.
- Keep the template concise, reusable, and easy to extend.
- Include placeholder sections only when they are useful for future reuse.
- Avoid inventing project-specific content that has not been defined yet.

## Template Design Guidance

- Structure the file in Markdown.
- Use headings, bullets, and examples when they clarify the intended usage.
- Make the expected sections explicit.
- Keep the template aligned with the repository documentation style.

## Expected Output

Return the template content ready to be saved as a Markdown file in `docs/templates/`.
