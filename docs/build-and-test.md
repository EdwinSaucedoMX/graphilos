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
npm install
```

### pnpm

```bash
pnpm install
```

### yarn

```bash
yarn install
```

### bun

```bash
bun install
```

## Build

Use the available build script once the project tooling is defined.

### npm

```bash
npm run build
```

### pnpm

```bash
pnpm run build
```

### yarn

```bash
yarn build
```

### bun

```bash
bun run build
```

## Test

Use the available test script once the project tooling is defined.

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