import { GraphilosCompiler, JSONAdapter, MermaidAdapter } from './index';

describe('GraphilosCompiler Integration', () => {
	const validDsl = `
		# Sample DSL
		node A "Node A"
		node B "Node B"
		edge A -> B
	`;

	it('should compile valid DSL into flat JSON successfully', () => {
		const result = GraphilosCompiler.compile(validDsl, new JSONAdapter({ recursive: false }));
		const parsed = JSON.parse(result);

		expect(parsed).toEqual({
			nodes: [
				{ id: 'A', label: 'Node A' },
				{ id: 'B', label: 'Node B' },
			],
			edges: [
				{ from: 'A', to: 'B' },
			],
		});
	});

	it('should compile valid DSL into recursive JSON successfully', () => {
		const result = GraphilosCompiler.compile(validDsl, new JSONAdapter({ recursive: true }));
		const parsed = JSON.parse(result);

		expect(parsed).toEqual([
			{
				id: 'A',
				label: 'Node A',
				children: [
					{ id: 'B', label: 'Node B', children: [] },
				],
			},
		]);
	});

	it('should compile valid DSL into Mermaid markup successfully', () => {
		const result = GraphilosCompiler.compile(validDsl, new MermaidAdapter());

		expect(result).toBe(
			'graph TD\n' +
			'  A["Node A"]\n' +
			'  B["Node B"]\n' +
			'  A --> B'
		);
	});

	describe('Error Propagation', () => {
		it('should propagate lexical errors from Scanner', () => {
			const invalidLexicalDsl = 'node A "Unterminated string';
			expect(() => GraphilosCompiler.compile(invalidLexicalDsl, new JSONAdapter())).toThrow(
				'Lexical error: Unterminated string literal'
			);
		});

		it('should propagate syntax errors from Parser', () => {
			const invalidSyntaxDsl = 'node A';
			expect(() => GraphilosCompiler.compile(invalidSyntaxDsl, new JSONAdapter())).toThrow(
				'Syntax error: Expected string literal for node label'
			);
		});

		it('should propagate semantic errors from Graph IR', () => {
			const invalidSemanticDsl = `
				node A "Node A"
				node A "Duplicate"
			`;
			expect(() => GraphilosCompiler.compile(invalidSemanticDsl, new JSONAdapter())).toThrow(
				"Semantic Error: Duplicate node ID 'A'"
			);
		});
	});
});
