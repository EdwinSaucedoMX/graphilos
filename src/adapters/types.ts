import { Graph } from '../core/model/graph';

export interface Adapter {
	serialize(graph: Graph): string;
}
