# Architecture

This starter aims to be production-minded without being over-engineered. The main goal is a clean separation of concerns while keeping the code approachable for new contributors.

## Backend request flow

```mermaid
flowchart LR
  Client[Client] --> Routes[Routes]
  Routes --> Controllers[Controllers]
  Controllers --> Services[Services]
  Services --> Models[Models_Repositories]
  Models --> DB[(Postgres)]
  Services --> Controllers
  Controllers --> Client
```

## Auth design (access + refresh)
- **Access token**: short-lived JWT returned to the frontend, sent via `Authorization: Bearer ...`
- **Refresh token**: opaque token stored as **httpOnly cookie**, hashed in DB, rotated on refresh

### Refresh flow (rotation)

```mermaid
sequenceDiagram
  participant FE as Frontend
  participant API as BackendAPI
  participant DB as Postgres

  FE->>API: POST /auth/login
  API->>DB: createRefreshToken(hash)
  API-->>FE: accessToken + setCookie(refresh)

  FE->>API: API request (Authorization: Bearer access)
  API-->>FE: 401 (expired)
  FE->>API: POST /auth/refresh (cookie)
  API->>DB: rotateRefreshToken()
  API-->>FE: newAccess + setCookie(newRefresh)
  FE->>API: retry original request
  API-->>FE: 200
```

## Frontend auth strategy
- Keeps access token in memory (simpler + safer default than localStorage).
- Uses `withCredentials: true` so the refresh cookie is sent to `/auth/refresh`.
- Axios interceptor retries once after a refresh.

