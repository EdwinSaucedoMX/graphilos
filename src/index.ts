import { Scanner } from './core/dsl/scanner';
import { Parser } from './core/dsl/parser';
import { Graph } from './core/model/graph';
import { Adapter } from './adapters/types';

export type { Adapter } from './adapters/types';
export { JSONAdapter } from './adapters/json';
export type { JSONAdapterOptions } from './adapters/json';
export { MermaidAdapter } from './adapters/mermaid';
export { Graph } from './core/model/graph';
export { Node } from './core/model/node';
export { Edge } from './core/model/edge';

export class GraphilosCompiler {
	public static compile(dsl: string, adapter: Adapter): string {
		const scanner = new Scanner(dsl);
		const tokens = scanner.scan();

		const parser = new Parser(tokens);
		const ast = parser.parse();

		const graph = Graph.fromAST(ast);

		return adapter.serialize(graph);
	}
}