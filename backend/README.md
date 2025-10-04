# Task Backend — PostgreSQL (Supabase / Neon) Boilerplate

## What this is
A ready-to-run Node.js + Express backend implementing:
- Auth (signup/login) with JWT
- Tasks (CRUD) protected by JWT
- PostgreSQL (works with Supabase, Neon, Railway, PlanetScale, or any Postgres DB)

## Files included
- `src/` — application source
- `.env.example` — copy to `.env` and update
- `migrations/` — SQL to create tables
- `package.json` — dependencies

## Quick setup (Supabase)
1. Create a free Supabase project and copy the `DATABASE_URL` (Settings -> Database -> Connection string).
2. In your project folder, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Replace `DATABASE_URL`, `JWT_SECRET`, and other values as needed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run DB migration (creates tables):
   ```bash
   psql "$DATABASE_URL" -f migrations/init.sql
   ```
   Or use Supabase SQL editor to run `migrations/init.sql`.
5. Start in dev mode:
   ```bash
   npm run dev
   ```
6. Frontend: set `YOUR_API_URL` to `http://localhost:3000` in frontend config.

## Endpoints
- `POST /auth/signup` — { email, password, name }
- `POST /auth/login` — { email, password }
- `GET /tasks` — Auth required
- `POST /tasks` — Auth required
- `PUT /tasks/:taskId` — Auth required
- `DELETE /tasks/:taskId` — Auth required
- `GET /profile` — Auth required
- `PUT /profile` — Auth required

JWT is expected in `Authorization: Bearer <token>` header.

## Notes
- This project uses `pg` for DB connections and plain SQL queries.
- For production, rotate secrets and enable HTTPS.
