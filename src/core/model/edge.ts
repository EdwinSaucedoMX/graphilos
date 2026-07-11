export class Edge {
	constructor(
		public readonly fromId: string,
		public readonly toId: string,
	) {
		if (!fromId.trim()) {
			throw new Error('Domain Error: Edge source ID cannot be empty');
		}
		if (!toId.trim()) {
			throw new Error('Domain Error: Edge target ID cannot be empty');
		}
	}
}
