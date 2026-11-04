import "server-only"
import Database from "better-sqlite3"
import { mkdirSync } from "fs"
import { dirname } from "path"
import { serverConfig } from "./config"
import { TABLES } from "./specs"

export type DB = Database.Database

const globalForDb = globalThis as unknown as { __fsolutionDb?: DB }

/**
 * Schema changes, applied in order. PRAGMA user_version records how many have
 * run, so add new steps to the end and never edit a released one.
 */
const MIGRATIONS: ((db: DB) => void)[] = [
  (db) => {
    for (const table of TABLES) {
      db.exec(`
        CREATE TABLE ${table} (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE,
          data TEXT NOT NULL CHECK (json_valid(data)),
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );
        CREATE INDEX ${table}_created_at ON ${table} (created_at);
      `)
    }
    db.exec(`
      CREATE TABLE admins (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'admin',
        session_version INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE TABLE settings (
        id TEXT PRIMARY KEY,
        data TEXT NOT NULL CHECK (json_valid(data)),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `)
  },
]

function migrate(db: DB) {
  const current = db.pragma("user_version", { simple: true }) as number
  for (let version = current; version < MIGRATIONS.length; version += 1) {
    db.transaction(() => {
      MIGRATIONS[version](db)
      db.pragma(`user_version = ${version + 1}`)
    })()
  }
}

export function getDb(): DB {
  if (globalForDb.__fsolutionDb) return globalForDb.__fsolutionDb
  const { databasePath } = serverConfig()
  mkdirSync(dirname(databasePath), { recursive: true })
  const db = new Database(databasePath)
  db.pragma("journal_mode = WAL")
  db.pragma("busy_timeout = 5000")
  db.pragma("foreign_keys = ON")
  migrate(db)
  globalForDb.__fsolutionDb = db
  return db
}

export function closeDb() {
  globalForDb.__fsolutionDb?.close()
  globalForDb.__fsolutionDb = undefined
}

export function now() {
  return new Date().toISOString()
}
