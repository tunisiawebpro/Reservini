# Reservini

## Database setup

The backend uses PostgreSQL. Set `DATABASE_URL` in `backend/.env` before running Prisma commands.

To seed products, run `npm run db:seed` from `backend`. To also create or reset an admin in a new database, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the backend environment first. Seeding promotes an existing account with that email and sets its password to `ADMIN_PASSWORD`. Do not commit credentials.

The card-only studio starts at five cards and the API enforces the same minimum. The studio lets customers choose the card orientation, template, branding, and layout before adding a design to their cart.

## Deploy the API with Vercel

The Vercel project serves the static site from `frontend/` and the Express API from `api/index.js`. Vercel rewrites `/api/v1/*` requests to that function and builds Prisma Client with `npm run vercel-build`; no Cloudflare Tunnel or local backend process is needed in production.

In the Vercel project settings, add these environment variables for Production (and Preview/Development if needed):

- `DATABASE_URL`: Supabase Transaction Pooler connection string for serverless use. For this Prisma 5 project, append `?pgbouncer=true&connection_limit=1` (or use `&` if the URL already has query parameters).
- `JWT_SECRET`: a private, randomly generated secret.
- `COOKIE_SECRET`: a separate private, randomly generated secret.
- `RESEND_API_KEY`: optional; needed to send verification and password-reset emails.

Do not put database credentials or application secrets in frontend files or commit them. After configuring the variables, redeploy and check `/api/v1/health`. Keep database schema changes explicit; the Vercel build only generates Prisma Client and does not run `db push`.

Supabase Free projects may pause after a week of low activity. A paid Supabase plan is needed if the database must not pause due to inactivity.
