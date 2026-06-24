# Folder Structure

## `src/app`

Owns routing, layouts, metadata, loading states, error boundaries, and not-found boundaries. Route files should import page compositions from features and contain no business logic.

## `src/features`

Owns business capabilities. Each feature has an `AGENTS.md` and may contain `api`, `components`, `hooks`, `schemas`, `stores`, `types`, and `pages`. A feature may import itself and `@/shared/*`, but not unrelated features.

## `src/shared`

Owns reusable, business-agnostic components, hooks, types, constants, stores, and infrastructure. Shared code must never import a feature.

## `docs`

Owns requirements, architecture decisions, workflows, feature behavior, and onboarding material. Documentation changes are part of implementation.

## `public`

Contains static files served from the site root, such as images, fonts, and manifests. Do not put source code or sensitive files here.

## Boundary Summary

Dependencies flow from `app` to `features` and `shared`, and from a feature to itself and `shared`. They never flow from `shared` into features or sideways between feature internals.
