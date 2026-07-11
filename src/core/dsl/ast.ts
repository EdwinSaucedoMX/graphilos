export abstract class ASTNode {
	// Base abstract class representing any node in the Abstract Syntax Tree
}

export class NodeASTNode extends ASTNode {
	constructor(
		public readonly id: string,
		public readonly label: string,
	) {
		super();
		if (!id.trim()) {
			throw new Error('AST Error: Node ID cannot be empty');
		}
	}
}

export class EdgeASTNode extends ASTNode {
	constructor(
		public readonly fromId: string,
		public readonly toId: string,
	) {
		super();
		if (!fromId.trim()) {
			throw new Error('AST Error: Edge source ID cannot be empty');
		}
		if (!toId.trim()) {
			throw new Error('AST Error: Edge target ID cannot be empty');
		}
	}
}

export class ProgramASTNode extends ASTNode {
	constructor(public readonly statements: ASTNode[]) {
		super();
	}
}
