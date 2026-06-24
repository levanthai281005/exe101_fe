# Shared Module Instructions

## Responsibility

`src/shared` owns reusable, business-agnostic components, hooks, infrastructure, types, constants, and client stores used by multiple features.

## Boundaries

- Shared code must not import from `@/features/*`.
- Do not move feature-specific behavior here merely to bypass feature boundaries.
- `components/ui` contains shadcn-style primitives; `components/layout` contains reusable application shells; `components/feedback` contains reusable feedback UI.
- `lib` contains framework and transport infrastructure. `types`, `constants`, `hooks`, and `stores` must remain domain-neutral.

## Before Modifying

- Read the root `AGENTS.md`.
- Confirm at least two consumers need the abstraction, or that it is foundational infrastructure.
- Check for an existing utility or component before creating another.
- Run lint and type checking.
