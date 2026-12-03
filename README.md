# SA Attendance Management System

A starter attendance management app with a React/Vite frontend and an Express/MongoDB backend.

## Requirements

- Node.js 20 or newer
- MongoDB running locally, or a MongoDB connection string

## Run the backend

```powershell
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health` to confirm it is up.

## Run the frontend

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The frontend reads `VITE_API_URL` and defaults to `http://localhost:5000/api`.

## Configuration

Backend settings are in `backend/.env`. Replace the local placeholder values before using this beyond a development machine. Never commit real passwords, tokens, or database credentials.

## Project layout

```text
frontend/  React app, pages, shared components, API client, and styles
backend/   Express API, MongoDB model, controller, routes, and middleware
```

This is a starting point. Authentication, role permissions, and persistent attendance workflows still need to be added before real-world use.
