# FSolution project documentation

## Architecture

The public site and admin dashboard are a Next.js application in `web/`. They call the NestJS API in `api/`. NestJS stores content in MongoDB. Uploaded images stay on local disk unless Cloudinary credentials are set.

Authentication is JWT, issued by `POST /api/v1/auth/login`. Mutating content routes and all inquiry/application reads require an administrator token. Public visitors can read published content and submit inquiries or job applications.

Company name, hero, statistics, technologies, gallery, about text, legal pages, and homepage section copy live in one `company_settings` document so the homepage can be edited without a deploy.

## MongoDB collections

| Collection | Purpose |
| --- | --- |
| `admins` | Hashed administrator passwords and roles |
| `services` | Service catalog |
| `industries` | Industry pages |
| `products` | Product catalog |
| `projects` | Portfolio cards |
| `case_studies` | Long-form project narratives |
| `team_members` | Leadership profiles, including placeholder flags |
| `testimonials` | Quotes, including sample flags |
| `resources` | Blog, insights, news, whitepapers, tutorials, case-study notes |
| `job_openings` | Career listings |
| `job_applications` | Applications submitted from the site |
| `contact_inquiries` | Project inquiry form submissions |
| `company_settings` | Singleton document `_id: "company"` |

Slug collections have a unique index on `slug`. Inquiries and applications are indexed by `created_at` and `status`. Timestamps are stored on each document.

## API

| Method | Path | Access |
| --- | --- | --- |
| GET | `/api/v1/health` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/me` | Admin |
| POST | `/api/v1/auth/change-password` | Admin |
| GET | `/api/v1/settings` | Public |
| PUT | `/api/v1/settings` | Admin |
| GET | `/api/v1/navigation` | Public |
| GET | `/api/v1/homepage` | Public |
| GET | `/api/v1/analytics/overview` | Admin |
| POST | `/api/v1/uploads` | Admin, images |
| POST | `/api/v1/uploads/public` | Public résumé/image upload, size limited |
| GET | `/sitemap.xml` | Public |

Content collections use the same pattern. `{collection}` is one of `services`, `industries`, `products`, `projects`, `case-studies`, `team`, `testimonials`, `resources`, `job-openings`, `inquiries`, `job-applications`.

| Method | Path | Access |
| --- | --- | --- |
| GET | `/api/v1/{collection}` | Public for published content. Inquiries and applications require admin. |
| GET | `/api/v1/{collection}/{id-or-slug}` | Public published record, or admin |
| POST | `/api/v1/{collection}` | Admin, except inquiries and applications which accept public submissions |
| PUT | `/api/v1/{collection}/{id-or-slug}` | Admin |
| DELETE | `/api/v1/{collection}/{id-or-slug}` | Admin |

List queries accept `q`, `page`, `page_size`, `featured`, `category`, `industry`, and `department` where those fields exist. Administrators can pass `include_unpublished=true`.

Public inquiry and application forms include a honeypot field named `fax_number`. A filled honeypot is accepted and not stored.

## Frontend routes

`/`, `/about`, `/services`, `/services/:slug`, `/industries`, `/industries/:slug`, `/products`, `/products/:slug`, `/work`, `/work/:slug`, `/case-studies`, `/case-studies/:slug`, `/resources`, `/resources/:slug`, `/leadership`, `/careers`, `/careers/:slug`, `/contact`, `/privacy`, `/terms`.

Admin routes live under `/admin`.

## Environment

See `api/.env.example` and `web/.env.example`.

| Variable | Role |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB` | Database name |
| `JWT_SECRET` | Signing key for admin tokens |
| `JWT_EXPIRE_MINUTES` | Token lifetime |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | Initial administrator, created only if missing |
| `CORS_ORIGINS` | Allowed browser origins |
| `SITE_URL` | Absolute site URL used in the sitemap |
| `UPLOAD_DIR` / `MAX_UPLOAD_MB` | Local upload storage and limit |
| `CLOUDINARY_*` | Optional remote image storage |
| `NEXT_PUBLIC_API_URL` | Browser API prefix, `/api/v1` in local development |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for meta tags |
| `API_INTERNAL_URL` | API origin used by the Next.js server |

## Seed data

`npm run seed` in `api/` inserts demonstration documents when a collection is empty. `npm run seed -- --force` deletes and replaces those collections and the company settings document. Seed records set `is_sample` or `is_placeholder`. The public site shows those labels.

## Security notes

Passwords are hashed with bcrypt. Production credentials are not hard-coded. The example password in `.env.example` must be changed before deployment. The API warns on startup when the JWT secret or admin password still contains the example placeholder text.
