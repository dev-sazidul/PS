"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { authenticate, changeAdminPassword } from "@/server/admins"
import { publicMessage, ServiceError } from "@/server/errors"
import { createDocument, deleteDocument, updateDocument } from "@/server/repository"
import { enforceRateLimit } from "@/server/request"
import { APPLICATION_STATUSES, INQUIRY_STATUSES, loginSchema, passwordSchema } from "@/server/schemas"
import { endSession, requireAdmin, startSession } from "@/server/session"
import { saveCompanySettings } from "@/server/settings"
import { findSpec, spec } from "@/server/specs"
import { removeResume, saveImage } from "@/server/storage"

export type ActionResult = { ok: true; id?: string; url?: string } | { ok: false; error: string }
export type LoginState = { error: string } | null
export type PasswordState = { ok: boolean; message: string } | null

const INBOXES = {
  inquiries: { key: "inquiries", statuses: INQUIRY_STATUSES as readonly string[] },
  applications: { key: "job-applications", statuses: APPLICATION_STATUSES as readonly string[] },
} as const

type InboxKind = keyof typeof INBOXES

/** Every admin action starts with requireAdmin() inside this wrapper, which turns failures into a message. */
async function run(task: () => Promise<{ id?: string; url?: string } | void>): Promise<ActionResult> {
  try {
    return { ok: true, ...((await task()) || {}) }
  } catch (error) {
    return { ok: false, error: publicMessage(error) }
  }
}

function contentSpec(key: unknown) {
  const found = findSpec(String(key))
  if (!found || found.submission) throw new ServiceError(404, "That section does not exist")
  return found
}

function inbox(kind: unknown) {
  if (typeof kind !== "string" || !Object.hasOwn(INBOXES, kind)) throw new ServiceError(404, "That inbox does not exist")
  return INBOXES[kind as InboxKind]
}

function refreshSite() {
  revalidatePath("/", "layout")
}

export async function login(_previous: LoginState, data: FormData): Promise<LoginState> {
  try {
    await enforceRateLimit("login", 10, 15, "Too many sign-in attempts. Wait 15 minutes and try again.")
    const parsed = loginSchema.safeParse({ email: data.get("email"), password: data.get("password") })
    if (!parsed.success) return { error: "Enter a valid email and password" }
    const admin = await authenticate(parsed.data.email, parsed.data.password)
    if (!admin) return { error: "Invalid email or password" }
    await startSession(admin)
  } catch (error) {
    return { error: publicMessage(error, "Sign in failed. Please try again.") }
  }
  redirect("/admin")
}

export async function logout() {
  await endSession()
  redirect("/admin/login")
}

export async function changePassword(_previous: PasswordState, data: FormData): Promise<PasswordState> {
  try {
    const admin = await requireAdmin()
    const parsed = passwordSchema.safeParse({ current_password: data.get("current_password"), new_password: data.get("new_password") })
    if (!parsed.success) return { ok: false, message: "New password must be at least 8 characters" }
    const updated = await changeAdminPassword(admin.id, parsed.data.current_password, parsed.data.new_password)
    // Re-issue this browser's session; sessions elsewhere stop working.
    await startSession(updated)
    return { ok: true, message: "Password updated. Other sessions have been signed out." }
  } catch (error) {
    return { ok: false, message: publicMessage(error, "Could not update password") }
  }
}

export async function saveResource(key: string, id: string, payload: unknown) {
  return run(async () => {
    await requireAdmin()
    const target = contentSpec(key)
    const doc = id === "new" ? createDocument(target, payload) : updateDocument(target, String(id), payload)
    refreshSite()
    return { id: doc.id }
  })
}

export async function deleteResource(key: string, id: string) {
  return run(async () => {
    await requireAdmin()
    deleteDocument(contentSpec(key), String(id))
    refreshSite()
  })
}

export async function setSubmissionStatus(kind: string, id: string, status: string) {
  return run(async () => {
    await requireAdmin()
    const box = inbox(kind)
    if (!box.statuses.includes(status)) throw new ServiceError(422, "Unknown status")
    updateDocument(spec(box.key), String(id), { status })
    revalidatePath("/admin", "layout")
  })
}

export async function deleteSubmission(kind: string, id: string) {
  return run(async () => {
    await requireAdmin()
    const removed = deleteDocument(spec(inbox(kind).key), String(id))
    if (typeof removed.resume_url === "string") removeResume(removed.resume_url)
    revalidatePath("/admin", "layout")
  })
}

export async function saveSettings(payload: unknown) {
  return run(async () => {
    await requireAdmin()
    saveCompanySettings(payload)
    refreshSite()
  })
}

export async function uploadImage(data: FormData) {
  return run(async () => {
    await requireAdmin()
    if (!(data instanceof FormData)) throw new ServiceError(400, "Invalid upload")
    return { url: await saveImage(data.get("file")) }
  })
}
