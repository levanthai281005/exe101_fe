# Users Feature Instructions

## Responsibility

This feature owns user listing, user detail, profile data, and user API/query behavior. It must not handle login/logout, store access tokens, or manage the global auth session.

## Allowed Imports

- `@/shared/*`
- `@/features/users/*`

## Forbidden Imports

Do not import unrelated features such as `@/features/auth/*` or `@/features/dashboard/*`. Move genuinely shared logic to `@/shared`.

## Folder Responsibilities

- `api/`: user API functions only.
- `components/`: user-specific UI.
- `hooks/`: user queries and mutations.
- `schemas/`: Yup user schemas.
- `stores/`: user-specific client-only state, not server cache.
- `types/`: user contracts.
- `pages/`: user page compositions used by `src/app`.

## API and State Rules

- Do not call Axios in components. Use `api/*.api.ts` through TanStack Query hooks.
- Queries own server data; mutations own writes; Zustand is only for cross-component client state.
- Keep local UI state in components.

## Form and Component Rules

- Use React Hook Form with Yup schemas from `schemas/*.schema.ts`.
- Use PascalCase components; keep them small and composable.
- Keep API calls, orchestration, and rendering separate.

## Testing and Naming Rules

- Follow root naming rules.
- Use dot-separated tests such as `user.api.test.ts`; use `UserTable.test.tsx` for components.

## Before Modifying This Feature

- Read root `AGENTS.md` and this file.
- Check existing contracts, hooks, schemas, types, and components.
- Avoid duplicate logic and unrelated changes.
- Run lint and type checking.
