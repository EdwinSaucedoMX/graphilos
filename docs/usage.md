# Graphilos API Usage Guide

Graphilos is a headless, DSL-driven compiler engine designed to parse keyword-based graph descriptions and serialize them into structured data formats or visualization markups.

This document describes how to install, import, and programmatically interact with the Graphilos library in JavaScript and TypeScript.

---

## Installation

Install the package from your repository registry:

```bash
pnpm add graphilos
```

---

## Core Pipeline Orchestration

The library is designed around the **Facade Pattern**. The primary entry point is the `GraphilosCompiler` class, which automates the entire compilation pipeline:

1. **Scanning**: Lexical analysis of custom DSL code into Tokens.
2. **Parsing**: Syntactic analysis of Tokens into an Abstract Syntax Tree (AST).
3. **Graph Construction**: Semantic translation from AST to Domain entities with validation checks.
4. **Serialization**: Formatting the Graph IR via polymorphic Adapters (Strategy Pattern).

### Basic Usage Example

```typescript
import { GraphilosCompiler, JSONAdapter } from 'graphilos';

const dsl = `
  # Define nodes
  node A "API Gateway"
  node B "Authentication Service"

  # Define relationships
  edge A -> B
`;

// Compile to flat JSON
const jsonOutput = GraphilosCompiler.compile(dsl, new JSONAdapter());
console.log(jsonOutput);
```

---

## Serialization Adapters

Graphilos supports multiple export formats through the **Strategy Pattern**. You pass the desired adapter instance to `GraphilosCompiler.compile()`.

### 1. `JSONAdapter` (Flat Output)

By default (or when passing `{ recursive: false }` to the constructor), the adapter produces a flat JSON structure listing all unique nodes and directed edges.

#### Example Code
```typescript
import { GraphilosCompiler, JSONAdapter } from 'graphilos';

const adapter = new JSONAdapter({ recursive: false });
const output = GraphilosCompiler.compile(dsl, adapter);
```

#### Output Structure
```json
{
  "nodes": [
    { "id": "A", "label": "API Gateway" },
    { "id": "B", "label": "Authentication Service" }
  ],
  "edges": [
    { "from": "A", "to": "B" }
  ]
}
```

### 2. `JSONAdapter` (Recursive/Hierarchical Output)

By passing `{ recursive: true }` to the constructor, the adapter outputs a nested tree structure where child nodes are recursively resolved under the `children` array.

#### Cycle & Memory Protection
To prevent infinite loops and call stack overflows in cyclic graphs, the adapter implements a **Visited Set** tracking algorithm:
* **First Encounter**: The first time a node is visited, it is fully expanded with its label and its child nodes nested recursively.
* **Subsequent Encounters**: If a node is visited again (due to a cycle or because it has multiple parents), it is represented as a lightweight reference stub: `{ "id": "NodeID", "ref": true }`.
* **Completeness**: A double-pass traversal ensures that disconnected components or orphan cycles are also fully serialized.
* **Performance**: This ensures the serialization runs in optimal $O(V + E)$ time complexity and consumes strictly $O(V)$ space.

#### Example Code
```typescript
import { GraphilosCompiler, JSONAdapter } from 'graphilos';

const adapter = new JSONAdapter({ recursive: true });
const output = GraphilosCompiler.compile(dsl, adapter);
```

#### Output Structure
```json
[
  {
    "id": "A",
    "label": "API Gateway",
    "children": [
      {
        "id": "B",
        "label": "Authentication Service",
        "children": []
      }
    ]
  }
]
```

### 3. `MermaidAdapter`

The `MermaidAdapter` serializes the graph into a valid Mermaid.js flowchart string (`graph TD`). Double quotes inside node labels are escaped automatically to prevent syntax errors.

#### Example Code
```typescript
import { GraphilosCompiler, MermaidAdapter } from 'graphilos';

const adapter = new MermaidAdapter();
const output = GraphilosCompiler.compile(dsl, adapter);
```

#### Output Structure
```text
graph TD
  A["API Gateway"]
  B["Authentication Service"]
  A --> B
```

---

## Error Handling

Graphilos raises detailed exceptions during compilation to help pinpoint issues in input scripts.

### Exception Types

| Phase | Exception Condition | Example Message |
| :--- | :--- | :--- |
| **Lexical** | Unexpected characters, unterminated strings | `Lexical error: Unterminated string literal starting at line 1, column 5` |
| **Syntactic** | Missing IDs, missing arrow `->` on edges | `Syntax error: Expected '->' after source node identifier at line 2, column 8` |
| **Semantic** | Duplicate Node IDs, dangling edge references | `Semantic Error: Edge connects to non-existent node 'B'` |

### Handling Exceptions in Code

```typescript
import { GraphilosCompiler, JSONAdapter } from 'graphilos';

try {
	const result = GraphilosCompiler.compile(badDsl, new JSONAdapter());
} catch (error) {
	console.error("Compilation error:", error.message);
}
```

---

## Domain Model API

If you need to query or traverse the graph programmatically without serialization, you can access the intermediate representation (IR) models directly.

### Node & Edge Entities
* **`Node`**: Encapsulates a read-only node representation.
  * `id: string`
  * `label: string`
* **`Edge`**: Encapsulates a read-only directed relationship.
  * `fromId: string`
  * `toId: string`

### Graph Aggregate
* **`Graph`**: Combines nodes and edges and exposes query methods.
  * `public static fromAST(program: ProgramASTNode): Graph`: Factory builder.
  * `public getNodes(): Node[]`: Get all nodes.
  * `public getEdges(): Edge[]`: Get all edges.
  * `public getOutgoingNeighbors(nodeId: string): Node[]`: Get children of a node.
  * `public findRoots(): Node[]`: Find root nodes (nodes with 0 incoming edges).
