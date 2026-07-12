import { Adapter } from './types';
import { Graph } from '../core/model/graph';
import { Node } from '../core/model/node';

export interface JSONAdapterOptions {
	recursive?: boolean;
}

export class JSONAdapter implements Adapter {
	constructor(private readonly options: JSONAdapterOptions = {}) {}

	public serialize(graph: Graph): string {
		if (this.options.recursive) {
			return this.serializeRecursive(graph);
		}
		return this.serializeFlat(graph);
	}

	private serializeFlat(graph: Graph): string {
		const result = {
			nodes: graph.getNodes().map((n) => ({ id: n.id, label: n.label })),
			edges: graph.getEdges().map((e) => ({ from: e.fromId, to: e.toId })),
		};
		return JSON.stringify(result, null, 2);
	}

	private serializeRecursive(graph: Graph): string {
		const visited = new Set<string>();
		const result: any[] = [];

		// 1. Process absolute roots first to preserve natural hierarchy
		const roots = graph.findRoots();
		for (const root of roots) {
			if (!visited.has(root.id)) {
				result.push(this.buildNodeTree(root, graph, visited));
			}
		}

		// 2. Process any remaining unvisited nodes (e.g. isolated cyclic components or disconnected subgraphs)
		for (const node of graph.getNodes()) {
			if (!visited.has(node.id)) {
				result.push(this.buildNodeTree(node, graph, visited));
			}
		}

		return JSON.stringify(result, null, 2);
	}

	private buildNodeTree(node: Node, graph: Graph, visited: Set<string>): any {
		if (visited.has(node.id)) {
			return { id: node.id, ref: true };
		}

		visited.add(node.id);

		const childrenNodes = graph.getOutgoingNeighbors(node.id);
		const childrenTrees = childrenNodes.map((child) => this.buildNodeTree(child, graph, visited));

		return {
			id: node.id,
			label: node.label,
			children: childrenTrees,
		};
	}
}
