import { NodeASTNode, EdgeASTNode, ProgramASTNode } from './ast';

describe('AST Nodes', () => {
	describe('NodeASTNode', () => {
		it('should create a valid NodeASTNode instance', () => {
			const node = new NodeASTNode('A', 'Label A');
			expect(node.id).toBe('A');
			expect(node.label).toBe('Label A');
		});

		it('should throw an error if the node ID is empty', () => {
			expect(() => new NodeASTNode('', 'Label A')).toThrow('AST Error: Node ID cannot be empty');
			expect(() => new NodeASTNode('   ', 'Label A')).toThrow('AST Error: Node ID cannot be empty');
		});
	});

	describe('EdgeASTNode', () => {
		it('should create a valid EdgeASTNode instance', () => {
			const edge = new EdgeASTNode('A', 'B');
			expect(edge.fromId).toBe('A');
			expect(edge.toId).toBe('B');
		});

		it('should throw an error if the source or target ID is empty', () => {
			expect(() => new EdgeASTNode('', 'B')).toThrow('AST Error: Edge source ID cannot be empty');
			expect(() => new EdgeASTNode('A', '')).toThrow('AST Error: Edge target ID cannot be empty');
		});
	});

	describe('ProgramASTNode', () => {
		it('should hold statements successfully', () => {
			const nodeA = new NodeASTNode('A', 'Label A');
			const nodeB = new NodeASTNode('B', 'Label B');
			const edgeAB = new EdgeASTNode('A', 'B');

			const program = new ProgramASTNode([nodeA, nodeB, edgeAB]);

			expect(program.statements).toHaveLength(3);
			expect(program.statements[0]).toBe(nodeA);
			expect(program.statements[1]).toBe(nodeB);
			expect(program.statements[2]).toBe(edgeAB);
		});
	});
});
