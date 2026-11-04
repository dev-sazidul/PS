# FSolution project documentation

## Architecture

One Next.js application in `web/` serves the public site and the admin dashboard. Data lives in a SQLite file read through `better-sqlite3`. There is no separate API server and no public REST API.

- **Reads.** Server components call functions in `src/server/content.ts` (public, published records only) or `src/server/repository.ts` (admin). Pages are rendered on every request, so an admin edit appears on the next page load.
- **Writes.** Server Actions in `src/app/actions/forms.ts` (contact form, job applications) and `src/app/admin/actions.ts` (everything in the dashboard). Next.js rejects Server Action calls from other origins.
- **Files.** Uploaded images are served by `src/app/uploads/[file]/route.ts`. Résumés are stored outside the public folder and served only to administrators by `src/app/admin/files/[file]/route.ts`.

Everything under `src/server/` imports `server-only`, so it cannot be bundled into browser code.

## Database

`src/server/db.ts` opens the file at `DATABASE_PATH` (default `data/fsolution.db`), turns on WAL mode, and applies migrations recorded in `PRAGMA user_version`. Add schema changes to the end of the `MIGRATIONS` list; never edit a released step.

Every content type has its own table with the same shape:

| Column | Purpose |
| --- | --- |
| `id` | Random UUID |
| `slug` | Unique; `NULL` for types without pages |
| `data` | The validated record as JSON |
| `created_at`, `updated_at` | ISO 8601 timestamps |

Filters, search, and sorting use `json_extract` on `data`. Every write is validated by the zod schemas in `src/server/schemas.ts`, which drop unknown fields and cap text and list sizes.

| Table | Admin key | Public path |
| --- | --- | --- |
| `services` | `services` | `/services/{slug}` |
| `industries` | `industries` | `/industries/{slug}` |
| `products` | `products` | `/products/{slug}` |
| `projects` | `projects` | `/work/{slug}` |
| `case_studies` | `case-studies` | `/case-studies/{slug}` |
| `team_members` | `team` | Leadership page |
| `testimonials` | `testimonials` | Homepage |
| `resources` | `resources` | `/resources/{slug}` |
| `job_openings` | `job-openings` | `/careers/{slug}` |
| `contact_inquiries` | `inquiries` | Admin only |
| `job_applications` | `job-applications` | Admin only |
| `admins` | — | Email, bcrypt hash, role, session version |
| `settings` | — | One row, `id = 'company'`: company details, homepage copy, legal text |

Company settings are stored over the defaults in `src/server/catalog.json`, so a field missing from the database falls back to the default text.

## Server Actions

| Action | Who | What it does |
| --- | --- | --- |
| `submitInquiry` | Public | Saves a contact inquiry. 5 per 10 minutes per address |
| `submitApplication` | Public | Saves an application and optional résumé for a published role. 5 per 10 minutes per address |
| `login` | Public | Signs in. 10 attempts per 15 minutes per address |
| `logout` | Admin | Ends the session |
| `changePassword` | Admin | Changes the password and signs out every other session |
| `saveResource`, `deleteResource` | Admin | Create, update, or delete content |
| `setSubmissionStatus`, `deleteSubmission` | Admin | Inbox status; deleting an application also deletes its résumé |
| `saveSettings` | Admin | Company and homepage settings |
| `uploadImage` | Admin | Stores an image and returns its URL |

Both public forms include a hidden honeypot field named `fax_number`. A filled honeypot gets the normal success response and nothing is stored.

## Authentication

Administrators sign in at `/admin/login`. A successful login sets an httpOnly, SameSite=Lax cookie holding a signed JWT (HS256, `JWT_SECRET`) with the admin id and a session version. Changing the password increments the version, which ends every other session. Every admin page and every admin action checks the session itself; layouts are not trusted for that because they do not re-render on client navigation.

The first administrator is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when no administrator exists, either by `npm run seed` or on the first sign-in attempt.

## Uploads

Upload types are detected from the file's first bytes; the type the browser claims is ignored. Images may be PNG, JPEG, GIF, or WebP. Résumés may be PDF, PNG, JPEG, or WebP. The size limit is `MAX_UPLOAD_MB` (default 8). Files are saved under random names, so a stored name is never derived from user input. When Cloudinary variables are set, images go to Cloudinary; résumés always stay on the server.

## Public routes

`/`, `/about`, `/services`, `/services/:slug`, `/industries`, `/industries/:slug`, `/products`, `/products/:slug`, `/work`, `/work/:slug`, `/case-studies`, `/case-studies/:slug`, `/resources`, `/resources/:slug`, `/leadership`, `/careers`, `/careers/:slug`, `/contact`, `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt`.

Unknown or unpublished slugs return 404. Detail pages are only reachable by slug, so each record has one public URL.

## Admin routes

`/admin`, `/admin/settings`, `/admin/inquiries`, `/admin/applications`, `/admin/{admin key}`, `/admin/{admin key}/{id or "new"}`. Lists show 50 records per page.

## Environment

See `web/.env.example`.

| Variable | Role |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for meta tags and the sitemap. Fixed at build time |
| `NEXT_PUBLIC_SITE_NAME` | Brand name appended to page titles |
| `DATABASE_PATH` | SQLite file. Must be on a persistent disk |
| `UPLOAD_DIR` / `MAX_UPLOAD_MB` | Upload storage and size limit |
| `JWT_SECRET` | Session signing key. Required in production, at least 32 characters |
| `SESSION_MINUTES` | Session lifetime (default 480) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | First administrator, created only when none exists |
| `CLOUDINARY_*` | Optional remote image storage |
| `COOKIE_SECURE` | Set to `false` only to run a production build over plain HTTP on a private network |

## Security notes

- Passwords are hashed with bcrypt (12 rounds). Unknown emails still run a hash comparison, so response time does not reveal which accounts exist.
- Every response carries `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and a Content-Security-Policy. Uploaded files are served with a sandboxing policy.
- Rate limits are held in memory and keyed by the address in `X-Forwarded-For`. Deploy behind a reverse proxy that sets that header, and run one instance.
- HSTS is not set by the app. Set it at the HTTPS proxy.
