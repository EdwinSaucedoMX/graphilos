---
name: commit-message
description: Create semantic commit messages using the repository commit template, with a required type-scope title and Markdown body sections for Summary, Changes, Scope, Impact, and Important Notes.
user-invocable: true
---

# Commit Message Skill

Use this skill when the user asks to write, refine, or validate a commit message for this repository.

## Goal

Produce commit messages that follow the repository template and remain consistent with the documented workflow.

## Required Format

- Use the title format: `[type](scope): Title`
- Write the body in Markdown
- Include the following sections:
  - Summary
  - Changes
  - Scope
  - Impact
  - Important Notes

## Guidance

- Keep the title concise and specific.
- Use the commit body to explain the change clearly and in human-readable language.
- Use bullet lists, subheadings, or tables only when they add clarity.
- Keep the scope aligned with the actual files or modules affected.
- Highlight impact clearly when the change affects behavior, documentation, or workflow.

## Expected Output

Return a ready-to-use commit message in Markdown.
