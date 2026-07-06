import type { AzureDevOpsConfig } from './types';

function readRequiredEnv(name: string): string {
	const value = process.env[name];
	if (!value) {
		throw new Error(`Missing required Azure DevOps environment variable: ${name}`);
	}

	return value;
}

function readOptionalEnv(name: string): string | undefined {
	const value = process.env[name];
	return value && value.trim().length > 0 ? value : undefined;
}

export function loadAzureDevOpsConfig(): AzureDevOpsConfig {
	const config: AzureDevOpsConfig = {
		orgUrl: readRequiredEnv('AZDO_ORG_URL'),
		project: readRequiredEnv('AZDO_PROJECT'),
		pat: readRequiredEnv('AZDO_PAT'),
		apiVersion: readOptionalEnv('AZDO_API_VERSION') ?? '7.1-preview.3',
	};

	const defaultAreaPath = readOptionalEnv('AZDO_DEFAULT_AREA_PATH');
	if (defaultAreaPath) {
		config.defaultAreaPath = defaultAreaPath;
	}

	const defaultIterationPath = readOptionalEnv('AZDO_DEFAULT_ITERATION_PATH');
	if (defaultIterationPath) {
		config.defaultIterationPath = defaultIterationPath;
	}

	const defaultAssignee = readOptionalEnv('AZDO_DEFAULT_ASSIGNEE');
	if (defaultAssignee) {
		config.defaultAssignee = defaultAssignee;
	}

	return config;
}