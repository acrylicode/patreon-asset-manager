# tox-manager — CLAUDE.md

## Project Structure

```
tox-manager/
├── backend/   NestJS 11 + TypeScript
└── frontend/  React 19 + Vite + Tailwind v4
```

## What This App Does

Patreon OAuth2 login. After login, shows the authenticated user's active Patreon memberships — which creators they are supporting, the tier, and last payment info.

## Dev Commands

```bash
# Backend
cd backend && npm run start:dev   # http://localhost:3000

# Frontend
cd frontend && npm run dev        # http://localhost:5173
```

## Auth Flow

1. User clicks "Login with Patreon" → full browser navigation to `GET /auth/patreon`
2. NestJS redirects to `patreon.com/oauth2/authorize` (passport-oauth2)
3. Patreon redirects to `GET /auth/patreon/callback`
4. Backend exchanges code → calls Patreon Identity API → issues own JWT → redirects to `http://localhost:5173?token=JWT`
5. Frontend reads `?token=` → stores in `localStorage` → calls `GET /patreon/me` → renders dashboard

**JWT**: Contains full formatted user + memberships. `/patreon/me` just decodes and returns it — no Patreon API re-call.

## Backend Key Files

| File | Purpose |
|------|---------|
| `src/auth/patreon.strategy.ts` | passport-oauth2, calls `fetchIdentity` in `validate()` |
| `src/auth/auth.controller.ts` | `/auth/patreon` and `/auth/patreon/callback` routes |
| `src/auth/auth.service.ts` | `generateJwt()` — 7d expiry, full user payload |
| `src/auth/jwt.strategy.ts` | Validates Bearer JWT on protected routes |
| `src/patreon/patreon.service.ts` | `fetchIdentity()` — calls Patreon API v2, parses JSON:API |
| `src/patreon/patreon.controller.ts` | `GET /patreon/me`, `GET /patreon/members`, `GET /patreon/debug` |
| `src/patreon/patreon.types.ts` | All TypeScript interfaces for Patreon API + formatted shapes |

## Patreon API Gotchas

- Membership/tier/campaign/creator data is in a flat `included[]` array (JSON:API), NOT nested in the user object. Match by ID from `data.relationships.memberships.data[].id`.
- `fields[user]`, `fields[member]` etc. must NOT be percent-encoded — build as raw string concatenation.
- The `profile` param in `passport-oauth2` `validate()` is always `{}` for Patreon — only use `accessToken`.
- `identity.memberships` scope + `?include=memberships.campaign.creator` is required to get creator info.

## TypeScript Constraints

**Frontend** (`verbatimModuleSyntax` + `erasableSyntaxOnly`):
- Use `import type` for type-only imports
- No TypeScript enums — use string union types

**Backend** (`emitDecoratorMetadata` + `isolatedModules`):
- Use `import type { Request, Response }` in controllers to avoid runtime errors

## Environment Variables

**`backend/.env`**
```
PATREON_CLIENT_ID=
PATREON_CLIENT_SECRET=
PATREON_CALLBACK_URL=http://localhost:3000/auth/patreon/callback
JWT_SECRET=
FRONTEND_URL=http://localhost:5173
PORT=3000
```

**`frontend/.env`**
```
VITE_API_URL=http://localhost:3000
```

**Patreon Developer Portal**: Register `http://localhost:3000/auth/patreon/callback` as a redirect URI.

## Frontend Key Files

| File | Purpose |
|------|---------|
| `src/hooks/useAuth.ts` | Token lifecycle — reads `?token=`, stores in localStorage, fetches `/patreon/me` |
| `src/components/LoginButton.tsx` | `<a href>` to `/auth/patreon` (must be full navigation, not fetch) |
| `src/components/PatreonDashboard.tsx` | Table: Creator / Tier / Last Payment |
| `src/types/patreon.ts` | `PatreonUser`, `FormattedMembership` interfaces |

## Known Issues / Debug

- `creatorId` and `creatorProfileUrl` returning empty — likely Patreon not returning `campaign`/`user` resources in `included[]`. Use `GET /patreon/debug` (requires auth) to inspect raw API response.
- Stale JWT detection in `useAuth`: if `memberships` is not an array, calls `logout()` automatically.
