import "server-only"
import nodemailer from "nodemailer"

export type InquiryMail = {
  name: string
  email: string
  company: string
  phone: string
  service: string
  budget: string
  message: string
}

type SmtpSettings = {
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
  from: string
  to: string
}

function smtpSettings(): SmtpSettings | null {
  const host = (process.env.SMTP_HOST || "").trim()
  const port = Number(process.env.SMTP_PORT || "587")
  const user = (process.env.SMTP_USER || "").trim()
  const pass = process.env.SMTP_PASSWORD || ""
  const from = (process.env.SMTP_FROM || "").trim()
  const to = (process.env.SMTP_TO || "").trim()
  const secure = (process.env.SMTP_SECURE || "").trim() === "true"
  if (!host || !Number.isInteger(port) || port <= 0 || !user || !pass || !from || !to) return null
  return { host, port, secure, user, pass, from, to }
}

function line(label: string, value: string) {
  return `${label}: ${value || "—"}`
}

/**
 * Sends the company notification and a confirmation to the visitor.
 * Failures are logged and never thrown, so a saved inquiry is not rejected
 * when the mail server is unavailable.
 */
export async function deliverInquiry(inquiry: InquiryMail) {
  const settings = smtpSettings()
  if (!settings) {
    console.warn("SMTP is not configured. The inquiry was saved, and no email was sent.")
    return
  }

  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    requireTLS: !settings.secure,
    auth: { user: settings.user, pass: settings.pass },
  })

  const details = [
    line("Name", inquiry.name),
    line("Email", inquiry.email),
    line("Company", inquiry.company),
    line("Phone", inquiry.phone),
    line("Service", inquiry.service),
    line("Budget", inquiry.budget),
    "",
    "Message:",
    inquiry.message,
  ].join("\n")

  try {
    const sent = await transporter.sendMail({
      from: settings.from,
      to: settings.to,
      replyTo: inquiry.email,
      subject: `New contact inquiry from ${inquiry.name}`,
      text: `A new inquiry was submitted on the website.\n\n${details}`,
    })
    console.info(`Inquiry notification sent: ${sent.messageId}`)
  } catch (error) {
    console.error("Inquiry notification email failed.", error instanceof Error ? error.message : error)
  }

  try {
    const sent = await transporter.sendMail({
      from: settings.from,
      to: inquiry.email,
      replyTo: settings.to,
      subject: "We received your message",
      text: `Hello ${inquiry.name},\n\nThank you for writing to us. We have your message and will reply within two working days.\n\nThis is a confirmation that the form was received. It is not a project commitment.\n`,
    })
    console.info(`Inquiry confirmation sent: ${sent.messageId}`)
  } catch (error) {
    console.error("Inquiry confirmation email failed.", error instanceof Error ? error.message : error)
  }
}
