# Contributing

Thanks for contributing! This project is intentionally structured to be easy to extend without breaking existing users.

## Quick links
- Repo docs: [README.md](README.md)
- Architecture: [docs/architecture.md](docs/architecture.md)
- Beginner tasks: [docs/good-first-issues.md](docs/good-first-issues.md)

## Development setup

### Prerequisites
- Node.js 20+
- pnpm (`corepack enable`)
- Docker Desktop (recommended)

### Install

```bash
pnpm install
```

### Run (recommended)

```bash
docker compose -f infra/docker/docker-compose.yml --env-file .env up --build
```

### Database (first run)

```bash
pnpm -C apps/backend prisma:generate
pnpm -C apps/backend prisma:migrate:dev --name init
```

## Branch naming
- `feat/<short-description>` (new features)
- `fix/<short-description>` (bug fixes)
- `docs/<short-description>` (docs-only)
- `chore/<short-description>` (maintenance)

## Commit style
Keep commits small and descriptive. Prefer “why” in the message.

## PR process
1. Fork the repo
2. Create a branch from `main`
3. Make changes with tests (when applicable)
4. Run checks locally:

```bash
pnpm typecheck
pnpm lint
```

5. Open a PR

### PR checklist
- [ ] Clear description (what + why)
- [ ] Works locally / docker compose
- [ ] No secrets committed (never commit `.env`)
- [ ] Docs updated (if behavior changes)

## Where to add things
- Backend routes: `apps/backend/src/routes/`
- Controllers: `apps/backend/src/controllers/`
- Business logic: `apps/backend/src/services/`
- Persistence (Prisma): `apps/backend/prisma/` and `apps/backend/src/models/`
- Frontend pages: `apps/frontend/src/pages/`
- API client: `apps/frontend/src/services/`
- Shared types: `packages/shared/src/`

