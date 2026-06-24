# Setup Environment

## Required Tools

- Node.js 22 or newer.
- pnpm 10.20.0, activated through Corepack.
- Docker Desktop with Docker Compose for container development.
- Git.

## Verify Installation

```bash
node -v
pnpm -v
docker -v
docker compose version
git --version
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_API_URL`: browser-accessible backend API URL.
- `NEXT_PUBLIC_APP_URL`: frontend URL, normally `http://localhost:3000`.

Variables prefixed with `NEXT_PUBLIC_` are embedded into browser code and must never contain secrets. Keep local environment files untracked. Backend secrets, refresh tokens, and private keys do not belong in this repository.

## Common Setup Issues

- If `pnpm` is unavailable, run the Corepack commands from `setup-project.md` and reopen the terminal.
- If PowerShell blocks `pnpm.ps1`, use Command Prompt, invoke `pnpm.cmd`, or configure an appropriate PowerShell execution policy with your administrator.
- If port 3000 is occupied, stop the conflicting process before starting the app.
- If Docker cannot reach a host backend, use `host.docker.internal` in the container API URL.
- If dependencies drift, remove only `node_modules` and rerun `pnpm install --frozen-lockfile`; do not replace the lockfile with another package manager's lockfile.
