import { ProjectGraph } from './index';

describe('ProjectGraph', () => {
	it('should instantiate successfully', () => {
		const pg = new ProjectGraph();
		expect(pg).toBeInstanceOf(ProjectGraph);
	});
});
