import assert from "node:assert/strict"
import { after, test } from "node:test"
import { closeDb } from "../src/server/db"
import { ServiceError } from "../src/server/errors"
import { countDocuments, createDocument, deleteDocument, getDocument, listDocuments, updateDocument } from "../src/server/repository"
import { spec } from "../src/server/specs"
import { useTempData } from "./helpers"

useTempData()
after(() => closeDb())

const services = spec("services")
const inquiries = spec("inquiries")

function rejects(run: () => unknown, status: number) {
  assert.throws(run, (error: unknown) => error instanceof ServiceError && error.status === status)
}

test("creates records with unique slugs derived from the title", () => {
  const first = createDocument(services, { title: "Data Platforms" })
  const second = createDocument(services, { title: "Data Platforms" })
  assert.equal(first.slug, "data-platforms")
  assert.equal(second.slug, "data-platforms-2")
  assert.equal(first.published, true, "schema defaults are applied")
  assert.match(first.id, /^[0-9a-f-]{36}$/)
})

test("rejects invalid payloads with a readable message", () => {
  rejects(() => createDocument(services, { title: "x" }), 422)
  rejects(() => createDocument(services, { title: "Valid title", features: Array(500).fill("a") }), 422)
})

test("unknown fields are dropped instead of stored", () => {
  const doc = createDocument(services, { title: "Strip Me", $where: "1", injected: true })
  assert.equal("injected" in doc, false)
  assert.equal("$where" in doc, false)
})

test("public lists hide drafts; admin lists include them", () => {
  createDocument(services, { title: "Hidden Draft", published: false })
  const publicTitles = listDocuments<{ title: string }>(services).items.map((item) => item.title)
  const adminTitles = listDocuments<{ title: string }>(services, { includeUnpublished: true }).items.map((item) => item.title)
  assert.ok(!publicTitles.includes("Hidden Draft"))
  assert.ok(adminTitles.includes("Hidden Draft"))
  const draft = listDocuments<{ id: string; title: string }>(services, { includeUnpublished: true, q: "Hidden" }).items[0]
  assert.equal(getDocument(services, draft.id), null, "a draft is not readable publicly")
  assert.equal(getDocument<{ title: string }>(services, draft.id, { includeUnpublished: true })?.title, "Hidden Draft")
})

test("search treats % and _ literally and filters use declared fields only", () => {
  createDocument(services, { title: "Featured One", featured: true })
  assert.equal(listDocuments(services, { q: "%" }).total, 0)
  assert.equal(listDocuments(services, { q: "_" }).total, 0)
  assert.equal(listDocuments(services, { q: "featured one" }).total, 1, "search is case-insensitive")
  assert.equal(listDocuments(services, { filters: { featured: true } }).total, 1)
  assert.equal(listDocuments(services, { filters: { title: "Featured One" } }).total, listDocuments(services).total, "undeclared filters are ignored")
})

test("lists sort by order and paginate", () => {
  for (const [order, title] of [[3, "Third"], [1, "First"], [2, "Second"]] as const) {
    createDocument(spec("industries"), { title, order })
  }
  const page = listDocuments<{ title: string }>(spec("industries"), { pageSize: 2 })
  assert.deepEqual(page.items.map((item) => item.title), ["First", "Second"])
  assert.equal(page.total, 3)
  assert.deepEqual(listDocuments<{ title: string }>(spec("industries"), { pageSize: 2, page: 2 }).items.map((item) => item.title), ["Third"])
})

test("updates merge into the stored record and keep or change the slug", () => {
  const doc = createDocument(services, { title: "Cloud Work", summary: "Before" })
  const updated = updateDocument(services, doc.id, { summary: "After", created_at: "1999-01-01", id: "spoofed" })
  assert.equal(updated.summary, "After")
  assert.equal(updated.title, "Cloud Work", "fields not in the payload are kept")
  assert.equal(updated.slug, "cloud-work")
  assert.equal(updated.id, doc.id)
  assert.equal(updated.created_at, doc.created_at, "server fields cannot be overwritten")
  const renamed = updateDocument(services, doc.id, { slug: "Data Platforms" })
  assert.equal(renamed.slug, "data-platforms-3", "a taken slug gets a numeric suffix")
  assert.equal(getDocument<{ id: string }>(services, "data-platforms-3")?.id, doc.id, "records are found by slug")
})

test("delete removes the record and a second delete is a 404", () => {
  const doc = createDocument(services, { title: "Short Lived" })
  deleteDocument(services, doc.id)
  assert.equal(getDocument(services, doc.id, { includeUnpublished: true }), null)
  rejects(() => deleteDocument(services, doc.id), 404)
  rejects(() => updateDocument(services, doc.id, { title: "Nope" }), 404)
})

test("submissions lowercase email, have no slug, and list newest first", async () => {
  const first = createDocument(inquiries, { name: "Ada", email: "ADA@Example.COM", message: "We need a portal built." })
  await new Promise((resolve) => setTimeout(resolve, 5))
  createDocument(inquiries, { name: "Grace", email: "grace@example.com", message: "Second message here." })
  assert.equal(first.email, "ada@example.com")
  assert.equal("slug" in first, false)
  assert.deepEqual(listDocuments<{ name: string }>(inquiries).items.map((item) => item.name), ["Grace", "Ada"])
  updateDocument(inquiries, first.id, { status: "closed" })
  assert.equal(countDocuments(inquiries, { status: "closed" }), 1)
  rejects(() => updateDocument(inquiries, first.id, { status: "deleted" }), 422)
})
