# Pull Request Checklist

Before opening a pull request, run:

```bash
git pull --rebase origin develop
pnpm validate
```

Verify the branch is current, conflicts are resolved, and all checks pass.

## Pull Request Content

- Use a clear title and description.
- Attach screenshots when UI changes.
- Include testing notes.
- Link the related issue.

## Review Readiness

- Remove debug code and stale TODOs.
- Include no unnecessary files or unrelated changes.
- Update relevant documentation.
- Keep the change focused enough to review safely.
