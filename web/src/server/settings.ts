import "server-only"
import catalog from "./catalog.json"
import { getDb, now } from "./db"
import { ServiceError, validationMessage } from "./errors"
import { settingsSchema } from "./schemas"
import type { Settings } from "@/services/types"

const SETTINGS_ID = "company"

type Row = { id: string; data: string; created_at: string; updated_at: string }

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function readRow() {
  return getDb().prepare("SELECT * FROM settings WHERE id = ?").get(SETTINGS_ID) as Row | undefined
}

/** Stored settings layered over the catalog defaults, so a missing field never breaks a page. */
export function getCompanySettings(): Settings {
  const base = structuredClone(catalog.settings) as Record<string, unknown>
  const row = readRow()
  if (row) {
    for (const [key, value] of Object.entries(JSON.parse(row.data) as Record<string, unknown>)) {
      const current = base[key]
      base[key] = isPlainObject(value) && isPlainObject(current) ? { ...current, ...value } : value
    }
  }
  base.id = SETTINGS_ID
  return base as unknown as Settings
}

export function saveCompanySettings(payload: unknown): Settings {
  const parsed = settingsSchema.safeParse(payload)
  if (!parsed.success) throw new ServiceError(422, validationMessage(parsed.error))
  const row = readRow()
  const stored = row ? (JSON.parse(row.data) as Record<string, unknown>) : {}
  writeSettings({ ...stored, ...parsed.data })
  return getCompanySettings()
}

export function writeSettings(data: Record<string, unknown>) {
  const stamp = now()
  getDb()
    .prepare(
      `INSERT INTO settings (id, data, created_at, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
    )
    .run(SETTINGS_ID, JSON.stringify(data), stamp, stamp)
}

export function hasStoredSettings() {
  return Boolean(readRow())
}
