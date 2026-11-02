import { Db, MongoClient } from "mongodb"
import { getSettings } from "./config"

let client: MongoClient | null = null
let database: Db | null = null

export async function connect() {
  const settings = getSettings()
  client = new MongoClient(settings.mongodbUri, { serverSelectionTimeoutMS: 4000 })
  await client.db("admin").command({ ping: 1 })
  database = client.db(settings.mongodbDb)
  console.info(`Connected to MongoDB database ${settings.mongodbDb}`)
}

export async function disconnect() {
  await client?.close()
  client = null
  database = null
}

export function getDb() {
  if (!database) throw new Error("Database is not connected")
  return database
}

export function databaseConnected() {
  return database !== null
}

export async function ensureIndexes() {
  const db = getDb()
  const slugCollections = [
    "services",
    "industries",
    "products",
    "projects",
    "case_studies",
    "team_members",
    "resources",
    "job_openings",
  ]
  for (const name of slugCollections) {
    await db.collection(name).createIndex({ slug: 1 }, { unique: true })
    await db.collection(name).createIndex({ published: 1, order: 1 })
  }
  await db.collection("admins").createIndex({ email: 1 }, { unique: true })
  await db.collection("testimonials").createIndex({ published: 1, order: 1 })
  await db.collection("contact_inquiries").createIndex({ created_at: -1 })
  await db.collection("contact_inquiries").createIndex({ status: 1 })
  await db.collection("job_applications").createIndex({ created_at: -1 })
  await db.collection("job_applications").createIndex({ status: 1 })
  await db.collection("resources").createIndex({ category: 1 })
  await db.collection("projects").createIndex({ industry: 1 })
}
