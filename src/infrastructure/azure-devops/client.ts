import type {
	AzureDevOpsConfig,
	AzureDevOpsFieldUpdate,
	AzureDevOpsQueryResult,
	AzureDevOpsWorkItemReference,
	AzureDevOpsWorkItemType,
} from './types';

export class AzureDevOpsClient {
	private readonly baseUrl: string;
	private readonly project: string;
	private readonly apiVersion: string;
	private readonly authHeader: string;

	constructor(private readonly config: AzureDevOpsConfig) {
		this.baseUrl = config.orgUrl.replace(/\/$/, '');
		this.project = config.project;
		this.apiVersion = config.apiVersion;
		this.authHeader = this.buildAuthHeader(config.pat);
	}

	async getWorkItem(id: number): Promise<AzureDevOpsWorkItemReference> {
		return this.request<AzureDevOpsWorkItemReference>(`${this.projectPath}/_apis/wit/workitems/${id}?api-version=${this.apiVersion}`);
	}

	async createWorkItem(type: AzureDevOpsWorkItemType, fields: Record<string, unknown>): Promise<AzureDevOpsWorkItemReference> {
		const patchDocument = this.buildFieldPatch(fields);
		return this.request<AzureDevOpsWorkItemReference>(
			`${this.projectPath}/_apis/wit/workitems/$${encodeURIComponent(type)}?api-version=${this.apiVersion}`,
			{
				method: 'POST',
				body: JSON.stringify(patchDocument),
				headers: {
					'Content-Type': 'application/json-patch+json',
				},
			},
		);
	}

	async updateWorkItem(id: number, updates: AzureDevOpsFieldUpdate[]): Promise<AzureDevOpsWorkItemReference> {
		const patchDocument = updates.map((update) => ({
			op: update.op ?? 'replace',
			path: update.path,
			value: update.value,
		}));

		return this.request<AzureDevOpsWorkItemReference>(`${this.projectPath}/_apis/wit/workitems/${id}?api-version=${this.apiVersion}`, {
			method: 'PATCH',
			body: JSON.stringify(patchDocument),
			headers: {
				'Content-Type': 'application/json-patch+json',
			},
		});
	}

	async queryWorkItems(wiql: string): Promise<AzureDevOpsQueryResult> {
		const response = await this.request<{ workItems?: AzureDevOpsWorkItemReference[]; count: number }>(`${this.projectPath}/_apis/wit/wiql?api-version=${this.apiVersion}`, {
			method: 'POST',
			body: JSON.stringify({ query: wiql }),
			headers: {
				'Content-Type': 'application/json',
			},
		});

		return {
			count: response.count ?? 0,
			items: response.workItems ?? [],
		};
	}

	async addComment(id: number, text: string): Promise<void> {
		await this.request<void>(`${this.projectPath}/_apis/wit/workItems/${id}/comments?api-version=${this.apiVersion}`, {
			method: 'POST',
			body: JSON.stringify({ text }),
			headers: {
				'Content-Type': 'application/json',
			},
		});
	}

	async transitionWorkItem(id: number, state: string, reason?: string): Promise<AzureDevOpsWorkItemReference> {
		const updates: AzureDevOpsFieldUpdate[] = [{ path: '/fields/System.State', value: state }];

		if (reason) {
			updates.push({ path: '/fields/System.Reason', value: reason });
		}

		return this.updateWorkItem(id, updates);
	}

	private buildAuthHeader(pat: string): string {
		const token = Buffer.from(`:${pat}`).toString('base64');
		return `Basic ${token}`;
	}

	private buildFieldPatch(fields: Record<string, unknown>): Array<{ op: 'add'; path: string; value: unknown }> {
		return Object.entries(fields).map(([fieldName, value]) => ({
			op: 'add',
			path: fieldName.startsWith('/fields/') ? fieldName : `/fields/${fieldName}`,
			value,
		}));
	}

	private get projectPath(): string {
		return `/${encodeURIComponent(this.project)}`;
	}

	private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
		const response = await fetch(`${this.baseUrl}${path}`, {
			...init,
			headers: {
				Authorization: this.authHeader,
				Accept: 'application/json',
				...(init.headers ?? {}),
			},
		});

		if (!response.ok) {
			const body = await response.text();
			throw new Error(`Azure DevOps request failed: ${response.status} ${response.statusText}${body ? ` - ${body}` : ''}`);
		}

		if (response.status === 204) {
			return undefined as T;
		}

		return (await response.json()) as T;
	}
}