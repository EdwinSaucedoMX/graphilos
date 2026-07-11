# Design Principles

## Purpose

This document summarizes the implementation principles that should guide the project.

## Principles

- Use TypeScript for implementation.
- Use pure Object-Oriented Programming (OOP) as the absolute design paradigm. Do not implement functional/OOP hybrids in the core package.
- Apply SOLID principles consistently.
- Apply core OOP best practices, including encapsulation, abstraction, inheritance, and polymorphism where appropriate.
- Use design patterns when they solve a real problem and improve maintainability.
- Consider ACID principles when a feature involves persistence, transactions, or storage behavior.

## Testing and Dependency Constraints

- **Strict Testing**: Every task that introduces or modifies core logic MUST write or update its corresponding unit tests using Jest. No core change will be committed without passing automated test suites.
- **Zero Dependencies (Core)**: The core compilation library (Parser, AST, IR, Adapters) must have 0 external dependencies. External packages are allowed only in `devDependencies` for testing (Jest, ts-jest, types) and documentation.

## Architectural Preferences

- Prefer explicit dependencies over hidden coupling.
- Prefer small, focused modules over large multipurpose files.
- Prefer reusable abstractions over duplicated logic.
- Prefer semantic organization by scope or role.
- Keep the core headless and agnostic to the output layer.

## Decision Rule

- If a pattern, abstraction, or design choice does not improve clarity, maintainability, or extensibility, do not introduce it.
- If a feature requires a structural decision, document it before implementing it when possible.

## Notes

- These principles should be applied consistently across the repository.
- Project-specific exceptions should be documented explicitly before implementation.