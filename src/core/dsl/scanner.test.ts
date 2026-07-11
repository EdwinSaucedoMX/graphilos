import { Scanner, TokenType } from './scanner';

describe('Scanner', () => {
	it('should scan an empty source string and return just EOF', () => {
		const scanner = new Scanner('');
		const tokens = scanner.scan();

		expect(tokens).toHaveLength(1);
		expect(tokens[0]?.type).toBe(TokenType.EOF);
		expect(tokens[0]?.line).toBe(1);
		expect(tokens[0]?.column).toBe(1);
	});

	it('should ignore whitespace and comments', () => {
		const source = `
			# This is a comment
			node # inline comment
		`;
		const scanner = new Scanner(source);
		const tokens = scanner.scan();

		// We expect: NODE, EOF
		expect(tokens).toHaveLength(2);
		expect(tokens[0]?.type).toBe(TokenType.NODE);
		expect(tokens[0]?.value).toBe('node');
		expect(tokens[1]?.type).toBe(TokenType.EOF);
	});

	it('should tokenize keywords, identifiers, arrows, and string literals correctly', () => {
		const source = 'node A "First Node"\nedge A -> B';
		const scanner = new Scanner(source);
		const tokens = scanner.scan();

		const expected = [
			{ type: TokenType.NODE, value: 'node', line: 1, column: 1 },
			{ type: TokenType.IDENTIFIER, value: 'A', line: 1, column: 6 },
			{ type: TokenType.STRING, value: 'First Node', line: 1, column: 8 },
			{ type: TokenType.EDGE, value: 'edge', line: 2, column: 1 },
			{ type: TokenType.IDENTIFIER, value: 'A', line: 2, column: 6 },
			{ type: TokenType.ARROW, value: '->', line: 2, column: 8 },
			{ type: TokenType.IDENTIFIER, value: 'B', line: 2, column: 11 },
			{ type: TokenType.EOF, value: '', line: 2, column: 12 },
		];

		expect(tokens).toHaveLength(expected.length);
		for (const [index, token] of tokens.entries()) {
			const exp = expected[index]!;
			expect(token.type).toBe(exp.type);
			expect(token.value).toBe(exp.value);
			expect(token.line).toBe(exp.line);
			expect(token.column).toBe(exp.column);
		}
	});

	it('should throw an error for unexpected characters', () => {
		const scanner = new Scanner('node A @');
		expect(() => scanner.scan()).toThrow('Lexical error: Unexpected character \'@\' at line 1, column 8');
	});

	it('should throw an error for an incomplete arrow', () => {
		const scanner = new Scanner('A - B');
		expect(() => scanner.scan()).toThrow('Lexical error: Unexpected character \'-\' at line 1, column 3');
	});

	it('should throw an error for an unterminated string literal', () => {
		const scanner = new Scanner('node A "Unterminated');
		expect(() => scanner.scan()).toThrow('Lexical error: Unterminated string literal starting at line 1, column 8');
	});
});
