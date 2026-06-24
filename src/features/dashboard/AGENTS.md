# Dashboard Feature Instructions

## Responsibility

This feature owns dashboard overview composition and dashboard-specific widgets. It must not absorb feature-specific business logic or directly call unrelated feature APIs.

## Allowed Imports

- `@/shared/*`
- `@/features/dashboard/*`

## Forbidden Imports

Do not directly import unrelated feature internals. Consume another feature through an explicitly public hook only when architecture has approved that dependency; otherwise move genuinely shared logic to `@/shared`.

## Folder Responsibilities

- `api/`: dashboard-owned API functions only.
- `components/`: dashboard widgets and UI.
- `hooks/`: dashboard queries and orchestration.
- `schemas/`: Yup dashboard form schemas.
- `stores/`: dashboard client-only state.
- `types/`: dashboard contracts.
- `pages/`: dashboard page compositions used by `src/app`.

## API and State Rules

- Never call Axios from components. Use TanStack Query hooks over `api/*.api.ts`.
- Use queries for server reads, mutations for writes, and Zustand only for cross-component client state.
- Do not mirror server cache in Zustand.

## Form and Component Rules

- Use React Hook Form and Yup schemas from `schemas/*.schema.ts`.
- Keep PascalCase components small, composable, and dashboard-specific.
- Separate API calls, orchestration, and rendering.

## Testing and Naming Rules

- Follow root naming rules.
- Use dot-separated test files; component tests may use names such as `DashboardWidget.test.tsx`.

## Before Modifying This Feature

- Read root `AGENTS.md` and this file.
- Check existing contracts, hooks, schemas, types, and components.
- Avoid duplicate logic and unrelated feature changes.
- Run lint and type checking.
