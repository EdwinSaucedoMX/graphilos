import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { AzureDevOpsConfig } from './types';

function loadLocalDotEnv(): void {
	const dotEnvPath = resolve(process.cwd(), '.env');

	try {
		const content = readFileSync(dotEnvPath, 'utf8');
		for (const line of content.split(/\r?\n/)) {
			const trimmedLine = line.trim();
			if (!trimmedLine || trimmedLine.startsWith('#')) {
				continue;
			}

			const separatorIndex = trimmedLine.indexOf('=');
			if (separatorIndex <= 0) {
				continue;
			}

			const key = trimmedLine.slice(0, separatorIndex).trim();
			const value = trimmedLine.slice(separatorIndex + 1).trim();
			if (!process.env[key] && value.length > 0) {
				process.env[key] = value;
			}
		}
	} catch {
		// No local .env file available; fall back to the current process environment.
	}
}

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
	loadLocalDotEnv();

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