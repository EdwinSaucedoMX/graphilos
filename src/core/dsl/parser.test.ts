import { Scanner } from './scanner';
import { Parser } from './parser';
import { NodeASTNode, EdgeASTNode, ProgramASTNode } from './ast';

describe('Parser', () => {
	it('should parse an empty source into an empty ProgramASTNode', () => {
		const tokens = new Scanner('').scan();
		const parser = new Parser(tokens);
		const ast = parser.parse();

		expect(ast).toBeInstanceOf(ProgramASTNode);
		expect(ast.statements).toHaveLength(0);
	});

	it('should parse node and edge declarations correctly', () => {
		const source = `
			node A "Node A"
			node B "Node B"
			edge A -> B
		`;
		const tokens = new Scanner(source).scan();
		const parser = new Parser(tokens);
		const ast = parser.parse();

		expect(ast.statements).toHaveLength(3);

		const stmt1 = ast.statements[0] as NodeASTNode;
		expect(stmt1).toBeInstanceOf(NodeASTNode);
		expect(stmt1.id).toBe('A');
		expect(stmt1.label).toBe('Node A');

		const stmt2 = ast.statements[1] as NodeASTNode;
		expect(stmt2).toBeInstanceOf(NodeASTNode);
		expect(stmt2.id).toBe('B');
		expect(stmt2.label).toBe('Node B');

		const stmt3 = ast.statements[2] as EdgeASTNode;
		expect(stmt3).toBeInstanceOf(EdgeASTNode);
		expect(stmt3.fromId).toBe('A');
		expect(stmt3.toId).toBe('B');
	});

	describe('Syntax Error Handling', () => {
		it('should throw error when node identifier is missing', () => {
			const tokens = new Scanner('node "Node without ID"').scan();
			const parser = new Parser(tokens);

			expect(() => parser.parse()).toThrow(
				"Syntax error: Expected node identifier after 'node' at line 1, column 6 (got 'Node without ID')",
			);
		});

		it('should throw error when node label is missing', () => {
			const tokens = new Scanner('node A').scan();
			const parser = new Parser(tokens);

			expect(() => parser.parse()).toThrow(
				"Syntax error: Expected string literal for node label at line 1, column 7 (got 'EOF')",
			);
		});

		it('should throw error when source node is missing on edge', () => {
			const tokens = new Scanner('edge -> B').scan();
			const parser = new Parser(tokens);

			expect(() => parser.parse()).toThrow(
				"Syntax error: Expected source node identifier after 'edge' at line 1, column 6 (got '->')",
			);
		});

		it('should throw error when arrow is missing on edge', () => {
			const tokens = new Scanner('edge A B').scan();
			const parser = new Parser(tokens);

			expect(() => parser.parse()).toThrow(
				"Syntax error: Expected '->' after source node identifier at line 1, column 8 (got 'B')",
			);
		});

		it('should throw error when target node is missing on edge', () => {
			const tokens = new Scanner('edge A ->').scan();
			const parser = new Parser(tokens);

			expect(() => parser.parse()).toThrow(
				"Syntax error: Expected target node identifier after '->' at line 1, column 10 (got 'EOF')",
			);
		});

		it('should throw error when an unexpected statement starts', () => {
			const tokens = new Scanner('unknown A').scan();
			const parser = new Parser(tokens);

			expect(() => parser.parse()).toThrow(
				"Syntax error: Unexpected token 'unknown' at line 1, column 1",
			);
		});
	});
});
