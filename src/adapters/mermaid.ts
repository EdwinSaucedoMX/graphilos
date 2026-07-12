import { Adapter } from './types';
import { Graph } from '../core/model/graph';

export class MermaidAdapter implements Adapter {
	public serialize(graph: Graph): string {
		const lines: string[] = ['graph TD'];

		// 1. Declare all nodes to ensure labels are mapped and orphan nodes are represented
		for (const node of graph.getNodes()) {
			const escapedLabel = node.label.replace(/"/g, '\\"');
			lines.push(`  ${node.id}["${escapedLabel}"]`);
		}

		// 2. Declare connections
		for (const edge of graph.getEdges()) {
			lines.push(`  ${edge.fromId} --> ${edge.toId}`);
		}

		return lines.join('\n');
	}
}
