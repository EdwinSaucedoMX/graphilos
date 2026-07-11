# ProjectGraph Agent Guidelines

## Scope

These instructions apply to the entire repository.

Keep changes minimal, consistent with the current repository content, and avoid introducing assumptions that are not explicitly defined.

## Code Organization

- Organize code semantically by scope or role using collocation.
- Prefer grouped modules such as `config/helpers`, `config/constants`, or equivalent structures that keep related code close together.
- Keep modules focused and easy to distinguish by responsibility.
- Avoid scattering related files across unrelated folders when a clear semantic grouping exists.
- When the folder context already establishes the domain, prefer short semantic filenames such as `client`, `config`, `types`, and `index` instead of repeating the domain name in every file.

## Language and Paradigm

- Write all implementation code in TypeScript.
- Use OOP as the default design approach when it improves clarity and maintainability.
- Prefer encapsulation, composition, and clear class responsibilities.
- Apply design patterns when they are justified by the problem, such as Builder, Adapter, Factory, Strategy, or similar patterns.

## Design Principles

- Follow SOLID principles in all implementation work.
- Follow OOP best practices and the core pillars of object-oriented design.
- Follow strict pure Object-Oriented Programming (OOP) guidelines, avoiding hybrid functional paradigms in the core library, as detailed in docs/design-principles.md.
- Enforce strict test-driven development: every code change must have a corresponding Jest unit test as defined in docs/design-principles.md.
- When persistence, storage, or transactional behavior is involved, design with ACID principles in mind.
- Favor explicit, maintainable, and reusable abstractions over ad hoc solutions.

## Documentation Rules

- Keep the documentation in English to match the current repository language.
- Prefer clear, concise wording over speculative detail.
- Do not invent project behavior, APIs, or implementation details that have not been defined yet.
- When a topic is still pending definition, use a short placeholder instead of filling in incomplete information.
- Create new documentation files under `docs/`.
- Use semantic file names that reflect the document content and follow the repository conventions.
- Keep documentation organized by topic when more than one file is needed.
- Reusable templates live under `docs/templates/` and should be referenced from this file instead of duplicated here.

## Repository Files

- `README.md` is the public-facing project overview.
- `LICENSE` contains the MIT license for the repository.
- The active Azure DevOps project for tracking is `graphilos`.
- Technical, architectural, workflow, and implementation documentation belongs in `docs/`.
- Core documentation files:
	- `docs/code-organization.md`
	- `docs/architecture.md`
	- `docs/build-and-test.md`
	- `docs/contribution-workflow.md`
	- `docs/design-principles.md`
	- `docs/azure-devops-workflow.md`
	- Reusable Agent Skills belong under `.agents/skills/`.

## Workflow

- Make the smallest change needed to satisfy the request.
- Preserve the existing structure and tone of the documentation unless a change is explicitly requested.
- Update related documentation when a change affects project description or guidance.
- If a request depends on missing project rules or technical decisions, surface that dependency instead of guessing.
- When generating or editing code, keep the scope aligned with the requested area and preserve semantic grouping.
- Before closing or transitioning any work item, pause execution to allow the user to perform manual review.
- Always provide clear instructions on how the user can run and verify the changes manually.
- When creating temporary test/QA scripts, always include performance timing measurements (using native `console.time` / `console.timeEnd` or similar) to print the execution duration.
- Do not commit or persist temporary test/QA scripts; they must be deleted from the workspace when the user requests the final commit message.
- Commit messages must follow the template defined in `docs/templates/commit-message.md`.
- Reusable task-specific agent behavior should be captured as Skills under `.agents/skills/` rather than duplicated in chat instructions.

## Validation

- Check that new or updated text is internally consistent.
- Verify file names, paths, and references before finalizing a change.
- Prefer simple, reviewable edits while the project is still being defined.
- Validate that new files are placed in the correct folder and that their names match the intended content.

## Notes

- Additional technical details, architecture notes, build guidance, and test conventions should be documented under `docs/` using semantic filenames.