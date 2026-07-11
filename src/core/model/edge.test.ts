import { Edge } from './edge';

describe('Edge Domain Model', () => {
	it('should create a valid Edge instance with read-only properties', () => {
		const edge = new Edge('A', 'B');
		expect(edge.fromId).toBe('A');
		expect(edge.toId).toBe('B');
	});

	it('should throw an error if source or target ID is empty', () => {
		expect(() => new Edge('', 'B')).toThrow('Domain Error: Edge source ID cannot be empty');
		expect(() => new Edge('A', '')).toThrow('Domain Error: Edge target ID cannot be empty');
	});
});
