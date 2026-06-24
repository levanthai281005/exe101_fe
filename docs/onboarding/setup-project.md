# Setup Project

## 1. Clone Repository

```bash
git clone <repository-url>
cd <project-folder>
```

## 2. Install pnpm

Use Corepack so the version declared in `package.json` is respected:

```bash
corepack enable
corepack prepare pnpm@10.20.0 --activate
```

## 3. Install Dependencies

```bash
pnpm install
```

`pnpm-lock.yaml` is the only dependency lockfile and must remain committed.

## 4. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Then update:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

PowerShell users can run `Copy-Item .env.example .env.local`.

## 5. Run the Development Server

Without Docker:

```bash
pnpm dev
```

With Docker:

```bash
docker compose up --build
```

## 6. Open the App

Visit `http://localhost:3000`.

## 7. Validate the Project

```bash
pnpm validate
```
