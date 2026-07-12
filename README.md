# Graphilos

[![Status](https://img.shields.io/badge/status-under%20development-orange)](https://img.shields.io/)
[![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6)](https://www.typescriptlang.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-brightgreen)](LICENSE)

Graphilos is a headless and agnostic library for JavaScript and TypeScript, designed to generate diagrams from a custom DSL and turn them into data structures ready for validation, transformation, and rendering across different environments.

## Features

- Headless: the core does not depend on any user interface or visual framework.
- Domain-agnostic: it can adapt to different kinds of diagrams and visual models.
- Custom DSL: it allows nodes, relationships, and groupings to be described through a declarative syntax.
- Graph-based model: it supports nodes, edges, groups, and future semantic extensions.
- Built for JavaScript and TypeScript: designed to fit naturally into modern development ecosystems.

## Project Status

Graphilos has successfully completed **Milestone 1 (Core Compiler Engine MVP)**. The library is fully functional, type-safe, and ready to compile custom DSL scripts into flat/recursive JSON structures and Mermaid.js diagrams.

## Architecture

> This section will describe the overall project structure, its main modules, and the relationship between the parser, AST, IR, and the possible adapters or exporters.

- `Core`: responsible for parsing, validation, and internal transformation.
- `DSL`: defines the input syntax used to describe nodes, relationships, and groups.
- `AST`: represents the syntactic structure of the input text.
- `IR`: contains the normalized intermediate representation for consumption.
- `Adapters`: exporters or integrations for different environments or visualizers.

## Technologies

> This section will list the main technologies used in the project once they are fully defined.

- TypeScript
- Node.js
- Parsing and validation tools to be defined
- Additional frameworks or libraries to be defined

## Installation

> This section will be completed once the package is published or the official installation flow is defined.

```bash
pnpm add graphilos
```

```ts
import { Graphilos } from "graphilos";
```

## Usage Example

Graphilos allows you to compile DSL graph definitions into flat or recursive JSON, as well as Mermaid.js flowchart code:

```typescript
import { GraphilosCompiler, JSONAdapter, MermaidAdapter } from "graphilos";

const dsl = `
  node A "API Gateway"
  node B "Auth Service"
  edge A -> B
`;

// Compile to flat JSON
const jsonOutput = GraphilosCompiler.compile(dsl, new JSONAdapter());

// Compile to Mermaid.js Flowchart
const mermaidMarkup = GraphilosCompiler.compile(dsl, new MermaidAdapter());
```

For more details on serialization options (such as cycle-safe hierarchical trees), programmatic domain queries, and exception handling, see the full [API Usage Guide](docs/usage.md).

## Roadmap

### Milestone 1: Core Engine MVP (Completed)
- [x] Define initial keyword-based DSL syntax
- [x] Design base domain model for nodes and edges
- [x] Implement token scanner and recursive-descent parser
- [x] Generate validated intermediate representation (IR) with semantic checks (duplicate IDs, dangling edges)
- [x] Build Flat & Recursive JSON adapters (with cycle-breaker) and Mermaid.js exporter

### Milestone 2: Extended Semantic Features (Planned)
- [ ] Support node grouping and nesting representation inside the DSL, AST, and IR
- [ ] Support metadata/styling attributes on nodes and edges (labels, shapes, colors)
- [ ] Build a validation engine rule config (e.g. cycle detection toggles)

### Milestone 3: Tooling & Integrations (Future)
- [ ] Create official CLI utility runner
- [ ] Develop official visual React/Vite renderer integration package

## Contributing

> This section will describe the contribution guidelines once the project workflows, code standards, and review process are defined.

1. Fork the repository or create a working branch.
2. Make changes following the project conventions.
3. Add or update tests when applicable.
4. Open a pull request with a clear description of the changes.

## License

This project is distributed under the MIT License. See the `LICENSE` file for more details.