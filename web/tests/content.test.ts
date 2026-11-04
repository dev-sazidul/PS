import assert from "node:assert/strict"
import { after, test } from "node:test"
import catalog from "../src/server/catalog.json"
import { getHomepage, getNavigation, getPublished, listPublished, sitemapPaths } from "../src/server/content"
import { closeDb } from "../src/server/db"
import { ServiceError } from "../src/server/errors"
import { seedContent } from "../src/server/seed"
import { getCompanySettings, saveCompanySettings } from "../src/server/settings"
import { useTempData } from "./helpers"

useTempData()
after(() => closeDb())

const quiet = () => {}

test("settings fall back to the catalog defaults before anything is stored", () => {
  assert.equal(getCompanySettings().company_name, catalog.settings.company_name)
})

test("seeding loads every catalog table once", () => {
  seedContent({ log: quiet })
  assert.equal(listPublished("services").length, catalog.content.services.length)
  assert.equal(listPublished("job-openings").length, catalog.content.job_openings.length)
  const messages: string[] = []
  seedContent({ log: (message) => messages.push(message) })
  assert.ok(messages.every((message) => message.startsWith("Skipping")), "a second run changes nothing")
})

test("navigation carries the fields the navbar needs and leaves out heavy ones", () => {
  const nav = getNavigation()
  const service = nav.services[0] as unknown as Record<string, unknown>
  assert.ok(service.slug && service.title && "image_url" in service)
  assert.equal("description" in service, false)
  const resource = nav.resources[0] as unknown as Record<string, unknown>
  assert.ok("cover_url" in resource)
  assert.equal("content" in resource, false)
})

test("homepage applies the same limits as before", () => {
  const home = getHomepage()
  assert.ok(home.projects.length <= 8)
  assert.equal(home.services.length, catalog.content.services.length)
  assert.equal(home.settings.company_name, catalog.settings.company_name)
})

test("public lookups accept slugs only", () => {
  const first = listPublished<{ id: string; slug: string }>("services")[0]
  assert.equal(getPublished<{ id: string }>("services", first.slug)?.id, first.id)
  assert.equal(getPublished("services", first.id), null, "an id is not a second public URL")
  assert.equal(getPublished("services", "does-not-exist"), null)
})

test("sitemap lists static pages and every published slug", () => {
  const paths = sitemapPaths()
  assert.ok(paths.includes("/"))
  assert.ok(paths.includes(`/services/${catalog.content.services[0].slug}`))
  assert.ok(paths.some((path) => path.startsWith("/careers/")))
  assert.equal(new Set(paths).size, paths.length, "no duplicates")
})

test("saving settings validates and merges nested sections", () => {
  const current = getCompanySettings()
  const saved = saveCompanySettings({ ...current, company_name: "Renamed Studio", hero: { headline: "New headline" } })
  assert.equal(saved.company_name, "Renamed Studio")
  assert.equal(saved.hero.headline, "New headline")
  assert.equal(saved.hero.primary_href, "/services", "missing nested fields fall back to defaults")
  assert.throws(() => saveCompanySettings({ stats: "not a list" }), (error: unknown) => error instanceof ServiceError && error.status === 422)
})
