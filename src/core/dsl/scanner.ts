export enum TokenType {
	NODE = 'NODE',
	EDGE = 'EDGE',
	ARROW = 'ARROW',
	IDENTIFIER = 'IDENTIFIER',
	STRING = 'STRING',
	EOF = 'EOF',
}

export class Token {
	constructor(
		public readonly type: TokenType,
		public readonly value: string,
		public readonly line: number,
		public readonly column: number,
	) {}
}

export class Scanner {
	private readonly source: string;
	private start: number = 0;
	private current: number = 0;
	private line: number = 1;
	private column: number = 1;

	constructor(source: string) {
		this.source = source;
	}

	public scan(): Token[] {
		const tokens: Token[] = [];
		while (!this.isAtEnd()) {
			this.start = this.current;
			const token = this.scanToken();
			if (token) {
				tokens.push(token);
			}
		}
		tokens.push(new Token(TokenType.EOF, '', this.line, this.column));
		return tokens;
	}

	private scanToken(): Token | null {
		const startColumn = this.column;
		const char = this.advance();

		switch (char) {
			case ' ':
			case '\r':
			case '\t':
				return null;
			case '\n':
				this.line += 1;
				this.column = 1;
				return null;
			case '#':
				// Comment support: scan until newline or EOF
				while (this.peek() !== '\n' && !this.isAtEnd()) {
					this.advance();
				}
				return null;
			case '-':
				if (this.match('>')) {
					return new Token(TokenType.ARROW, '->', this.line, startColumn);
				}
				throw new Error(`Lexical error: Unexpected character '-' at line ${this.line}, column ${startColumn}`);
			case '"':
				return this.scanString(startColumn);
			default:
				if (this.isAlpha(char)) {
					return this.scanIdentifierOrKeyword(startColumn);
				}
				throw new Error(`Lexical error: Unexpected character '${char}' at line ${this.line}, column ${startColumn}`);
		}
	}

	private advance(): string {
		const char = this.source[this.current];
		if (!char) {
			return '\0';
		}
		this.current += 1;
		this.column += 1;
		return char;
	}

	private match(expected: string): boolean {
		if (this.isAtEnd()) {
			return false;
		}
		if (this.source[this.current] !== expected) {
			return false;
		}
		this.current += 1;
		this.column += 1;
		return true;
	}

	private peek(): string {
		if (this.isAtEnd()) {
			return '\0';
		}
		return this.source[this.current] ?? '\0';
	}

	private scanString(startColumn: number): Token {
		const stringStartLine = this.line;
		while (this.peek() !== '"' && !this.isAtEnd()) {
			if (this.peek() === '\n') {
				this.line += 1;
				this.column = 1;
			}
			this.advance();
		}

		if (this.isAtEnd()) {
			throw new Error(`Lexical error: Unterminated string literal starting at line ${stringStartLine}, column ${startColumn}`);
		}

		// Advance past the closing quote
		this.advance();

		// Extract content between the double quotes
		const value = this.source.slice(this.start + 1, this.current - 1);
		return new Token(TokenType.STRING, value, stringStartLine, startColumn);
	}

	private scanIdentifierOrKeyword(startColumn: number): Token {
		while (this.isAlphaNumeric(this.peek())) {
			this.advance();
		}

		const value = this.source.slice(this.start, this.current);
		let type = TokenType.IDENTIFIER;

		if (value === 'node') {
			type = TokenType.NODE;
		} else if (value === 'edge') {
			type = TokenType.EDGE;
		}

		return new Token(type, value, this.line, startColumn);
	}

	private isAlpha(char: string): boolean {
		return (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z') || char === '_';
	}

	private isAlphaNumeric(char: string): boolean {
		return this.isAlpha(char) || (char >= '0' && char <= '9');
	}

	private isAtEnd(): boolean {
		return this.current >= this.source.length;
	}
}
