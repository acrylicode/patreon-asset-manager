# tox-manager

A web app that lets users log in with Patreon and see which creators they are actively supporting, their membership tier, and payment history.

## Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS v4
- **Backend**: NestJS 11, TypeScript, Passport, JWT

## Getting Started

### Prerequisites

- Node.js 20+
- A Patreon app (create one at [patreon.com/portal/registration/register-clients](https://www.patreon.com/portal/registration/register-clients))

### Setup

1. **Clone and install dependencies**

```bash
cd backend && npm install
cd ../frontend && npm install
```

2. **Configure environment**

Create `backend/.env`:
```env
PATREON_CLIENT_ID=your_client_id
PATREON_CLIENT_SECRET=your_client_secret
PATREON_CALLBACK_URL=http://localhost:3000/auth/patreon/callback
JWT_SECRET=your_random_secret
FRONTEND_URL=http://localhost:5173
PORT=3000
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:3000
```

3. **Register redirect URI** in the Patreon developer portal:
   ```
   http://localhost:3000/auth/patreon/callback
   ```

4. **Run**

```bash
# Terminal 1
cd backend && npm run start:dev

# Terminal 2
cd frontend && npm run dev
```

Visit [http://localhost:5173](http://localhost:5173).

## Features

- Login with Patreon (OAuth2)
- View active memberships: creator, tier, last payment date and status
- Session persists via localStorage (JWT, 7-day expiry)
- Logout clears session
