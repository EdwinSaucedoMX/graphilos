# Azure DevOps Agile Workflow

This document outlines the tracking conventions and work item rules for the `graphilos` project.

## Work Item Hierarchy

All development in this repository must be planned using the standard Agile hierarchy in Azure DevOps:
1. **Epic**: High-level, long-term roadmap objectives (e.g., `MVP Core Compiler Engine`).
2. **Feature**: Modules or core system capabilities (e.g., `DSL Scanner and Parser`).
3. **User Story**: Value-delivering slices that describe user intent (e.g., `As a developer, I want to parse node declarations to build graph nodes`). All Features must map to one or more User Stories.
4. **Task / Bug**: Granular developer tasks or defects. All code-level development must be tracked via Tasks linked as children to a User Story.

## Ticket Creation Rules

- **Initial State**: New work items must start in the `New` or `To Do` state.
- **Assigned To**: Work items must remain `Unassigned` when created.
- **Sprint Assignment**: All newly created work items must be added to the project **Backlog** initially. They must NOT be assigned to a specific Sprint/Iteration unless explicitly requested by the user.
- **Linking**: When creating Tasks for a User Story, ensure they are linked as children (`Parent/Child` relationship) to preserve the hierarchy.
