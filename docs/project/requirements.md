# Project Requirements

## Business Requirements

- Provide a scalable frontend foundation for public and authenticated experiences.
- Support guest, student, teacher, and administrator roles.
- Keep feature delivery predictable as the application and team grow.

Detailed product behavior remains subject to approved feature requirements.

## Functional Requirements

- Serve public home and about pages.
- Provide login and registration entry points.
- Provide authenticated dashboard, profile, and settings areas.
- Restore an existing session through the backend.
- Restrict navigation and routes according to role policy.
- Communicate with a backend API through a consistent client and error contract.

## Non-Functional Requirements

- Strict TypeScript and clean lint output.
- Server Components by default and minimal client bundles.
- Accessible, responsive, composable UI.
- Feature isolation with low coupling.
- Secure token handling and no client-readable refresh-token persistence.
- Production builds must pass before merge.

## User Roles

- `guest`: unauthenticated public and authentication pages.
- `student`: authenticated student dashboard functionality.
- `teacher`: authenticated teacher dashboard functionality.
- `admin`: authenticated administrative functionality.

## Acceptance Criteria

- All documented routes render successfully.
- Login validation reports invalid email and password input.
- API errors are normalized for consumers.
- Auth state remains memory-only and can be restored using `/auth/me`.
- Formatting, lint, type checking, tests, and build checks pass.

## Constraints

- Use the stack and architecture defined in `AGENTS.md`.
- The backend owns refresh tokens in HTTP-only cookies.
- Feature modules may depend only on themselves and shared code.
- Real backend contracts and product-specific rules are not yet implemented.

## Out of Scope

- Backend implementation and token issuance.
- Final registration behavior, password recovery, and account verification.
- Final authorization policy and admin workflows.
- Product-specific dashboards and analytics.
