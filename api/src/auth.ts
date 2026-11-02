import { HttpException } from "@nestjs/common"
import { Request } from "express"
import { databaseConnected, getDb } from "./database"
import { decodeAccessToken } from "./security"

export function requireDatabase() {
  if (!databaseConnected()) throw new HttpException({ detail: "Database is not connected" }, 503)
}

export async function optionalAdmin(req: Request) {
  if (!databaseConnected()) return null
  const header = req.headers.authorization || ""
  const match = /^Bearer\s+(.+)$/i.exec(Array.isArray(header) ? header[0] : header)
  if (!match) return null
  try {
    const payload = decodeAccessToken(match[1])
    const admin = await getDb().collection("admins").findOne({ email: payload.sub })
    if (!admin || admin.role !== "admin") return null
    return admin
  } catch {
    return null
  }
}

export async function requireAdmin(req: Request) {
  const admin = await optionalAdmin(req)
  if (!admin) throw new HttpException({ detail: "Not authenticated" }, 401)
  return admin
}

export function publicAdmin(admin: Record<string, unknown>) {
  return { email: admin.email, name: admin.name, role: admin.role }
}
