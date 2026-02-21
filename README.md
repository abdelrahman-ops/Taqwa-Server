# تقوى Server API

Backend API for the **تقوى** app, built with Express, TypeScript, MongoDB, and JWT auth.

## Overview

The server provides:
- User authentication (register/login/me)
- Daily log CRUD and stats
- Quran goal management and schedule generation
- Health check endpoint

## Tech Stack

- Node.js
- Express
- TypeScript
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs

## Requirements

- Node.js 18+
- npm 9+
- MongoDB (local or remote)

## Install

From the `server` directory:

```bash
npm install
```

## Environment Variables

Create a `.env` file in `server/`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taqwa
JWT_SECRET=change-this-in-production
```

Notes:
- If `MONGODB_URI` is missing, the app falls back to `mongodb://localhost:27017/ramadan-habits`.
- If `JWT_SECRET` is missing, a default dev secret is used. Set a strong value in production.

## Run (Development)

```bash
npm run dev
```

Default server URL:
- `http://localhost:5000`

## Build

```bash
npm run build
```

## Start (Production)

```bash
npm run start
```

## API Routes

Base path: `/api`

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me` (Bearer token required)

### Daily Log
- `GET /daily-log` (auth)
- `GET /daily-log/:date` (auth)
- `PUT /daily-log/:date` (auth)
- `GET /daily-log/stats/summary` (auth)

### Quran Goal
- `GET /quran-goal` (auth)
- `PUT /quran-goal` (auth)
- `GET /quran-goal/schedule` (auth)

### Health
- `GET /health`

## Key Folders

```text
src/
  middleware/
  models/
  routes/
```

## Auth Header Format

Use this header for protected endpoints:

```http
Authorization: Bearer <token>
```
