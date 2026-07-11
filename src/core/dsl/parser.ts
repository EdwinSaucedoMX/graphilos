import { Token, TokenType } from './scanner';
import { ASTNode, NodeASTNode, EdgeASTNode, ProgramASTNode } from './ast';

export class Parser {
	private current: number = 0;

	constructor(private readonly tokens: Token[]) {}

	public parse(): ProgramASTNode {
		const statements: ASTNode[] = [];
		while (!this.isAtEnd()) {
			const stmt = this.statement();
			if (stmt) {
				statements.push(stmt);
			}
		}
		return new ProgramASTNode(statements);
	}

	private statement(): ASTNode {
		if (this.match(TokenType.NODE)) {
			return this.nodeDeclaration();
		}
		if (this.match(TokenType.EDGE)) {
			return this.edgeDeclaration();
		}

		const token = this.peek();
		throw new Error(
			`Syntax error: Unexpected token '${token.value || token.type}' at line ${token.line}, column ${token.column}`,
		);
	}

	private nodeDeclaration(): NodeASTNode {
		const idToken = this.consume(TokenType.IDENTIFIER, "Expected node identifier after 'node'");
		const labelToken = this.consume(TokenType.STRING, 'Expected string literal for node label');
		return new NodeASTNode(idToken.value, labelToken.value);
	}

	private edgeDeclaration(): EdgeASTNode {
		const fromToken = this.consume(TokenType.IDENTIFIER, "Expected source node identifier after 'edge'");
		this.consume(TokenType.ARROW, "Expected '->' after source node identifier");
		const toToken = this.consume(TokenType.IDENTIFIER, "Expected target node identifier after '->'");
		return new EdgeASTNode(fromToken.value, toToken.value);
	}

	private match(type: TokenType): boolean {
		if (this.check(type)) {
			this.advance();
			return true;
		}
		return false;
	}

	private check(type: TokenType): boolean {
		if (this.isAtEnd()) {
			return false;
		}
		return this.peek().type === type;
	}

	private advance(): Token {
		if (!this.isAtEnd()) {
			this.current += 1;
		}
		return this.previous();
	}

	private isAtEnd(): boolean {
		return this.peek().type === TokenType.EOF;
	}

	private peek(): Token {
		return this.tokens[this.current]!;
	}

	private previous(): Token {
		return this.tokens[this.current - 1]!;
	}

	private consume(type: TokenType, errorMessage: string): Token {
		if (this.check(type)) {
			return this.advance();
		}
		const token = this.peek();
		throw new Error(
			`Syntax error: ${errorMessage} at line ${token.line}, column ${token.column} (got '${token.value || token.type}')`,
		);
	}
}
