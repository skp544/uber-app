# Uber App

A ride-hailing app. Node.js/Express API backed by MongoDB and Redis.

## Structure

- `backend/` – Express API (auth, drivers, booking)
- `frontend/` – client app (not started yet)
- `docker-compose.yml` – Redis

## Getting started

```bash
docker compose up -d redis      # start Redis on :6379
cd backend
pnpm install
pnpm dev                        # nodemon; use `pnpm start` for plain node
```

### Environment (`backend/.env`)

```
PORT=
MONGO_URI=
REDIS_URI=redis://localhost:6379
JWT_SECRET=
JWT_EXPIRES_IN=
LOG_LEVEL=
```

## API routes

Mounted from `backend/src/routes/index.js`:

- `/auth` – signup, login, profile
- `/drivers`
- `/booking`
