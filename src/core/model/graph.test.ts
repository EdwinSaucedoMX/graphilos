import { Graph } from './graph';
import { Node } from './node';
import { Edge } from './edge';
import { ProgramASTNode, NodeASTNode, EdgeASTNode } from '../dsl/ast';

describe('Graph Aggregate Domain Model', () => {
	describe('Manual Construction', () => {
		it('should create an empty Graph', () => {
			const graph = new Graph();
			expect(graph.getNodes()).toHaveLength(0);
			expect(graph.getEdges()).toHaveLength(0);
		});

		it('should add valid nodes and edges', () => {
			const graph = new Graph();
			const nodeA = new Node('A', 'Node A');
			const nodeB = new Node('B', 'Node B');
			const edge = new Edge('A', 'B');

			graph.addNode(nodeA);
			graph.addNode(nodeB);
			graph.addEdge(edge);

			expect(graph.getNodes()).toHaveLength(2);
			expect(graph.getEdges()).toHaveLength(1);
			expect(graph.getOutgoingNeighbors('A')).toEqual([nodeB]);
		});

		it('should throw an error when adding duplicate node IDs', () => {
			const graph = new Graph();
			const node1 = new Node('A', 'Node 1');
			const node2 = new Node('A', 'Node 2');

			graph.addNode(node1);
			expect(() => graph.addNode(node2)).toThrow("Semantic Error: Duplicate node ID 'A'");
		});

		it('should throw an error when adding edges with missing node references', () => {
			const graph = new Graph();
			const nodeA = new Node('A', 'Node A');
			graph.addNode(nodeA);

			expect(() => graph.addEdge(new Edge('A', 'B'))).toThrow(
				"Semantic Error: Edge connects to non-existent node 'B'",
			);
			expect(() => graph.addEdge(new Edge('B', 'A'))).toThrow(
				"Semantic Error: Edge connects from non-existent node 'B'",
			);
		});
	});

	describe('Factory fromAST Construction', () => {
		it('should construct a valid Graph from a ProgramASTNode', () => {
			const ast = new ProgramASTNode([
				new NodeASTNode('A', 'Label A'),
				new NodeASTNode('B', 'Label B'),
				new EdgeASTNode('A', 'B'),
			]);

			const graph = Graph.fromAST(ast);

			expect(graph.getNodes()).toHaveLength(2);
			expect(graph.getEdges()).toHaveLength(1);
			expect(graph.getNodes()[0]?.id).toBe('A');
			expect(graph.getNodes()[1]?.id).toBe('B');
			expect(graph.getEdges()[0]?.fromId).toBe('A');
			expect(graph.getEdges()[0]?.toId).toBe('B');
		});

		it('should propagate duplicate ID errors from AST translation', () => {
			const ast = new ProgramASTNode([
				new NodeASTNode('A', 'Label A'),
				new NodeASTNode('A', 'Label A duplicate'),
			]);

			expect(() => Graph.fromAST(ast)).toThrow("Semantic Error: Duplicate node ID 'A'");
		});

		it('should propagate reference errors from AST translation', () => {
			const ast = new ProgramASTNode([
				new NodeASTNode('A', 'Label A'),
				new EdgeASTNode('A', 'B'), // B does not exist
			]);

			expect(() => Graph.fromAST(ast)).toThrow("Semantic Error: Edge connects to non-existent node 'B'");
		});
	});

	describe('Graph Queries', () => {
		it('should find root nodes correctly', () => {
			const graph = new Graph();
			const nodeA = new Node('A', 'Node A');
			const nodeB = new Node('B', 'Node B');
			const nodeC = new Node('C', 'Node C');

			graph.addNode(nodeA);
			graph.addNode(nodeB);
			graph.addNode(nodeC);

			graph.addEdge(new Edge('A', 'B'));
			graph.addEdge(new Edge('C', 'B'));

			// A and C have 0 incoming edges, B has two incoming edges (A and C)
			const roots = graph.findRoots();
			expect(roots).toHaveLength(2);
			expect(roots.map((r) => r.id).sort()).toEqual(['A', 'C']);
		});

		it('should return empty roots in a cyclic graph with no absolute source', () => {
			const graph = new Graph();
			const nodeA = new Node('A', 'Node A');
			const nodeB = new Node('B', 'Node B');

			graph.addNode(nodeA);
			graph.addNode(nodeB);

			graph.addEdge(new Edge('A', 'B'));
			graph.addEdge(new Edge('B', 'A'));

			expect(graph.findRoots()).toHaveLength(0);
		});
	});
});
