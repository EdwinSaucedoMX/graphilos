import { Node } from './node';
import { Edge } from './edge';
import { ProgramASTNode, NodeASTNode, EdgeASTNode } from '../dsl/ast';

export class Graph {
	private readonly nodes: Map<string, Node> = new Map();
	private readonly edges: Edge[] = [];

	public static fromAST(program: ProgramASTNode): Graph {
		const graph = new Graph();
		for (const statement of program.statements) {
			if (statement instanceof NodeASTNode) {
				graph.addNode(new Node(statement.id, statement.label));
			} else if (statement instanceof EdgeASTNode) {
				graph.addEdge(new Edge(statement.fromId, statement.toId));
			}
		}
		return graph;
	}

	public addNode(node: Node): void {
		if (this.nodes.has(node.id)) {
			throw new Error(`Semantic Error: Duplicate node ID '${node.id}'`);
		}
		this.nodes.set(node.id, node);
	}

	public addEdge(edge: Edge): void {
		if (!this.nodes.has(edge.fromId)) {
			throw new Error(`Semantic Error: Edge connects from non-existent node '${edge.fromId}'`);
		}
		if (!this.nodes.has(edge.toId)) {
			throw new Error(`Semantic Error: Edge connects to non-existent node '${edge.toId}'`);
		}
		this.edges.push(edge);
	}

	public getNodes(): Node[] {
		return Array.from(this.nodes.values());
	}

	public getEdges(): Edge[] {
		return [...this.edges];
	}

	public getOutgoingNeighbors(nodeId: string): Node[] {
		if (!this.nodes.has(nodeId)) {
			throw new Error(`Domain Error: Node '${nodeId}' does not exist`);
		}
		const neighbors: Node[] = [];
		for (const edge of this.edges) {
			if (edge.fromId === nodeId) {
				const neighbor = this.nodes.get(edge.toId);
				if (neighbor) {
					neighbors.push(neighbor);
				}
			}
		}
		return neighbors;
	}

	public findRoots(): Node[] {
		const targetIds = new Set<string>();
		for (const edge of this.edges) {
			targetIds.add(edge.toId);
		}
		const roots: Node[] = [];
		for (const node of this.nodes.values()) {
			if (!targetIds.has(node.id)) {
				roots.push(node);
			}
		}
		return roots;
	}
}
