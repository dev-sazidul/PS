import "server-only"
import bcrypt from "bcryptjs"
import { randomUUID } from "crypto"
import { isPlaceholderPassword, isProduction, serverConfig } from "./config"
import { getDb, now } from "./db"
import { ServiceError } from "./errors"

export type Admin = {
  id: string
  email: string
  name: string
  role: string
  password_hash: string
  session_version: number
}

const ROUNDS = 12
const globalState = globalThis as unknown as { __fsolutionDummyHash?: Promise<string> }

export function hashPassword(password: string) {
  return bcrypt.hash(password, ROUNDS)
}

async function matches(password: string, hash: string) {
  try {
    return await bcrypt.compare(password, hash)
  } catch {
    return false
  }
}

export function findAdminById(id: string) {
  return getDb().prepare("SELECT * FROM admins WHERE id = ?").get(id) as Admin | undefined
}

export function findAdminByEmail(email: string) {
  return getDb().prepare("SELECT * FROM admins WHERE email = ?").get(email.trim().toLowerCase()) as Admin | undefined
}

/** Creates the first administrator from ADMIN_EMAIL and ADMIN_PASSWORD when no administrator exists yet. */
export async function ensureInitialAdmin(): Promise<"exists" | "created" | "skipped"> {
  const db = getDb()
  const { total } = db.prepare("SELECT COUNT(*) AS total FROM admins").get() as { total: number }
  if (total > 0) return "exists"
  const { adminEmail, adminPassword, adminName } = serverConfig()
  if (!adminEmail || !adminPassword) {
    console.warn("No administrator exists and ADMIN_EMAIL or ADMIN_PASSWORD is empty.")
    return "skipped"
  }
  if (adminPassword.length < 8) {
    console.error("ADMIN_PASSWORD must be at least 8 characters. The first administrator was not created.")
    return "skipped"
  }
  if (isPlaceholderPassword(adminPassword)) {
    if (isProduction()) {
      console.error("ADMIN_PASSWORD is still the example value. The first administrator was not created.")
      return "skipped"
    }
    console.warn("ADMIN_PASSWORD is still the example value. Change it before deployment.")
  }
  const hash = await hashPassword(adminPassword)
  const stamp = now()
  const result = db
    .prepare("INSERT OR IGNORE INTO admins (id, email, name, password_hash, role, session_version, created_at, updated_at) VALUES (?, ?, ?, ?, 'admin', 1, ?, ?)")
    .run(randomUUID(), adminEmail, adminName, hash, stamp, stamp)
  if (result.changes) console.info(`Created initial administrator ${adminEmail}`)
  return result.changes ? "created" : "exists"
}

/** Checks a login. Unknown emails still run a hash comparison so response time does not reveal which emails exist. */
export async function authenticate(email: string, password: string) {
  await ensureInitialAdmin()
  const admin = findAdminByEmail(email)
  if (!admin) {
    globalState.__fsolutionDummyHash ??= hashPassword("timing-equalizer-not-a-real-password")
    await matches(password, await globalState.__fsolutionDummyHash)
    return null
  }
  return (await matches(password, admin.password_hash)) && admin.role === "admin" ? admin : null
}

/** Changes a password and ends every other session for that administrator. */
export async function changeAdminPassword(adminId: string, currentPassword: string, newPassword: string) {
  const admin = findAdminById(adminId)
  if (!admin) throw new ServiceError(401, "Your session has ended. Sign in again.")
  if (!(await matches(currentPassword, admin.password_hash))) throw new ServiceError(400, "Current password is incorrect")
  const hash = await hashPassword(newPassword)
  getDb().prepare("UPDATE admins SET password_hash = ?, session_version = session_version + 1, updated_at = ? WHERE id = ?").run(hash, now(), admin.id)
  return findAdminById(admin.id) as Admin
}
