# Uber App

A ride-hailing backend built with Node.js. Passengers request rides, nearby drivers are notified in real time, and the first driver to accept gets the booking.

## How it works

1. A passenger posts a ride request (`POST /api/v1/passenger/ride`). The booking is saved in MongoDB with its distance and fare.
2. The API finds drivers within 5 km using a Redis geo index (`GEORADIUS`).
3. The API asks the WebSocket server to push a `new-ride-notification` to those drivers. It stores their ids in a Redis set, `notifiedDrivers:<bookingId>`.
4. A driver confirms the ride (`POST /api/v1/booking/:bookingId/confirm`). Only drivers who were notified can accept, and an atomic update ensures only one wins.
5. The other drivers get a `remove-ride-notification` event, and the passenger gets a `ride-confirmed` event with the driver's details.

## Structure

```
backend/           Express API: auth, driver location, passenger rides, booking confirmation
websocker-server/  Socket.IO server + HTTP endpoints the API calls to push events
docker-compose.yml Redis
```

| Service            | Default port | Stack                                    |
| ------------------ | ------------ | ---------------------------------------- |
| `backend`          | 5005         | Express 5, Mongoose, Redis, JWT, Winston |
| `websocker-server` | 3005         | Express 5, Socket.IO, Redis              |

## Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io)
- Docker (for Redis)
- MongoDB running locally on `mongodb://localhost:27017` (not included in `docker-compose.yml`)

## Getting started

```bash
# 1. Start Redis on :6379
docker compose up -d redis

# 2. API
cd backend
cp .env.example .env      # then set JWT_SECRET
pnpm install
pnpm dev                  # nodemon; use `pnpm start` for plain node

# 3. WebSocket server (in another terminal)
cd websocker-server
pnpm install
pnpm dev
```

Check the API is up: `curl http://localhost:5005/health`

### Environment

`backend/.env`

| Variable               | Default                              | Notes                          |
| ---------------------- | ------------------------------------ | ------------------------------ |
| `PORT`                 | `5005`                               |                                |
| `MONGO_URI`            | `mongodb://localhost:27017/uber_app` |                                |
| `REDIS_URI`            | `redis://localhost:6379`             |                                |
| `WEBSOCKET_SERVER_URL` | `http://localhost:3005`              | Where the API sends push calls |
| `JWT_SECRET`           | `secret`                             | Set your own                   |
| `JWT_EXPIRES_IN`       | `1h`                                 |                                |
| `JWT_ISSUER`           | `uber-backend`                       |                                |
| `JWT_AUDIENCE`         | `uber-clients`                       |                                |

`websocker-server` reads `PORT` (default `3005`) and connects to Redis on the default `localhost:6379`.

## API

Base path: `/api/v1`. Protected routes need `Authorization: Bearer <token>`.

| Method | Path                          | Auth      | Description                                                                                 |
| ------ | ----------------------------- | --------- | ------------------------------------------------------------------------------------------- |
| POST   | `/auth/sign-up`               | –         | Create a user (`name`, `email`, `password`, `phone`, `role`: `driver` or `passenger`)       |
| POST   | `/auth/login`                 | –         | Returns a JWT for `email` + `password`                                                      |
| GET    | `/auth/me`                    | any user  | Current user's profile                                                                      |
| POST   | `/drivers/location`           | driver    | Update location: `{ "latitude": 12.9, "longitude": 77.6 }`                                  |
| POST   | `/passenger/ride`             | passenger | Request a ride: `{ "source": {latitude, longitude}, "destination": {latitude, longitude} }` |
| POST   | `/booking/:bookingId/confirm` | driver    | Accept a ride you were notified about                                                       |

Other: `GET /health` returns `{ status: "UP", uptime }`.

Fare is `BASIC_FARE * (distance_km + RATE_PER_KM)`, with the constants in `backend/src/config/constants.js`.

## WebSocket server

### Socket.IO events

| Direction          | Event                      | Payload                           |
| ------------------ | -------------------------- | --------------------------------- |
| client → server    | `driver-login`             | `{ driverId }`                    |
| client → server    | `passenger-login`          | `{ passengerId }`                 |
| server → driver    | `login-success`            | `{ message, driverId }`           |
| server → driver    | `new-ride-notification`    | `{ rideId, rideInfo, timestamp }` |
| server → driver    | `remove-ride-notification` | `{ rideId }`                      |
| server → passenger | `passenger-login-success`  | `{ message, passengerId }`        |
| server → passenger | `ride-confirmed`           | `{ rideId, driver, timestamp }`   |

Socket ids are kept in Redis hashes (`driverSockets`, `passengerSockets`) and cleaned up on disconnect.

### Internal HTTP endpoints

Called by the API, not by clients. They are unauthenticated, so keep this server off the public internet.

| Method | Path                            | Body                                |
| ------ | ------------------------------- | ----------------------------------- |
| POST   | `/api/notify-drivers`           | `{ rideId, rideInfo, driverIds[] }` |
| POST   | `/api/remove-ride-notification` | `{ rideId, driverIds[] }`           |
| POST   | `/api/notify-passenger`         | `{ passengerId, rideId, driver }`   |

### Test pages

With the WebSocket server running:

- Driver: http://localhost:3005/
- Passenger: http://localhost:3005/passenger

## Trying the flow

1. Sign up one driver and one passenger, then log in as each to get tokens.
2. Open the driver page, log in with the driver's id, and send a location with `POST /drivers/location`.
3. Open the passenger page and log in with the passenger's id.
4. As the passenger, `POST /passenger/ride`. The driver page receives the ride.
5. As the driver, `POST /booking/<rideId>/confirm`. The passenger page receives `ride-confirmed`.
