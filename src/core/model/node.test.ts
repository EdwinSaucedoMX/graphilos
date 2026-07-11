import { Node } from './node';

describe('Node Domain Model', () => {
	it('should create a valid Node instance with read-only properties', () => {
		const node = new Node('A', 'Node A');
		expect(node.id).toBe('A');
		expect(node.label).toBe('Node A');
	});

	it('should throw an error if Node ID is empty', () => {
		expect(() => new Node('', 'Label')).toThrow('Domain Error: Node ID cannot be empty');
		expect(() => new Node('   ', 'Label')).toThrow('Domain Error: Node ID cannot be empty');
	});
});
