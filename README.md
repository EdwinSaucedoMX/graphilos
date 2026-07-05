# ProjectGraph

[![Status](https://img.shields.io/badge/status-under%20development-orange)](https://img.shields.io/)
[![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6)](https://www.typescriptlang.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-brightgreen)](LICENSE)

ProjectGraph is a headless and agnostic library for JavaScript and TypeScript, designed to generate diagrams from a custom DSL and turn them into data structures ready for validation, transformation, and rendering across different environments.

## Features

- Headless: the core does not depend on any user interface or visual framework.
- Domain-agnostic: it can adapt to different kinds of diagrams and visual models.
- Custom DSL: it allows nodes, relationships, and groupings to be described through a declarative syntax.
- Graph-based model: it supports nodes, edges, groups, and future semantic extensions.
- Built for JavaScript and TypeScript: designed to fit naturally into modern development ecosystems.

## Project Status

ProjectGraph is in an early design and documentation phase. At this stage, the DSL syntax, the base intermediate representation model, and the overall library architecture are being defined.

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

## Azure DevOps Connection

ProjectGraph uses Azure DevOps as supporting planning and tracking tooling for the repository, separate from the core diagram-generation library.

The repository is configured to read Azure DevOps connection values from the local `.env` file through a runtime helper. The skill or chat layer should never print or expose secret values. The expected variables are:

- `AZDO_ORG_URL`
- `AZDO_PROJECT`
- `AZDO_PAT`
- `AZDO_API_VERSION`

Optional planning defaults can also be provided:

- `AZDO_DEFAULT_AREA_PATH`
- `AZDO_DEFAULT_ITERATION_PATH`
- `AZDO_DEFAULT_ASSIGNEE`

Supported work item types for this workflow are:

- Epics
- Features
- User Stories
- Tasks
- Bugs

The workflow supports create, read, update, query, comment, and state transition operations. Deletion is intentionally excluded; when a resource should no longer be used, prefer closing, resolving, or marking it inactive instead.

The recommended implementation keeps the secret handling inside the local runtime layer, so the model only receives sanitized results and never the raw PAT or environment values.

## Installation

> This section will be completed once the package is published or the official installation flow is defined.

```bash
npm install projectgraph
```

```ts
import { ProjectGraph } from "projectgraph";
```

## Usage Example

> This section will be completed once the DSL syntax has been defined.

```ts
// Example to be defined
```

## Roadmap

- Define the initial DSL syntax.
- Design the base model for nodes, edges, and groups.
- Implement the parser and validation layer.
- Generate the initial IR.
- Prepare the first exporter or adapter.

## Contributing

> This section will describe the contribution guidelines once the project workflows, code standards, and review process are defined.

1. Fork the repository or create a working branch.
2. Make changes following the project conventions.
3. Add or update tests when applicable.
4. Open a pull request with a clear description of the changes.

## License

This project is distributed under the MIT License. See the `LICENSE` file for more details.