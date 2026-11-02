import { useState } from "react"
import type { FormEvent } from "react"
import { Check } from "lucide-react"
import { api } from "@/services/api"
import { Button } from "@/components/ui/primitives"

const BUDGETS = ["Not sure yet", "Under $25,000", "$25,000–$50,000", "$50,000–$100,000", "$100,000–$250,000", "$250,000+"]

type Props = {
  services: { title: string }[]
  defaultService?: string
  heading?: string
  text?: string
  tone?: "light" | "dark"
}

export function ContactForm({ services, defaultService = "", heading, text, tone = "light" }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState("")
  const dark = tone === "dark"

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("sending")
    setError("")
    try {
      await api("/inquiries", {
        method: "POST",
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          company: String(data.get("company") || ""),
          phone: String(data.get("phone") || ""),
          service: String(data.get("service") || ""),
          budget: String(data.get("budget") || ""),
          message: String(data.get("message") || ""),
          fax_number: String(data.get("fax_number") || ""),
        }),
      })
      setStatus("sent")
      form.reset()
    } catch (caught) {
      setStatus("error")
      setError(caught instanceof Error ? caught.message : "The form could not be sent.")
    }
  }

  const shell = dark ? "glass rounded-xl2 p-6 text-cream md:p-8" : "rounded-xl2 border border-line bg-white p-6 shadow-soft md:p-8 xl:p-10"
  const label = `mb-1.5 block text-[13px] font-medium ${dark ? "text-cream/80" : "text-ink-soft"}`

  if (status === "sent") {
    return (
      <div className={shell} role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-teal">
          <Check size={20} />
        </span>
        <p className="eyebrow mt-6">Received</p>
        <h3 className="display text-display-4 mt-3">Thank you. We have the brief.</h3>
        <p className={`mt-3 ${dark ? "text-cream/70" : "text-muted"}`}>A person will read it and reply within two working days. This is not an automated project commitment.</p>
        <button type="button" className="link-ul mt-6 text-sm font-medium text-teal" onClick={() => setStatus("idle")}>
          Send another note
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className={shell}>
      {heading ? <h3 className="display text-display-4">{heading}</h3> : null}
      {text ? <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-cream/70" : "text-muted"}`}>{text}</p> : null}
      <div className={`grid gap-4 sm:grid-cols-2 ${heading || text ? "mt-7" : ""}`}>
        <label className="block">
          <span className={label}>Name</span>
          <input className="field" name="name" required minLength={2} autoComplete="name" placeholder="Your full name" />
        </label>
        <label className="block">
          <span className={label}>Email</span>
          <input className="field" type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
        </label>
        <label className="block">
          <span className={label}>Company</span>
          <input className="field" name="company" autoComplete="organization" placeholder="Company or organization" />
        </label>
        <label className="block">
          <span className={label}>Phone</span>
          <input className="field" name="phone" autoComplete="tel" placeholder="Optional" />
        </label>
        <label className="block">
          <span className={label}>Service</span>
          <select className="field" name="service" required defaultValue={defaultService}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
            {defaultService && !services.some((service) => service.title === defaultService) ? <option value={defaultService}>{defaultService}</option> : null}
          </select>
        </label>
        <label className="block">
          <span className={label}>Project budget (optional)</span>
          <select className="field" name="budget" defaultValue="">
            <option value="">Select a range</option>
            {BUDGETS.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Project details</span>
          <textarea className="field min-h-36 resize-y" name="message" required minLength={10} placeholder="What are you building, and what does success look like?" />
        </label>
      </div>
      <input className="hidden" tabIndex={-1} autoComplete="off" name="fax_number" aria-hidden="true" />
      {error ? (
        <p className="mt-4 text-sm text-rust" role="alert">
          {error}
        </p>
      ) : null}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" arrow disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? "Sending…" : "Submit inquiry"}
        </Button>
        <p className={`text-xs ${dark ? "text-cream/55" : "text-muted"}`}>Your details are stored securely and used only to reply to this request.</p>
      </div>
    </form>
  )
}
