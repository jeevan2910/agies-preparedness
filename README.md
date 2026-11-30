# Aegis Preparedness & Emergency Response

A responsive React + Vite frontend prototype for emergency incident coordination.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this folder and open it in VS Code.
3. Open Terminal in this folder and run:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` (optional for demo mode).
5. Start the app:
   ```bash
   npm run dev
   ```
6. Open the local URL printed by Vite.

## Demo mode
The app starts in **DEMO MODE** with browser-local sample data. It is not connected to a backend and demo login is not secure. Data changes are kept in `localStorage` on this browser.

- Official: `official@aegis.demo` / `AegisDemo1!`
- Responder: `responder@aegis.demo` / `AegisDemo1!`

Use the role selector on registration to create another demo account. Demo account passwords are only for this prototype.

## Role permissions
- **Official:** dashboard, incident reporting/management, resource inventory, allocate resource and dispatch response, monitor all responses.
- **Responder:** dashboard, assigned responses, response status updates, field notes. Cannot access incident/resource management or dispatch actions.
- Protected routes and actions are checked in the frontend demo. **This is not backend authorization.** A production backend must enforce role permissions on every protected endpoint.

## Backend integration status
JWT, database persistence, and microservice integration are **not implemented or tested** in this frontend. The API layer is organized under `src/services/` and reads `VITE_API_BASE_URL`. Set `VITE_DEMO_MODE=false` only after implementing the endpoints and auth contract below; until then the UI remains a demo.

### Suggested API Gateway contract to connect
These are integration targets, not claims that endpoints currently exist:
- `POST /auth/register` — `{ name, email, password, role }`
- `POST /auth/login` — `{ email, password }`, response `{ token, user: { id, name, email, role } }`
- `GET /incidents`, `POST /incidents`, `PATCH /incidents/:id`
- `GET /resources`, `POST /resources`, `PATCH /resources/:id`
- `GET /responses`, `POST /responses`, `PATCH /responses/:id` (status / notes)
- `GET /activity`

Protected API calls should attach `Authorization: Bearer <token>`. The current `api.js` helper supports this header. Connect the gateway routes and response shapes to your actual Spring Boot services before switching out of demo mode.

## Structure
- `src/auth/` session and route protection
- `src/components/` shared app shell and UI
- `src/pages/` screens
- `src/services/` API modules
- `src/data/` sample data and local demo persistence
