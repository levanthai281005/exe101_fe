# Naming Conventions

- Components: PascalCase, for example `LoginForm.tsx`.
- Hooks: camelCase, for example `useLogin.ts`.
- API, store, schema, utility, config, type, constant, and test files: dot-separated names such as `auth.api.ts` and `login.schema.ts`.
- Framework files: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, and `index.ts`.
- Folders and route segments: kebab-case.
- Environment variables: UPPER_SNAKE_CASE.
- Imports: use `@/app/*`, `@/features/*`, and `@/shared/*` aliases.

Names should communicate ownership and avoid generic containers such as `helpers.ts` when a more specific name is available.
