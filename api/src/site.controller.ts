import { Body, Controller, Get, Header, HttpException, Post, Put, Req, Res, UploadedFile, UseInterceptors } from "@nestjs/common"
import { FileInterceptor } from "@nestjs/platform-express"
import { memoryStorage } from "multer"
import { Request, Response } from "express"
import { requireAdmin, requireDatabase } from "./auth"
import { getSettings } from "./config"
import catalog from "./data/catalog.json"
import { databaseConnected, getDb } from "./database"
import { published, serialize, validationDetail } from "./repository"
import { settingsSchema } from "./schemas"
import { ensureUploadDir, saveUpload, UploadFile } from "./storage"
import { utcnow } from "./text"

const STATIC_PATHS = ["", "/about", "/services", "/industries", "/products", "/work", "/case-studies", "/resources", "/leadership", "/careers", "/contact", "/privacy", "/terms"]
const COLLECTION_ROUTES: [string, string][] = [
  ["services", "/services"],
  ["industries", "/industries"],
  ["products", "/products"],
  ["projects", "/work"],
  ["case_studies", "/case-studies"],
  ["resources", "/resources"],
  ["job_openings", "/careers"],
]

function presentSettings(document: Record<string, unknown> | null) {
  const base = structuredClone(catalog.settings) as Record<string, unknown>
  if (!document) return base
  for (const [key, value] of Object.entries(document)) {
    if (key === "_id" || key === "id") continue
    const current = base[key]
    if (value && typeof value === "object" && !Array.isArray(value) && current && typeof current === "object" && !Array.isArray(current) && !(value instanceof Date)) {
      base[key] = { ...(current as Record<string, unknown>), ...(value as Record<string, unknown>) }
    } else if (key !== "created_at" && key !== "updated_at") {
      base[key] = value instanceof Date ? value.toISOString() : value
    }
  }
  base.id = String(document._id ?? "company")
  for (const stamp of ["created_at", "updated_at"] as const) {
    const value = document[stamp]
    if (value instanceof Date) base[stamp] = value.toISOString()
  }
  return base
}

async function navigationItems(collection: string, fields: string[]) {
  const projection = Object.fromEntries(fields.map((field) => [field, 1]))
  const items = await getDb().collection(collection).find({ published: true }, { projection }).sort({ order: 1, created_at: -1 }).limit(100).toArray()
  return items.map((item) => serialize(item) ?? {})
}

const uploadInterceptor = FileInterceptor("file", { storage: memoryStorage(), limits: { fileSize: 12 * 1024 * 1024 } })

function companySettings() {
  return getDb().collection<{ _id: string } & Record<string, unknown>>("company_settings")
}

@Controller()
export class SiteController {
  @Get("settings")
  async readSettings() {
    requireDatabase()
    const document = await companySettings().findOne({ _id: "company" })
    return presentSettings(document)
  }

  @Put("settings")
  async writeSettings(@Req() req: Request, @Body() body: unknown) {
    requireDatabase()
    await requireAdmin(req)
    const parsed = settingsSchema.safeParse(body)
    if (!parsed.success) throw new HttpException({ detail: validationDetail(parsed.error) }, 422)
    const now = utcnow()
    const data = { ...parsed.data, updated_at: now }
    await companySettings().updateOne({ _id: "company" }, { $set: data, $setOnInsert: { created_at: now } }, { upsert: true })
    const document = await companySettings().findOne({ _id: "company" })
    return presentSettings(document)
  }

  @Get("navigation")
  async navigation() {
    requireDatabase()
    const document = await companySettings().findOne({ _id: "company" })
    return {
      settings: presentSettings(document),
      services: await navigationItems("services", ["title", "slug", "summary", "icon", "featured", "order"]),
      industries: await navigationItems("industries", ["title", "slug", "summary", "icon", "image_url", "featured", "order"]),
      products: await navigationItems("products", ["name", "slug", "tagline", "summary", "mark_color", "featured", "order"]),
      resources: await navigationItems("resources", ["title", "slug", "category", "excerpt", "featured", "order"]),
    }
  }

  @Get("homepage")
  async homepage() {
    requireDatabase()
    const document = await companySettings().findOne({ _id: "company" })
    return {
      settings: presentSettings(document),
      services: await published("services"),
      industries: await published("industries"),
      products: await published("products"),
      projects: await published("projects", 8),
      case_studies: await published("case_studies", 8),
      team: await published("team_members"),
      testimonials: await published("testimonials"),
      resources: await published("resources", 8),
      jobs: await published("job_openings", 8),
    }
  }

  @Get("analytics/overview")
  async analytics(@Req() req: Request) {
    requireDatabase()
    await requireAdmin(req)
    const db = getDb()
    const names = ["services", "industries", "products", "projects", "case_studies", "team_members", "testimonials", "resources", "job_openings", "job_applications", "contact_inquiries"]
    const counts: Record<string, number> = {}
    for (const name of names) counts[name] = await db.collection(name).countDocuments()
    const recent = await db.collection("contact_inquiries").find().sort({ created_at: -1 }).limit(6).toArray()
    return {
      counts,
      inquiries: {
        total: counts.contact_inquiries,
        new: await db.collection("contact_inquiries").countDocuments({ status: "new" }),
        in_review: await db.collection("contact_inquiries").countDocuments({ status: "in_review" }),
      },
      applications: {
        total: counts.job_applications,
        new: await db.collection("job_applications").countDocuments({ status: "new" }),
      },
      recent_inquiries: recent.map((item) => serialize(item) ?? {}),
      note: "This overview counts records stored in MongoDB. It is not website traffic analytics.",
    }
  }

  @Post("uploads")
  @UseInterceptors(uploadInterceptor)
  async uploadImage(@Req() req: Request, @UploadedFile() file?: UploadFile) {
    requireDatabase()
    await requireAdmin(req)
    return saveUpload(file, false)
  }

  @Post("uploads/public")
  @UseInterceptors(uploadInterceptor)
  async uploadPublic(@UploadedFile() file?: UploadFile) {
    requireDatabase()
    return saveUpload(file, true)
  }
}

@Controller()
export class MetaController {
  @Get()
  root() {
    return { name: "FutureSolutionAI API", docs: "/api/v1/health", health: "/api/v1/health" }
  }

  @Get("health")
  health() {
    return { status: "ok", database: databaseConnected() ? "connected" : "disconnected" }
  }

  @Get("sitemap.xml")
  @Header("Content-Type", "application/xml; charset=utf-8")
  async sitemap(@Res() res: Response) {
    const settings = getSettings()
    const base = settings.siteUrl.replace(/\/$/, "")
    const paths = [...STATIC_PATHS]
    if (databaseConnected()) {
      for (const [collection, prefix] of COLLECTION_ROUTES) {
        const docs = await getDb().collection(collection).find({ published: true }, { projection: { slug: 1 } }).toArray()
        for (const doc of docs) {
          if (doc.slug) paths.push(`${prefix}/${doc.slug}`)
        }
      }
    }
    const urls = paths.map((path) => `  <url><loc>${escapeXml(base + path)}</loc></url>`).join("\n")
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    res.status(200).type("application/xml").send(xml)
  }
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

export { ensureUploadDir }
