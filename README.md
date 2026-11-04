# FutureSolutionAI

Corporate website and content system for FutureSolutionAI, a software development studio. The public site and the admin dashboard are one Next.js application backed by a SQLite file. Sample copy, statistics, client marks, testimonials, products, case studies, and leadership profiles are placeholders. They are labeled in the interface and in the database.

## Structure

```text
web/                 Next.js app: public site, admin dashboard, and all server logic
  src/app/           Routes. Pages read data on the server; forms and admin edits use Server Actions
  src/server/        Database, validation, auth, uploads. Server-only code, never sent to the browser
  src/views/         Page components for the public site
  src/admin/         Admin dashboard components
  scripts/seed.ts    Loads demonstration content
  tests/             Tests for the server layer
  Dockerfile         Production image
docker-compose.yml   Runs the image with a volume for the database and uploads
.github/workflows/   CI/CD: tests every change, deploys main to the VPS over SSH
docs/                VPS setup guide
```

There is no public REST API. Pages call functions in `src/server/` directly, and the contact form, job applications, and every admin change go through Next.js Server Actions.

## Requirements

- Node.js 22 or newer
- A persistent disk for the SQLite file and uploads. SQLite does not work on serverless hosts such as Vercel or Netlify, where the file system is temporary. Use a VPS, a container with a mounted volume, or any host that runs `next start` as a long-lived process.

## Run locally

```bash
cd web
cp .env.example .env.local
npm install
npm run seed
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin/login, with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env.local`

The database is created at `web/data/fsolution.db` on first use. `npm run seed` loads demonstration content into empty tables only. Run `npm run seed -- --force` to replace seeded tables and the company settings.

In development, a missing `JWT_SECRET` falls back to a temporary random key, so admin sessions end when the dev server restarts.

## Production

```bash
cd web
npm ci
npm run build
npm run seed        # first deployment only
npm start
```

Before starting:

- Set `JWT_SECRET` to at least 32 random characters. The server exits at startup if it is missing or weak.
- Set `ADMIN_PASSWORD` to a real password. The example value is refused in production.
- Set `NEXT_PUBLIC_SITE_URL` before `npm run build`, because it is fixed into the build.
- Point `DATABASE_PATH` and `UPLOAD_DIR` at a persistent volume and back that folder up. The `.db` file holds all content, inquiries, and applications.
- Serve the site over HTTPS behind a reverse proxy that sets `X-Forwarded-For`; rate limits use it. Session cookies are `Secure` in production.

Run a single instance. Rate limits are kept in memory, and SQLite expects one writer process.

## Docker

```bash
cp .env.example .env    # in the repository root; fill in JWT_SECRET and ADMIN_PASSWORD
docker compose up -d --build
```

- Site: http://localhost:3000 (change the host port with `PORT` in `.env`)
- Admin: http://localhost:3000/admin/login, with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`

The database and uploads live in the `fsolution-data` volume, mounted at `/app/data`. On the first start, with an empty volume, the container loads the starter content and creates the administrator. Set `SEED_ON_FIRST_START=false` to start with empty tables. Later starts leave the data alone.

- `SITE_URL`, `SITE_NAME`, and `MAX_UPLOAD_MB` are fixed into the image. Rebuild with `docker compose up -d --build` after changing them.
- Logs: `docker compose logs -f web`
- Load starter content into empty tables again: `docker compose exec web node seed.cjs`
- Back up the database: `docker compose cp web:/app/data ./backup` (stop the container first, or copy all three `fsolution.db*` files together)
- `docker compose down` keeps the volume. `docker compose down -v` deletes the database and uploads.

The image runs as a non-root user and listens on port 3000. Put it behind an HTTPS reverse proxy for a public site. Session cookies are `Secure`, so sign-in works over HTTPS and on `http://localhost`. To sign in over plain HTTP on a private network address, set `COOKIE_SECURE=false`.

## Deploy from GitHub

`.github/workflows/deploy.yml` runs the typecheck, tests, and a build on every pull request and every push to `main`. After a push to `main`, or a manual run from the Actions tab, it builds the Docker image on GitHub, copies the image and `docker-compose.yml` to the VPS over SSH, and restarts the site. The VPS needs only Docker and its `.env` file. It never fetches source code or uses an image registry.

To set up a new VPS (Docker, Nginx, HTTPS, firewall, deploy user) and connect it to GitHub, follow [docs/vps-setup.md](docs/vps-setup.md).

### Releases and rollback

Each deploy waits for the container's health check. If the new release is not healthy within 3 minutes, the workflow starts the image that was running before and the run fails. The database volume (`fsolution_fsolution-data`) is not touched by deploys.

On the VPS, in `/var/www/fsolution`:

- Show the commit that is running: `docker inspect fsolution-web --format '{{ index .Config.Labels "org.opencontainers.image.revision" }}'`
- Go back to the previous release: `docker tag fsolution-web:previous fsolution-web:latest && docker compose up -d --no-build`
- Logs: `docker compose logs -f web`

## Tests

```bash
cd web
npm test            # server layer: database, validation, auth, uploads, rate limits
npm run typecheck
npm run build
```

## Content rules

Placeholder leadership profiles use stock portraits and the name “Name to be announced.” Statistics, testimonials, client marks, and case-study figures stay marked as placeholders until an administrator clears those flags and replaces the copy. Do not treat seeded numbers as company facts.
