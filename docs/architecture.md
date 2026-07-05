# Architecture

## Purpose

This document describes the intended high-level architecture of ProjectGraph.

## Core Direction

- The project is a headless and agnostic TypeScript library.
- The system should represent diagram information as structured data rather than as a UI-specific implementation.
- The architecture should support multiple diagram domains through a shared internal model.

## Main Layers

- `DSL`: input syntax used to describe nodes, relationships, and groups.
- `Parser`: transforms the DSL into a structured syntactic representation.
- `AST`: represents the parsed structure of the DSL input.
- `IR`: normalizes the structure into a reusable intermediate representation.
- `Adapters`: convert the internal model into other formats or consumers when needed.

## Architectural Principles

- Keep the core headless.
- Preserve separation between syntax, semantics, and output formats.
- Prefer reusable abstractions over diagram-specific shortcuts.
- Keep the internal model agnostic enough to support different diagram categories.
- Use design patterns when they genuinely improve clarity or extensibility.

## OOP and Design

- Use OOP as the default design approach when it improves maintainability.
- Favor encapsulation, composition, and clear responsibilities.
- Apply SOLID principles across the implementation.
- Consider ACID principles when persistence, storage, or transactions are involved.

## Expected Evolution

- The architecture should remain modular so that parser, model, validation, and adapters can evolve independently.
- New diagram types should extend the model without forcing unrelated changes in the core.

## Notes

- Implementation details should remain aligned with the repository-wide guidance in `AGENTS.md`.
- Technical decisions that affect the core model should be documented before implementation whenever possible.