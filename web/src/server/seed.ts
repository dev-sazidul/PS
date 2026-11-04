import "server-only"
import catalog from "./catalog.json"
import { getDb } from "./db"
import { createDocument } from "./repository"
import { hasStoredSettings, writeSettings } from "./settings"
import { SPECS } from "./specs"

/**
 * Loads the demonstration catalog. Tables that already hold records are left
 * alone unless force is set, which replaces them and the company settings.
 */
export function seedContent({ force = false, log = console.info }: { force?: boolean; log?: (message: string) => void } = {}) {
  const db = getDb()
  const content = catalog.content as Record<string, unknown[]>
  for (const spec of SPECS) {
    if ("submission" in spec) continue
    const items = content[spec.table] ?? []
    const { total } = db.prepare(`SELECT COUNT(*) AS total FROM ${spec.table}`).get() as { total: number }
    if (total && !force) {
      log(`Skipping ${spec.table} (${total} records already exist)`)
      continue
    }
    db.transaction(() => {
      if (force) db.prepare(`DELETE FROM ${spec.table}`).run()
      for (const item of items) createDocument(spec, item)
    })()
    log(`Seeded ${items.length} records into ${spec.table}`)
  }
  if (hasStoredSettings() && !force) {
    log("Skipping company settings")
    return
  }
  writeSettings(catalog.settings)
  log("Seeded company settings")
}
