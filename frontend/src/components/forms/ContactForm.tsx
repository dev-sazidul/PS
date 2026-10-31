import { useState } from "react"
import type { FormEvent } from "react"
import { api } from "@/services/api"
import { Button } from "@/components/ui/primitives"

const BUDGETS = ["Not sure yet", "Under $25,000", "$25,000–$50,000", "$50,000–$100,000", "$100,000–$250,000", "$250,000+"]

type Props = {
  services: { title: string }[]
  defaultService?: string
  heading?: string
  text?: string
}

export function ContactForm({ services, defaultService = "", heading, text }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState("")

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

  if (status === "sent") {
    return (
      <div className="rounded-[1.6rem] bg-white p-8 shadow-[0_20px_60px_rgb(18_23_31/0.08)]">
        <p className="eyebrow">Received</p>
        <h3 className="display mt-3 text-4xl">Thank you. We have the brief.</h3>
        <p className="mt-3 text-muted">A person will read it. This is not an automated project commitment.</p>
        <button type="button" className="mt-6 text-sm font-medium text-teal" onClick={() => setStatus("idle")}>
          Send another note
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.6rem] bg-white p-6 shadow-[0_20px_60px_rgb(18_23_31/0.08)] md:p-8">
      {heading ? <h3 className="display text-3xl">{heading}</h3> : null}
      {text ? <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p> : null}
      <div className={`grid gap-4 ${heading ? "mt-6" : ""} sm:grid-cols-2`}>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Name</span>
          <input className="field" name="name" required minLength={2} autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Email</span>
          <input className="field" type="email" name="email" required autoComplete="email" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Company</span>
          <input className="field" name="company" autoComplete="organization" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Phone</span>
          <input className="field" name="phone" autoComplete="tel" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Service</span>
          <select className="field" name="service" required defaultValue={defaultService}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
            {defaultService && !services.some((service) => service.title === defaultService) ? (
              <option value={defaultService}>{defaultService}</option>
            ) : null}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Project budget (optional)</span>
          <select className="field" name="budget" defaultValue="">
            <option value="">Select a range</option>
            {BUDGETS.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">Project details</span>
          <textarea className="field min-h-36 resize-y" name="message" required minLength={10} placeholder="What are you building, and what does success look like?" />
        </label>
      </div>
      <input className="hidden" tabIndex={-1} autoComplete="off" name="fax_number" aria-hidden="true" />
      {error ? <p className="mt-4 text-sm text-rust">{error}</p> : null}
      <div className="mt-6">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Submit inquiry"}
        </Button>
      </div>
    </form>
  )
}
