import catalog from "./data/catalog.json"
import { getSettings } from "./config"
import { getDb } from "./database"
import { hashPassword } from "./security"
import { utcnow } from "./text"

const CONTENT_COLLECTIONS = [
  "services",
  "industries",
  "products",
  "projects",
  "case_studies",
  "team_members",
  "testimonials",
  "resources",
  "job_openings",
] as const

export async function ensureAdmin() {
  const settings = getSettings()
  const email = settings.adminEmail.trim().toLowerCase()
  const password = settings.adminPassword
  if (!email || !password) {
    console.warn("ADMIN_EMAIL or ADMIN_PASSWORD is empty. Skipping admin bootstrap.")
    return
  }
  const existing = await getDb().collection("admins").findOne({ email })
  if (existing) return
  const now = utcnow()
  await getDb().collection("admins").insertOne({
    email,
    name: settings.adminName,
    password_hash: hashPassword(password),
    role: "admin",
    created_at: now,
    updated_at: now,
  })
  console.info(`Created initial administrator ${email}`)
}

export async function seedContent(force = false) {
  const db = getDb()
  const now = utcnow()
  const content = catalog.content as Record<string, Record<string, unknown>[]>
  for (const name of CONTENT_COLLECTIONS) {
    const collection = db.collection(name)
    const count = await collection.countDocuments()
    if (count && !force) {
      console.info(`Skipping ${name} (${count} records already exist)`)
      continue
    }
    if (force) await collection.deleteMany({})
    const documents = (content[name] || []).map((item) => ({ ...item, created_at: now, updated_at: now }))
    if (documents.length) await collection.insertMany(documents)
    console.info(`Seeded ${documents.length} records into ${name}`)
  }
  const settingsCount = await db.collection("company_settings").countDocuments({ _id: "company" } as never)
  if (settingsCount && !force) {
    console.info("Skipping company settings")
    return
  }
  const payload = { ...catalog.settings, updated_at: now }
  await db.collection("company_settings").updateOne({ _id: "company" } as never, { $set: payload, $setOnInsert: { created_at: now } }, { upsert: true })
  console.info("Seeded company settings")
}
