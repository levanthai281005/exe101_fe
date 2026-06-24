# Developer Checklist

Complete every item before creating a commit.

## Synchronize Source Code

- Pull the latest changes from the target branch.
- Resolve conflicts.
- Ensure the local branch is current.

## Required Validation

Run each command:

```bash
pnpm format
pnpm lint
pnpm check-types
pnpm test
pnpm build
```

After formatting, the equivalent non-mutating quality gate is:

```bash
pnpm validate
```

Verify there are no formatting issues, lint errors, TypeScript errors, failing tests, or production build failures.

## Architecture Validation

- Follow the root and nearest feature `AGENTS.md` files.
- Remove duplicated code and cross-feature violations.
- Keep API calls out of UI components.

## Security Validation

- Commit no secrets or local `.env` files.
- Never store access or refresh tokens in localStorage.

## Documentation Validation

- Update related requirements, architecture, workflow, and feature docs.

## Git Validation

- Remove `console.log`, dead code, commented-out code, and unrelated changes.
- Use a meaningful Conventional Commit message.
- Commit no package-manager lockfile except `pnpm-lock.yaml`.

Only create a commit after every applicable check passes.
