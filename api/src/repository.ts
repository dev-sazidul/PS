import { HttpException } from "@nestjs/common"
import { Collection, Document, ObjectId } from "mongodb"
import { ZodError, ZodTypeAny } from "zod"
import { getDb } from "./database"
import { slugify, utcnow } from "./text"
import type { Spec } from "./specs"

const SERVER_FIELDS = new Set(["id", "_id", "created_at", "updated_at"])

export function validationDetail(error: ZodError) {
  return error.issues
    .map((issue) => {
      const loc = issue.path.join(".")
      return loc ? `${loc}: ${issue.message}` : issue.message
    })
    .join("; ")
}

export function serialize(document: Document | null) {
  if (!document) return null
  const output: Record<string, unknown> = { ...document }
  if ("_id" in output) output.id = String(output._id)
  delete output._id
  for (const [key, value] of Object.entries(output)) {
    if (value instanceof Date) output[key] = value.toISOString()
    else if (value instanceof ObjectId) output[key] = String(value)
  }
  return output
}

function oid(key: string) {
  if (/^[a-fA-F0-9]{24}$/.test(key) && ObjectId.isValid(key)) return new ObjectId(key)
  return null
}

async function uniqueSlug(collection: Collection, base: string, ignoreId?: ObjectId) {
  const slug = slugify(base)
  let candidate = slug
  let number = 2
  while (true) {
    const query: Record<string, unknown> = { slug: candidate }
    if (ignoreId) query._id = { $ne: ignoreId }
    const existing = await collection.findOne(query, { projection: { _id: 1 } })
    if (!existing) return candidate
    candidate = `${slug}-${number}`
    number += 1
  }
}

function parseModel(model: ZodTypeAny, payload: unknown) {
  const parsed = model.safeParse(payload)
  if (!parsed.success) throw new HttpException({ detail: validationDetail(parsed.error) }, 422)
  return parsed.data as Record<string, unknown>
}

export async function listDocuments(
  spec: Spec,
  options: { q: string; page: number; pageSize: number; publishedOnly: boolean; filters: Record<string, unknown> },
) {
  const collection = getDb().collection(spec.collection)
  const query: Record<string, unknown> = {}
  if (spec.hasPublished && options.publishedOnly) query.published = true
  if (options.q) {
    query.$or = spec.search.map((field) => ({ [field]: { $regex: options.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }))
  }
  for (const [key, value] of Object.entries(options.filters)) {
    if (value === undefined || value === "" || !spec.filters.includes(key)) continue
    query[key] = value
  }
  const total = await collection.countDocuments(query)
  const sort = spec.sort ?? [
    ["order", 1],
    ["created_at", -1],
  ]
  const items = await collection
    .find(query)
    .sort(sort)
    .skip((options.page - 1) * options.pageSize)
    .limit(options.pageSize)
    .toArray()
  return {
    items: items.map((item) => serialize(item)),
    total,
    page: options.page,
    page_size: options.pageSize,
  }
}

export async function getDocument(spec: Spec, key: string, admin: boolean) {
  if (spec.adminOnly && !admin) throw new HttpException({ detail: "Not authenticated" }, 401)
  const collection = getDb().collection(spec.collection)
  const id = oid(key)
  let document = id ? await collection.findOne({ _id: id }) : null
  if (!document && spec.slugFrom) document = await collection.findOne({ slug: key })
  if (!document) throw new HttpException({ detail: "Not found" }, 404)
  if (spec.hasPublished && document.published === false && !admin) throw new HttpException({ detail: "Not found" }, 404)
  return serialize(document) ?? {}
}

export async function createDocument(spec: Spec, payload: Record<string, unknown>, admin: boolean) {
  if (spec.adminOnly && !spec.publicCreate && !admin) throw new HttpException({ detail: "Not authenticated" }, 401)
  if (!spec.publicCreate && !admin) throw new HttpException({ detail: "Not authenticated" }, 401)
  const data = parseModel(spec.model, payload)
  if (spec.collection === "job_applications" && !admin && data.job_id) {
    const jobs = getDb().collection("job_openings")
    const id = oid(String(data.job_id))
    let job = id ? await jobs.findOne({ _id: id, published: true }) : null
    if (!job) job = await jobs.findOne({ slug: data.job_id, published: true })
    if (!job) throw new HttpException({ detail: "That role is not open" }, 400)
    data.job_id = String(job._id)
    data.job_title = data.job_title || job.title || ""
  }
  if (typeof data.email === "string") data.email = data.email.toLowerCase()
  if (data.fax_number) return { accepted: true, stored: false }
  delete data.fax_number
  if (spec.publicCreate && !admin) {
    data.status = "new"
    data.is_sample = false
  }
  const collection = getDb().collection(spec.collection)
  if (spec.slugFrom) {
    const source = String(data.slug || data[spec.slugFrom] || "item")
    data.slug = await uniqueSlug(collection, source)
  } else {
    delete data.slug
  }
  const now = utcnow()
  data.created_at = now
  data.updated_at = now
  try {
    const result = await collection.insertOne(data)
    data._id = result.insertedId
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === 11000) {
      throw new HttpException({ detail: "A record with this slug already exists" }, 409)
    }
    throw error
  }
  return serialize(data) ?? {}
}

export async function updateDocument(spec: Spec, key: string, payload: Record<string, unknown>) {
  const collection = getDb().collection(spec.collection)
  const id = oid(key)
  let current = id ? await collection.findOne({ _id: id }) : null
  if (!current && spec.slugFrom) current = await collection.findOne({ slug: key })
  if (!current) throw new HttpException({ detail: "Not found" }, 404)
  const merged: Record<string, unknown> = {}
  for (const [field, value] of Object.entries(current)) {
    if (!SERVER_FIELDS.has(field)) merged[field] = value
  }
  for (const [field, value] of Object.entries(payload)) {
    if (!SERVER_FIELDS.has(field) && field !== "fax_number") merged[field] = value
  }
  const patch = parseModel(spec.model, merged)
  delete patch.fax_number
  if (spec.slugFrom) {
    patch.slug = patch.slug ? await uniqueSlug(collection, String(patch.slug), current._id) : current.slug
  } else {
    delete patch.slug
  }
  patch.updated_at = utcnow()
  try {
    await collection.updateOne({ _id: current._id }, { $set: patch })
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === 11000) {
      throw new HttpException({ detail: "A record with this slug already exists" }, 409)
    }
    throw error
  }
  return serialize(await collection.findOne({ _id: current._id })) ?? {}
}

export async function deleteDocument(spec: Spec, key: string) {
  const collection = getDb().collection(spec.collection)
  const id = oid(key)
  let current = id ? await collection.findOne({ _id: id }) : null
  if (!current && spec.slugFrom) current = await collection.findOne({ slug: key })
  if (!current) throw new HttpException({ detail: "Not found" }, 404)
  await collection.deleteOne({ _id: current._id })
}

export async function published(collectionName: string, limit = 100, sort: [string, 1 | -1][] = [["order", 1], ["created_at", -1]]) {
  const items = await getDb().collection(collectionName).find({ published: true }).sort(sort).limit(limit).toArray()
  return items.map((item) => serialize(item) ?? {})
}
