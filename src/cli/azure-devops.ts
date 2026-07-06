#!/usr/bin/env node

import { AzureDevOpsClient, loadAzureDevOpsConfig, type AzureDevOpsFieldUpdate, type AzureDevOpsWorkItemType } from '../infrastructure/azure-devops';

type ParsedCommand =
	| { name: 'get'; id: number }
	| { name: 'create'; type: AzureDevOpsWorkItemType; title: string; fields: Record<string, string> }
	| { name: 'update'; id: number; fields: Record<string, string> }
	| { name: 'query'; wiql: string }
	| { name: 'comment'; id: number; text: string }
	| { name: 'transition'; id: number; state: string; reason?: string };

function printUsage(): void {
	console.log(`ProjectGraph Azure DevOps CLI

Usage:
  pnpm run azdo -- get <id>
  pnpm run azdo -- create <type> <title> [--field Name=Value ...]
  pnpm run azdo -- update <id> [--field Name=Value ...]
  pnpm run azdo -- query <wiql>
  pnpm run azdo -- comment <id> <text>
  pnpm run azdo -- transition <id> <state> [reason]

Supported types: Epic, Feature, User Story, Task, Bug
`);
}

function parseCommand(argv: string[]): ParsedCommand {
	if (argv[0] === '--') {
		argv = argv.slice(1);
	}

	if (argv.length === 0 || argv[0] === '--help' || argv[0] === '-h') {
		printUsage();
		process.exit(0);
	}

	const [command, ...rest] = argv;

	switch (command) {
		case 'get': {
			const id = parseId(rest[0], 'work item id');
			return { name: 'get', id };
		}
		case 'create': {
			const type = parseWorkItemType(rest[0]);
			const titleTokens: string[] = [];
			const fieldTokens: string[] = [];

			for (const value of rest.slice(1)) {
				if (value.startsWith('--')) {
					fieldTokens.push(value);
					continue;
				}

				if (fieldTokens.length === 0) {
					titleTokens.push(value);
					continue;
				}

				fieldTokens.push(value);
			}

			const { fields } = parseFields(fieldTokens);
			const title = titleTokens.join(' ').trim();

			if (!title) {
				throw new Error('Missing work item title.');
			}

			return { name: 'create', type, title, fields };
		}
		case 'update': {
			const id = parseId(rest[0], 'work item id');
			const { fields } = parseFields(rest.slice(1));
			if (Object.keys(fields).length === 0) {
				throw new Error('Provide at least one --field Name=Value entry for update.');
			}

			return { name: 'update', id, fields };
		}
		case 'query': {
			const wiql = rest.join(' ').trim();
			if (!wiql) {
				throw new Error('Missing WIQL query text.');
			}

			return { name: 'query', wiql };
		}
		case 'comment': {
			const id = parseId(rest[0], 'work item id');
			const text = rest.slice(1).join(' ').trim();
			if (!text) {
				throw new Error('Missing comment text.');
			}

			return { name: 'comment', id, text };
		}
		case 'transition': {
			const id = parseId(rest[0], 'work item id');
			const state = rest[1]?.trim();
			if (!state) {
				throw new Error('Missing target state.');
			}

			const reason = rest.slice(2).join(' ').trim();
			if (!reason) {
				return { name: 'transition', id, state };
			}

			return { name: 'transition', id, state, reason };
		}
		default:
			throw new Error(`Unknown command: ${command}`);
	}
}

function parseId(value: string | undefined, label: string): number {
	const parsed = Number(value);
	if (!Number.isInteger(parsed) || parsed <= 0) {
		throw new Error(`Invalid ${label}: ${value ?? '<missing>'}`);
	}

	return parsed;
}

function parseWorkItemType(value: string | undefined): AzureDevOpsWorkItemType {
	const supportedTypes: AzureDevOpsWorkItemType[] = ['Epic', 'Feature', 'User Story', 'Task', 'Bug'];
	if (!value || !supportedTypes.includes(value as AzureDevOpsWorkItemType)) {
		throw new Error(`Invalid work item type: ${value ?? '<missing>'}`);
	}

	return value as AzureDevOpsWorkItemType;
}

function parseFields(args: string[]): { positional: string[]; fields: Record<string, string> } {
	const positional: string[] = [];
	const fields: Record<string, string> = {};

	for (let index = 0; index < args.length; index += 1) {
		const value = args[index];
		if (!value) {
			continue;
		}

		if (value === '--field') {
			const entry = args[index + 1];
			if (!entry || entry.startsWith('--')) {
				throw new Error('Missing value for --field. Use Name=Value.');
			}

			const separatorIndex = entry.indexOf('=');
			if (separatorIndex <= 0) {
				throw new Error(`Invalid field entry: ${entry}`);
			}

			const fieldName = entry.slice(0, separatorIndex).trim();
			const fieldValue = entry.slice(separatorIndex + 1).trim();
			fields[fieldName] = fieldValue;
			index += 1;
			continue;
		}

		if (!value.startsWith('--')) {
			positional.push(value);
		}
	}

	return { positional, fields };
}

function buildFieldUpdates(fields: Record<string, string>): AzureDevOpsFieldUpdate[] {
	return Object.entries(fields).map(([path, value]) => ({
		path: path.startsWith('/fields/') ? path : `/fields/${path}`,
		value,
		op: 'replace',
	}));
}

async function main(): Promise<void> {
	const command = parseCommand(process.argv.slice(2));
	const client = new AzureDevOpsClient(loadAzureDevOpsConfig());

	switch (command.name) {
		case 'get': {
			const workItem = await client.getWorkItem(command.id);
			console.log(JSON.stringify(workItem, null, 2));
			return;
		}
		case 'create': {
			const workItem = await client.createWorkItem(command.type, {
				'System.Title': command.title,
				...command.fields,
			});
			console.log(JSON.stringify(workItem, null, 2));
			return;
		}
		case 'update': {
			const workItem = await client.updateWorkItem(command.id, buildFieldUpdates(command.fields));
			console.log(JSON.stringify(workItem, null, 2));
			return;
		}
		case 'query': {
			const result = await client.queryWorkItems(command.wiql);
			console.log(JSON.stringify(result, null, 2));
			return;
		}
		case 'comment': {
			await client.addComment(command.id, command.text);
			console.log(JSON.stringify({ ok: true, id: command.id }, null, 2));
			return;
		}
		case 'transition': {
			const workItem = await client.transitionWorkItem(command.id, command.state, command.reason);
			console.log(JSON.stringify(workItem, null, 2));
		}
	}
}

main().catch((error: unknown) => {
	const message = error instanceof Error ? error.message : String(error);
	console.error(message);
	process.exitCode = 1;
});