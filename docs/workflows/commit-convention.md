# Commit Convention

Use Conventional Commits:

```text
<type>(<optional-scope>): <imperative description>
```

Allowed types are `feat`, `fix`, `refactor`, `docs`, `test`, `style`, `chore`, `build`, and `ci`.

Examples:

- `feat(auth): implement login page`
- `feat(users): add user detail page`
- `fix(auth): handle token refresh failure`
- `fix(users): correct pagination logic`
- `refactor(shared): simplify axios configuration`
- `docs(architecture): update routing documentation`
- `test(auth): add login schema tests`
- `chore(deps): update dependencies`

Use lowercase types, imperative mood, a concise description, and a scope when useful. One commit represents one logical change.
