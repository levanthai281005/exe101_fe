# Architecture Overview

The application uses a feature-based Next.js App Router architecture. `src/app` owns routes and layouts, `src/features` owns business capabilities, and `src/shared` owns reusable domain-neutral infrastructure.

Server Components are the default. Client Components are limited to forms, TanStack Query hooks, Zustand, browser APIs, and interactive UI. TanStack Query owns remote server state, while Zustand owns cross-component client state.

## Development Runtime

The project requires Node.js 22 or newer and uses pnpm 10.20.0 exclusively. `pnpm-lock.yaml` is the single dependency lock and frozen installs are used in Docker. Local and container workflows expose the same scripts through `package.json`.

The development Docker image uses Node 22 Alpine, Corepack, pnpm, a bind-mounted source tree, and isolated container volumes for dependencies and Next.js build output.
