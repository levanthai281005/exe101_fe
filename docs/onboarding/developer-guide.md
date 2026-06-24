# Developer Guide

## Run the Project

Install dependencies with `pnpm install`, create `.env`, and run:

```bash
pnpm dev
pnpm build
pnpm lint
pnpm check-types
pnpm test
pnpm format
pnpm validate
```

Use `pnpm validate` as the complete non-mutating quality gate before committing.

## Use Docker

```bash
docker compose up --build (first time)
docker compose up -d
docker compose start (daily dev)
docker compose stop (daily dev)
docker compose down(when we need to change something in compose)
docker compose logs app
docker compose exec app sh
```

The development container binds port 3000, mounts the working tree, and keeps container-owned `node_modules` and `.next` volumes.

## Create a Feature

1. Create `src/features/<feature-name>/AGENTS.md` using the established feature instructions.
2. Read root, feature, and relevant architecture documentation.
3. Add only needed `api`, `components`, `hooks`, `schemas`, `stores`, `types`, and `pages` folders.
4. Keep dependencies within the feature and `@/shared/*`.
5. Add `docs/features/<feature-name>.md` and update requirements when behavior changes.

## Create an API Module

Create `api/<feature>.api.ts`, use `apiClient`, type request and response contracts, and export focused functions. Never call Axios directly from a component.

## Create a Form

Put its Yup schema in `schemas/<form>.schema.ts`. Build a small Client Component with React Hook Form and `yupResolver`. Submit through a TanStack Query mutation hook and render accessible field and API errors.

## Create a TanStack Query Hook

Place it in the feature `hooks` folder, use a stable query key, call a feature API function, and configure behavior only when it differs from global defaults. Use queries for reads and mutations for writes.

## Create a Zustand Store

Create `stores/<name>.store.ts` only for cross-component client state. Keep server data in TanStack Query and local UI state in React. Do not persist tokens in browser storage.

## Create a Pull Request

Use a compliant branch name and Conventional Commits. Rebase on `develop`, complete both workflow checklists, describe behavior and verification, attach UI screenshots, link the issue, and request review.
