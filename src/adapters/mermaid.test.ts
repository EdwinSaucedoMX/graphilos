import { MermaidAdapter } from './mermaid';
import { Graph } from '../core/model/graph';
import { Node } from '../core/model/node';
import { Edge } from '../core/model/edge';

describe('MermaidAdapter', () => {
	let graph: Graph;
	let adapter: MermaidAdapter;

	beforeEach(() => {
		graph = new Graph();
		adapter = new MermaidAdapter();
	});

	it('should serialize an empty graph', () => {
		const output = adapter.serialize(graph);
		expect(output).toBe('graph TD');
	});

	it('should serialize a standard graph with nodes and connections', () => {
		graph.addNode(new Node('A', 'Node A'));
		graph.addNode(new Node('B', 'Node B'));
		graph.addEdge(new Edge('A', 'B'));

		const output = adapter.serialize(graph);

		expect(output).toBe(
			'graph TD\n' +
			'  A["Node A"]\n' +
			'  B["Node B"]\n' +
			'  A --> B'
		);
	});

	it('should represent orphan nodes in the output', () => {
		graph.addNode(new Node('A', 'Node A'));
		graph.addNode(new Node('B', 'Node B'));
		graph.addNode(new Node('O', 'Orphan Node'));
		graph.addEdge(new Edge('A', 'B'));

		const output = adapter.serialize(graph);

		expect(output).toBe(
			'graph TD\n' +
			'  A["Node A"]\n' +
			'  B["Node B"]\n' +
			'  O["Orphan Node"]\n' +
			'  A --> B'
		);
	});

	it('should escape double quotes in node labels to prevent syntax breakages', () => {
		graph.addNode(new Node('A', 'Label with "quotes" inside'));
		const output = adapter.serialize(graph);

		expect(output).toBe(
			'graph TD\n' +
			'  A["Label with \\"quotes\\" inside"]'
		);
	});
});
