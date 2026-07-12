import { JSONAdapter } from './json';
import { Graph } from '../core/model/graph';
import { Node } from '../core/model/node';
import { Edge } from '../core/model/edge';

describe('JSONAdapter', () => {
	let graph: Graph;

	beforeEach(() => {
		graph = new Graph();
	});

	describe('Flat Mode (recursive: false / default)', () => {
		it('should serialize an empty graph', () => {
			const adapter = new JSONAdapter();
			const output = JSON.parse(adapter.serialize(graph));

			expect(output.nodes).toHaveLength(0);
			expect(output.edges).toHaveLength(0);
		});

		it('should serialize nodes and edges in a flat structure', () => {
			const adapter = new JSONAdapter({ recursive: false });
			graph.addNode(new Node('A', 'Node A'));
			graph.addNode(new Node('B', 'Node B'));
			graph.addEdge(new Edge('A', 'B'));

			const output = JSON.parse(adapter.serialize(graph));

			expect(output).toEqual({
				nodes: [
					{ id: 'A', label: 'Node A' },
					{ id: 'B', label: 'Node B' },
				],
				edges: [
					{ from: 'A', to: 'B' },
				],
			});
		});
	});

	describe('Recursive Mode (recursive: true)', () => {
		it('should serialize a simple tree structure recursively', () => {
			const adapter = new JSONAdapter({ recursive: true });
			graph.addNode(new Node('A', 'Node A'));
			graph.addNode(new Node('B', 'Node B'));
			graph.addNode(new Node('C', 'Node C'));
			graph.addEdge(new Edge('A', 'B'));
			graph.addEdge(new Edge('A', 'C'));

			const output = JSON.parse(adapter.serialize(graph));

			expect(output).toEqual([
				{
					id: 'A',
					label: 'Node A',
					children: [
						{ id: 'B', label: 'Node B', children: [] },
						{ id: 'C', label: 'Node C', children: [] },
					],
				},
			]);
		});

		it('should serialize cycles by outputting ref stubs to prevent stack overflow', () => {
			const adapter = new JSONAdapter({ recursive: true });
			graph.addNode(new Node('A', 'Node A'));
			graph.addNode(new Node('B', 'Node B'));
			graph.addEdge(new Edge('A', 'B'));
			graph.addEdge(new Edge('B', 'A')); // Cycle!

			const output = JSON.parse(adapter.serialize(graph));

			expect(output).toEqual([
				{
					id: 'A',
					label: 'Node A',
					children: [
						{
							id: 'B',
							label: 'Node B',
							children: [
								{ id: 'A', ref: true },
							],
						},
					],
				},
			]);
		});

		it('should serialize nodes with multiple parents by expanding once and referencing in subsequent paths', () => {
			const adapter = new JSONAdapter({ recursive: true });
			graph.addNode(new Node('A', 'Node A'));
			graph.addNode(new Node('B', 'Node B'));
			graph.addNode(new Node('C', 'Node C'));
			graph.addEdge(new Edge('A', 'C'));
			graph.addEdge(new Edge('B', 'C')); // C has two parents: A and B

			const output = JSON.parse(adapter.serialize(graph));

			expect(output).toEqual([
				{
					id: 'A',
					label: 'Node A',
					children: [
						{ id: 'C', label: 'Node C', children: [] },
					],
				},
				{
					id: 'B',
					label: 'Node B',
					children: [
						{ id: 'C', ref: true },
					],
				},
			]);
		});

		it('should serialize disconnected or cyclic components without absolute roots', () => {
			const adapter = new JSONAdapter({ recursive: true });
			// Root component
			graph.addNode(new Node('R', 'Root'));
			
			// Disconnected cycle (no roots in this component)
			graph.addNode(new Node('X', 'Node X'));
			graph.addNode(new Node('Y', 'Node Y'));
			graph.addEdge(new Edge('X', 'Y'));
			graph.addEdge(new Edge('Y', 'X'));

			const output = JSON.parse(adapter.serialize(graph));

			expect(output).toEqual([
				{
					id: 'R',
					label: 'Root',
					children: []
				},
				{
					id: 'X',
					label: 'Node X',
					children: [
						{
							id: 'Y',
							label: 'Node Y',
							children: [
								{ id: 'X', ref: true }
							]
						}
					]
				}
			]);
		});
	});
});
