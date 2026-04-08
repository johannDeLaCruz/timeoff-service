# Time-Off Microservice (NestJS + SQLite)

This repository contains a full take-home implementation for managing time-off requests and synchronizing balances with an HCM source of truth.

## Stack
- NestJS
- TypeORM
- SQLite (`better-sqlite3`)
- Jest + Supertest

## Quick Start
```bash
npm install
npm run start:dev
```

Server runs on `http://localhost:3000`.

## How to demo in 2 minutes

1.   Start the API   (from this folder): `npm install` then `npm run start:dev`.

2.   Seed a balance   — `POST` `http://localhost:3000/balances/upsert` with body:
   ```json
   {
     "employeeId": "5cc605f9-f4b5-4607-9db8-89f8de5ad60d",
     "locationId": "US-NY",
     "availableDays": 10
   }
   ```

3.   Create a time-off request   — `POST` `http://localhost:3000/timeoff-requests` with body:
   ```json
   {
     "employeeId": "5cc605f9-f4b5-4607-9db8-89f8de5ad60d",
     "locationId": "US-NY",
     "days": 2,
     "idempotencyKey": "demo-1"
   }
   ```
   Expect `status: "PENDING"` and a request `id` in the response.

4.   Show balance after reservation   — `GET`  
   `http://localhost:3000/balances/5cc605f9-f4b5-4607-9db8-89f8de5ad60d/US-NY`  
   Expect `availableDays: 8` and `reservedDays: 2`.

5.   (Optional)   Approve the request — `PATCH`  
   `http://localhost:3000/timeoff-requests/<request-id>/decision` with body:
   ```json
   { "decision": "APPROVED" }
   ```
   Then `GET` the same balance URL again; `reservedDays` should return to `0`.

Use Postman or any HTTP client; set header `Content-Type: application/json` on `POST`/`PATCH` requests.

## Test Commands
```bash
npm test
npm run test:cov
```

Coverage report is generated under `coverage/`.

## API Endpoints
- `POST /balances/upsert`
- `POST /balances/batch-sync`
- `GET /balances/:employeeId/:locationId`
- `POST /timeoff-requests`
- `PATCH /timeoff-requests/:requestId/decision`

## Design Highlights
- Defensive validation before reserving leave.
- Mock HCM gateway behavior in service layer.
- Idempotency key to prevent duplicate request creation.
- Request lifecycle with balance reservation/finalization.

## Deliverables Included
- `TRD.md` (technical requirement/design document)
- Complete NestJS code
- Automated test suite and coverage output
