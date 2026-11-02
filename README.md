# FutureSolutionAI

Corporate website and content system for FutureSolutionAI, a software development studio. The public site, admin dashboard, and API live in one repository. Sample copy, statistics, client marks, testimonials, products, case studies, and leadership profiles are placeholders. They are labeled in the interface and in the database.

## Structure

```text
web/          Next.js, React, TypeScript, Tailwind. Server-rendered public site and admin.
api/          NestJS REST API, MongoDB, JWT admin auth
frontend/     Previous Vite client, kept as the pre-migration source
backend/      Previous FastAPI service, kept as the pre-migration source
docs/         Architecture and API notes
```

The public routes, admin dashboard, MongoDB collections, and visual design are unchanged. Next.js renders the existing interface on the server and adds canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and JSON-LD. NestJS serves the same `/api/v1` contract the pages already call.

## Requirements

- Node.js 22+
- MongoDB 7, local or via Docker

## Environment

```bash
cp api/.env.example api/.env
cp web/.env.example web/.env.local
```

Change `JWT_SECRET` and `ADMIN_PASSWORD` before any shared or production deployment. The example password is only for local development.

Optional Cloudinary variables in `api/.env` store uploads remotely. When they are empty, files are saved under `api/uploads` and served from `/uploads`.

## Run locally

Start MongoDB:

```bash
docker compose up -d
```

On a machine without Docker, MongoDB 7 can be installed with Homebrew: `brew install mongodb-community@7.0` and `brew services start mongodb-community@7.0`.

API:

```bash
cd api
npm install
npm run seed
npm run start:dev
```

The API creates the first administrator from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when that account does not exist. `npm run seed` loads demonstration content only into empty collections. Run it with `-- --force` only when you intend to replace seeded collections and company settings.

Website:

```bash
cd web
npm install
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin/login
- Health: http://127.0.0.1:8000/api/v1/health
- Local admin email: the value of `ADMIN_EMAIL` (example: `admin@example.com`)

The Next.js dev server proxies `/api` and `/uploads` to the NestJS API. Server components also call `API_INTERNAL_URL` directly so the first HTML response already contains page content.

## Tests

```bash
cd api
npm run build
cd ../web
npm run build
```

## Content rules

Placeholder leadership profiles use stock portraits and the name “Name to be announced.” Statistics, testimonials, client marks, and case-study figures stay marked as placeholders until an administrator clears those flags and replaces the copy. Do not treat seeded numbers as company facts.
