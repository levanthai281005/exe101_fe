# Repository Agent Instructions

## Project Overview

- Stack: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui conventions, TanStack Query, Axios, Yup, React Hook Form, Zustand, pnpm, and Docker.
- Architecture: feature-based modules under `src/features`, routing under `src/app`, and reusable infrastructure under `src/shared`.
- Folder responsibilities: `src/app` owns routes, layouts, metadata, and route boundaries; `src/features` owns business capabilities; `src/shared` owns genuinely reusable UI, hooks, utilities, types, constants, and stores.
- SSR/CSR strategy: use Server Components by default. Introduce client boundaries only for forms, query hooks, Zustand, browser APIs, or interactive state.
- State strategy: TanStack Query owns server state, Zustand owns cross-component client state, and local React state owns local UI state.
- API strategy: API functions use the shared Axios client. Components consume feature hooks and never call Axios directly.

## Architecture Rules

- Use Feature-Based Architecture.
- Keep routing inside `src/app` and business logic inside `src/features`.
- Keep reusable utilities inside `src/shared`.
- Do not place API calls directly inside React components.
- Do not place feature-specific code inside `shared`.
- Avoid cross-feature imports. Promote truly shared contracts to `src/shared`.
- Every feature must have an `AGENTS.md`. Create only the subfolders it needs.

## SSR and CSR Rules

- Start with Server Components.
- Use Client Components only for React Hook Form, Zustand, TanStack Query hooks, browser APIs, or interactive UI.
- Keep `"use client"` at the smallest practical boundary.

## Data Fetching Rules

- Public pages prefer Server Components and Next.js `fetch` with `revalidate`.
- Dashboard pages prefer TanStack Query.
- Mutations always use TanStack Query mutations.
- Do not duplicate TanStack Query server cache in Zustand.

## Authentication Rules

- Keep the access token in the Zustand in-memory store.
- The backend manages the refresh token in an HTTP-only cookie.
- Restore sessions through `/auth/me`.
- Never store refresh tokens in localStorage, sessionStorage, or JavaScript-readable cookies.
- Logout must call the backend and clear local auth state.

## Component Rules

- Prefer small, composed, feature-scoped components.
- Avoid giant page files and business logic inside UI components.
- Create a shared component only when multiple features genuinely reuse it.

## Import Rules

- Use `@/features/*`, `@/shared/*`, and `@/app/*` aliases.
- Avoid long relative imports.
- A feature may import its own files and `@/shared/*`; it must not import unrelated features.

## Naming Conventions

- Components: PascalCase (`LoginForm.tsx`).
- Hooks: camelCase (`useLogin.ts`).
- API, stores, schemas, utilities, configuration, tests, types, and constants: dot-separated (`auth.api.ts`, `auth.store.ts`, `login.schema.ts`, `auth.type.ts`).
- Generic framework files: conventional names (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `index.ts`).
- Folders and route segments: kebab-case.
- Environment variables: UPPER_SNAKE_CASE.

## Pull Request Rules

Every change must follow naming and folder responsibilities, avoid dead code, duplicated components, and unnecessary abstractions. Before completing a task:

- Read this file and the nearest folder-level `AGENTS.md`.
- Read relevant documentation under `docs/`.
- Update feature, requirement, or architecture documentation when behavior or design changes.
- Follow `docs/workflows/branch-naming.md` and `docs/workflows/commit-convention.md`.
- Follow the developer and pull request checklists.
- Run formatting, lint, type checking, tests, and a production build.
- Ensure imports are clean and no unused code remains.
- Do not modify unrelated modules unless explicitly requested.

Documentation is part of implementation. A task is not complete until all relevant documentation is current.

## Package Manager Rules

- Use pnpm exclusively and keep `pnpm-lock.yaml` committed.
- Do not create or use npm or Yarn lockfiles.
- Run the complete local quality gate with `pnpm validate`.
- Docker dependency installation must use pnpm with a frozen lockfile.
