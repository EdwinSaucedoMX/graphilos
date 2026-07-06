# Build and Test

## Purpose

This document defines the expected workflow for installing dependencies, building the project, and running tests across common JavaScript package managers.

## Supported Package Managers

- npm
- pnpm
- yarn
- bun

## Installation

Use the package manager that matches the local environment or the repository setup.

### npm

```bash
### pnpm
```

pnpm install

```bash
Use the available scripts defined in the package manifest.

### npm type check

```bash
### pnpm type check
```

pnpm run check

```bash
### pnpm
```

pnpm run build

```bash
pnpm run build
```

### yarn
### pnpm
```bash
yarn build
pnpm test

### bun

```bash
bun run build
- Keep commands aligned with the package manager used by the current workspace.

## Test

Use the available test script for the current TypeScript scaffold.

### npm

```bash
npm test
```

### pnpm

```bash
pnpm test
```

### yarn

```bash
yarn test
```

### bun

```bash
bun test
```

## Notes

- If a script does not exist yet, it should be added before relying on this workflow.
- Keep commands aligned with the package manager used by the current workspace.
- Document any additional validation commands here when the project introduces linting, formatting, or type checking.