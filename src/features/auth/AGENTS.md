# Auth Feature Instructions

## Responsibility

This feature owns authentication, login, registration, logout, session restoration, the auth store, and auth forms. It must not own user administration, dashboard layout, or general role permission constants.

## Allowed Imports

- `@/shared/*`
- `@/features/auth/*`

## Forbidden Imports

Do not import unrelated features such as `@/features/users/*` or `@/features/dashboard/*`. Move genuinely shared logic to the appropriate `@/shared` folder.

## Folder Responsibilities

- `api/`: auth API functions only; no UI logic.
- `components/`: auth-specific UI.
- `hooks/`: auth queries, mutations, and orchestration.
- `schemas/`: Yup auth schemas.
- `stores/`: in-memory auth client state.
- `types/`: auth contracts.
- `pages/`: page compositions consumed by `src/app`.

## API Rules

- Never call Axios directly from components.
- Put calls in `api/*.api.ts`; expose them through TanStack Query hooks.
- Use queries for reads and mutations for writes.

## State Management Rules

- Zustand may hold the access token, current user, and authentication status in memory.
- Never persist refresh tokens or server cache in Zustand.
- Local UI state stays local.

## Form Validation Rules

- Use React Hook Form and Yup.
- Put schemas in `schemas/*.schema.ts`; do not define large schemas in components.

## Component Rules

- Use PascalCase and keep components small and composable.
- Do not mix transport calls, business orchestration, and rendering.

## Testing Rules

- Use dot-separated test names such as `login.schema.test.ts` and `auth.api.test.ts`.
- Component tests use names such as `LoginForm.test.tsx`.

## Before Modifying This Feature

- Read root `AGENTS.md` and this file.
- Check existing API contracts, hooks, schemas, types, and components.
- Do not duplicate logic or modify unrelated features.
- Run lint and type checking.
