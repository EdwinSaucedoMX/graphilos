export type AzureDevOpsWorkItemType = 'Epic' | 'Feature' | 'User Story' | 'Task' | 'Bug';

export interface AzureDevOpsConfig {
	orgUrl: string;
	project: string;
	pat: string;
	apiVersion: string;
	defaultAreaPath?: string;
	defaultIterationPath?: string;
	defaultAssignee?: string;
}

export interface AzureDevOpsFieldUpdate {
	path: string;
	value: unknown;
	op?: 'add' | 'remove' | 'replace';
}

export interface AzureDevOpsWorkItemReference {
	id: number;
	rev?: number;
	type?: string;
	title?: string;
	state?: string;
}

export interface AzureDevOpsQueryResult {
	count: number;
	items: AzureDevOpsWorkItemReference[];
}