# Good first issues

Each issue below is designed to be small, well-scoped, and beginner-friendly.

1) **Add JWT refresh replay detection**
- **Goal**: Detect refresh token reuse and revoke the token family.
- **Acceptance**: If an old refresh token is used after rotation, revoke all active refresh tokens for the user.
- **Where**: `apps/backend/src/services/authService.ts`, `apps/backend/src/models/refreshTokenRepo.ts`

2) **Add request logging middleware (pino)**
- **Goal**: Add structured logs with request id, method, path, status, latency.
- **Acceptance**: Logs are enabled by env flag and exclude sensitive fields.
- **Where**: `apps/backend/src/middlewares/`

3) **Add rate limiting**
- **Goal**: Limit `/auth/login` and `/auth/register` by IP.
- **Acceptance**: Configurable limit/window via env; returns JSON error.
- **Where**: `apps/backend/src/routes/authRoutes.ts`

4) **Add pagination helpers**
- **Goal**: Shared pagination query schema + backend helper for `limit/offset`.
- **Acceptance**: New helper in `packages/shared` + sample paginated endpoint.

5) **Add OpenAPI docs**
- **Goal**: Generate OpenAPI spec for auth/users endpoints.
- **Acceptance**: `/docs` endpoint serves Swagger UI in development.

6) **Add unit tests for auth service**
- **Goal**: Test register/login/refresh/logout logic.
- **Acceptance**: Tests run via `pnpm -C apps/backend test` and pass in CI.

7) **Add integration tests (supertest)**
- **Goal**: Add API-level tests for auth routes + middleware stack.
- **Acceptance**: Tests include validation error cases and 401/403 checks.

8) **Add admin dashboard UI panel**
- **Goal**: Add a dashboard section visible only to admins.
- **Acceptance**: Shows server-provided admin message; handles 403 gracefully.

9) **Improve error UX on frontend**
- **Goal**: Centralize API error parsing and show actionable messages.
- **Acceptance**: No raw Axios errors in UI; consistent error display component.

10) **Add “Forgot password” flow (email stub)**
- **Goal**: Add endpoints and UI screens; email provider stubbed with console output.
- **Acceptance**: Token stored in DB with expiry; UI can request + submit reset.

11) **Add user email verification (stub)**
- **Goal**: Store `emailVerifiedAt`, add verify endpoint and UI prompt.
- **Acceptance**: Protected routes can optionally enforce verified email.

12) **Add CI workflow**
- **Goal**: GitHub Actions for install, lint, typecheck, and build.
- **Acceptance**: Runs on PR; caches pnpm store.

