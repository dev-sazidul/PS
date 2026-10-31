# FutureSolutionAI

Corporate website and content system for FutureSolutionAI, a software development studio. The public site, admin dashboard, and API live in one repository. Sample copy, statistics, client marks, testimonials, products, case studies, and leadership profiles are placeholders. They are labeled in the interface and in the database.

## Structure

```text
frontend/     React, Vite, TypeScript, Tailwind, Framer Motion, GSAP
backend/      FastAPI, Motor, MongoDB, JWT admin auth
docs/         Architecture and API notes
```

## Requirements

- Node.js 22+
- Python 3.12+ (developed on 3.14)
- MongoDB 7, local or via Docker

## Environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Change `JWT_SECRET` and `ADMIN_PASSWORD` before any shared or production deployment. The example password is only for local development.

Optional Cloudinary variables in `backend/.env` store uploads remotely. When they are empty, files are saved under `backend/uploads` and served from `/uploads`.

## Run locally

Start MongoDB:

```bash
docker compose up -d
```

Backend:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m app.seed
uvicorn app.main:app --reload --port 8000
```

The API creates the first administrator from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when that account does not exist. `python -m app.seed` loads demonstration content. Run it again with `--force` only when you intend to replace seeded collections and company settings.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

- Site: http://localhost:5173
- Admin: http://localhost:5173/admin/login
- API docs: http://localhost:8000/docs
- Local admin email: the value of `ADMIN_EMAIL` (example: `admin@example.com`)

The Vite dev server proxies `/api`, `/uploads`, and `/sitemap.xml` to the API.

## Tests

```bash
cd backend
pytest
cd ../frontend
npm run build
```

## Content rules

Placeholder leadership profiles use stock portraits and the name “Name to be announced.” Statistics, testimonials, client marks, and case-study figures stay marked as placeholders until an administrator clears those flags and replaces the copy. Do not treat seeded numbers as company facts.
