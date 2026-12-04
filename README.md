# EmployEase Frontend

React + Vite + Tailwind CSS frontend for the existing FastAPI Employee Management API.

## Backend contract used

- `POST /api/v1/auth/login` — OAuth2 form fields (`username`, `password`)
- `GET /api/v1/auth/me` — Bearer token; current user profile
- `GET /api/v1/employees` — authenticated; pagination, filtering, search and sorting
- `GET /api/v1/employees/{id}` — authenticated
- `POST /api/v1/employees` — ADMIN
- `PUT /api/v1/employees/{id}` — ADMIN
- `PATCH /api/v1/employees/{id}` — ADMIN (edit dialog offers a changed-fields PATCH action)
- `DELETE /api/v1/employees/{id}` — ADMIN

The UI does not expose public registration. Note: the uploaded backend currently leaves `POST /api/v1/auth/register` public; hiding it in the UI does not secure that API route.

## Setup

1. Install Node.js compatible with your Vite version.
2. Copy `.env.example` to `.env`.
3. Set `VITE_API_BASE_URL=http://127.0.0.1:8000`.
4. Run `npm install`.
5. Start the backend.
6. Run `npm run dev`.

## Commands

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build

## Notes

- Employee fields match the backend schema: `name`, `email`, `department`, `salary`, `phone_no`.
- No status, attendance, department CRUD, or user-administration screens are invented because the uploaded API does not expose those operations.
- Employee creation, full update and deletion are displayed only for ADMIN users. The backend remains the authority and enforces permissions.
- Dashboard statistics are derived from the employee list response. The backend does not expose a dedicated dashboard statistics endpoint.
- The Axios client sends the JWT as `Authorization: Bearer <token>`.
