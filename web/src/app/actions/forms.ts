"use server"

import { publicMessage, ServiceError, validationMessage } from "@/server/errors"
import { deliverInquiry } from "@/server/mail"
import { createDocument, getDocument } from "@/server/repository"
import { enforceRateLimit } from "@/server/request"
import { applicationSchema } from "@/server/schemas"
import { spec } from "@/server/specs"
import { hasFile, removeResume, saveResume } from "@/server/storage"

export type FormResult = { ok: true } | { ok: false; error: string }

const TOO_MANY = "Too many submissions from this connection. Please try again in a few minutes."

function text(data: FormData, name: string) {
  const value = data.get(name)
  return typeof value === "string" ? value.trim() : ""
}

/** True when the hidden honeypot field was filled. Bots get the normal success answer and nothing is stored. */
function isBot(data: FormData) {
  return Boolean(text(data, "fax_number"))
}

function assertForm(data: unknown): asserts data is FormData {
  if (!(data instanceof FormData)) throw new ServiceError(400, "Invalid form submission")
}

export async function submitInquiry(data: FormData): Promise<FormResult> {
  try {
    assertForm(data)
    if (isBot(data)) return { ok: true }
    await enforceRateLimit("inquiry", 5, 10, TOO_MANY)
    const saved = createDocument(spec("inquiries"), {
      name: text(data, "name"),
      email: text(data, "email"),
      company: text(data, "company"),
      phone: text(data, "phone"),
      service: text(data, "service"),
      budget: text(data, "budget"),
      message: text(data, "message"),
      status: "new",
      is_sample: false,
    })
    await deliverInquiry({
      name: String(saved.name || ""),
      email: String(saved.email || ""),
      company: String(saved.company || ""),
      phone: String(saved.phone || ""),
      service: String(saved.service || ""),
      budget: String(saved.budget || ""),
      message: String(saved.message || ""),
    })
    return { ok: true }
  } catch (error) {
    return { ok: false, error: publicMessage(error, "The form could not be sent. Please try again.") }
  }
}

export async function submitApplication(data: FormData): Promise<FormResult> {
  let resumeUrl = ""
  try {
    assertForm(data)
    if (isBot(data)) return { ok: true }
    await enforceRateLimit("application", 5, 10, TOO_MANY)
    const jobKey = text(data, "job_id")
    const job = jobKey ? getDocument<{ id: string; title: string }>(spec("job-openings"), jobKey) : null
    if (!job) throw new ServiceError(400, "That role is not open")
    const portfolio = text(data, "portfolio_url")
    if (portfolio && !/^https?:\/\//i.test(portfolio)) throw new ServiceError(422, "Portfolio URL must start with http:// or https://")
    const payload = {
      job_id: job.id,
      job_title: job.title,
      name: text(data, "name"),
      email: text(data, "email"),
      phone: text(data, "phone"),
      portfolio_url: portfolio,
      cover_letter: text(data, "cover_letter"),
      status: "new",
      is_sample: false,
    }
    // Validate before touching the disk so a rejected form never leaves a file behind.
    const checked = applicationSchema.safeParse(payload)
    if (!checked.success) throw new ServiceError(422, validationMessage(checked.error))
    const file = data.get("resume")
    if (hasFile(file)) resumeUrl = await saveResume(file)
    createDocument(spec("job-applications"), { ...payload, resume_url: resumeUrl })
    return { ok: true }
  } catch (error) {
    if (resumeUrl) removeResume(resumeUrl)
    return { ok: false, error: publicMessage(error, "Application could not be sent. Please try again.") }
  }
}
