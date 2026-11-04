import "server-only"
import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"
import { findAdminById, type Admin } from "./admins"
import { isProduction, serverConfig, sessionSecret } from "./config"
import { ServiceError } from "./errors"

export const SESSION_COOKIE = "fs_admin_session"

export type AdminProfile = { id: string; email: string; name: string; role: string }

export async function startSession(admin: Admin) {
  const { sessionMinutes } = serverConfig()
  const token = await new SignJWT({ ver: admin.session_version })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(admin.id)
    .setIssuedAt()
    .setExpirationTime(`${sessionMinutes}m`)
    .sign(sessionSecret())
  const store = await cookies()
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    // Set COOKIE_SECURE=false only for a production build served over plain HTTP on a private network.
    secure: isProduction() && process.env.COOKIE_SECURE !== "false",
    path: "/",
    maxAge: sessionMinutes * 60,
  })
}

export async function endSession() {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
}

/** The signed-in administrator for this request, or null. Cached per request. */
export const getCurrentAdmin = cache(async (): Promise<AdminProfile | null> => {
  const store = await cookies()
  const token = store.get(SESSION_COOKIE)?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, sessionSecret(), { algorithms: ["HS256"] })
    const admin = payload.sub ? findAdminById(payload.sub) : undefined
    if (!admin || admin.role !== "admin" || admin.session_version !== payload.ver) return null
    return { id: admin.id, email: admin.email, name: admin.name, role: admin.role }
  } catch {
    return null
  }
})

/** For Server Actions and route handlers. */
export async function requireAdmin() {
  const admin = await getCurrentAdmin()
  if (!admin) throw new ServiceError(401, "Your session has ended. Sign in again.")
  return admin
}

/** For admin pages. Layouts are not re-rendered on client navigation, so every page checks. */
export async function requireAdminPage() {
  const admin = await getCurrentAdmin()
  if (!admin) redirect("/admin/login")
  return admin
}
