import "server-only"
import { randomUUID } from "crypto"
import type { ZodType } from "zod"
import { getDb, now } from "./db"
import { ServiceError, validationMessage } from "./errors"
import type { Spec } from "./specs"

type Row = { id: string; slug: string | null; data: string; created_at: string; updated_at: string }

export type Doc = Record<string, unknown> & { id: string; created_at: string; updated_at: string }

export type PageOf<T> = { items: T[]; total: number; page: number; page_size: number }

export type ListOptions = {
  q?: string
  page?: number
  pageSize?: number
  includeUnpublished?: boolean
  filters?: Record<string, string | boolean | undefined>
}

const SERVER_FIELDS = new Set(["id", "created_at", "updated_at"])
const FIELD_NAME = /^[a-z_]+$/

/** SQL expression for a top-level field inside the JSON data column. Names come from specs, never from requests. */
function field(name: string) {
  if (!FIELD_NAME.test(name)) throw new Error(`Invalid field name ${name}`)
  return `json_extract(data, '$.${name}')`
}

export function slugify(value: string) {
  const text = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return text.slice(0, 120) || "item"
}

function clampInt(value: unknown, fallback: number, min: number, max: number) {
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(max, Math.max(min, Math.trunc(parsed)))
}

function toDoc(row: Row): Doc {
  const data = JSON.parse(row.data) as Record<string, unknown>
  const doc: Doc = { id: row.id, ...data, created_at: row.created_at, updated_at: row.updated_at }
  if (row.slug !== null) doc.slug = row.slug
  return doc
}

function parse(model: ZodType, payload: unknown) {
  const parsed = model.safeParse(payload)
  if (!parsed.success) throw new ServiceError(422, validationMessage(parsed.error))
  const data = { ...(parsed.data as Record<string, unknown>) }
  if (typeof data.email === "string") data.email = data.email.toLowerCase()
  return data
}

function isUniqueViolation(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && String(error.code).startsWith("SQLITE_CONSTRAINT")
}

function findRow(spec: Spec, key: string): Row | undefined {
  const db = getDb()
  const byId = db.prepare(`SELECT * FROM ${spec.table} WHERE id = ?`).get(key) as Row | undefined
  if (byId || !spec.slugFrom) return byId
  return db.prepare(`SELECT * FROM ${spec.table} WHERE slug = ?`).get(key) as Row | undefined
}

function uniqueSlug(spec: Spec, base: string, ignoreId = "") {
  const root = slugify(base)
  const taken = getDb().prepare(`SELECT 1 FROM ${spec.table} WHERE slug = ? AND id != ?`)
  let candidate = root
  for (let number = 2; taken.get(candidate, ignoreId); number += 1) candidate = `${root}-${number}`
  return candidate
}

export function listDocuments<T = Doc>(spec: Spec, options: ListOptions = {}): PageOf<T> {
  const db = getDb()
  const page = clampInt(options.page, 1, 1, 100000)
  const pageSize = clampInt(options.pageSize, 24, 1, 200)
  const where: string[] = []
  const params: unknown[] = []
  if (spec.hasPublished && !options.includeUnpublished) where.push(`${field("published")} = 1`)
  const q = (options.q || "").trim().slice(0, 120)
  if (q) {
    const pattern = `%${q.replace(/[\\%_]/g, (char) => `\\${char}`)}%`
    where.push(`(${spec.search.map((name) => `${field(name)} LIKE ? ESCAPE '\\'`).join(" OR ")})`)
    params.push(...spec.search.map(() => pattern))
  }
  for (const [name, value] of Object.entries(options.filters ?? {})) {
    if (value === undefined || value === "" || !spec.filters.includes(name)) continue
    where.push(`${field(name)} = ?`)
    params.push(typeof value === "boolean" ? Number(value) : value)
  }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : ""
  const order = spec.submission ? "created_at DESC" : `${field("order")} ASC, created_at DESC`
  const { total } = db.prepare(`SELECT COUNT(*) AS total FROM ${spec.table} ${clause}`).get(...params) as { total: number }
  const rows = db.prepare(`SELECT * FROM ${spec.table} ${clause} ORDER BY ${order} LIMIT ? OFFSET ?`).all(...params, pageSize, (page - 1) * pageSize) as Row[]
  return { items: rows.map(toDoc) as T[], total, page, page_size: pageSize }
}

export function getDocument<T = Doc>(spec: Spec, key: string, options: { includeUnpublished?: boolean } = {}): T | null {
  const row = findRow(spec, key)
  if (!row) return null
  const doc = toDoc(row)
  if (spec.hasPublished && doc.published === false && !options.includeUnpublished) return null
  return doc as T
}

export function countDocuments(spec: Spec, filters: Record<string, string> = {}) {
  const entries = Object.entries(filters)
  const clause = entries.length ? `WHERE ${entries.map(([name]) => `${field(name)} = ?`).join(" AND ")}` : ""
  const row = getDb().prepare(`SELECT COUNT(*) AS total FROM ${spec.table} ${clause}`).get(...entries.map(([, value]) => value)) as { total: number }
  return row.total
}

export function createDocument(spec: Spec, payload: unknown): Doc {
  const data = parse(spec.model, payload)
  const slug = spec.slugFrom ? uniqueSlug(spec, String(data.slug || data[spec.slugFrom] || "item")) : null
  delete data.slug
  const stamp = now()
  const row: Row = { id: randomUUID(), slug, data: JSON.stringify(data), created_at: stamp, updated_at: stamp }
  try {
    getDb().prepare(`INSERT INTO ${spec.table} (id, slug, data, created_at, updated_at) VALUES (@id, @slug, @data, @created_at, @updated_at)`).run(row)
  } catch (error) {
    if (isUniqueViolation(error)) throw new ServiceError(409, "A record with this slug already exists")
    throw error
  }
  return toDoc(row)
}

export function updateDocument(spec: Spec, key: string, payload: unknown): Doc {
  const row = findRow(spec, key)
  if (!row) throw new ServiceError(404, "Not found")
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new ServiceError(422, "Invalid payload")
  const merged: Record<string, unknown> = JSON.parse(row.data)
  if (row.slug !== null) merged.slug = row.slug
  for (const [name, value] of Object.entries(payload)) {
    if (!SERVER_FIELDS.has(name)) merged[name] = value
  }
  const data = parse(spec.model, merged)
  const slug = spec.slugFrom ? uniqueSlug(spec, String(data.slug || row.slug || data[spec.slugFrom] || "item"), row.id) : null
  delete data.slug
  const updatedAt = now()
  try {
    getDb().prepare(`UPDATE ${spec.table} SET slug = ?, data = ?, updated_at = ? WHERE id = ?`).run(slug, JSON.stringify(data), updatedAt, row.id)
  } catch (error) {
    if (isUniqueViolation(error)) throw new ServiceError(409, "A record with this slug already exists")
    throw error
  }
  return toDoc({ ...row, slug, data: JSON.stringify(data), updated_at: updatedAt })
}

export function deleteDocument(spec: Spec, key: string) {
  const row = findRow(spec, key)
  if (!row) throw new ServiceError(404, "Not found")
  getDb().prepare(`DELETE FROM ${spec.table} WHERE id = ?`).run(row.id)
  return toDoc(row)
}
