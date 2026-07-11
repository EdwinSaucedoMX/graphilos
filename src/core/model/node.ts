export class Node {
	constructor(
		public readonly id: string,
		public readonly label: string,
	) {
		if (!id.trim()) {
			throw new Error('Domain Error: Node ID cannot be empty');
		}
	}
}
