"use client"

import { useState, useTransition } from "react"
import { saveSettings } from "@/app/admin/actions"
import type { Settings } from "@/services/types"

export function SettingsForm({ initial }: { initial: Settings }) {
  const [draft, setDraft] = useState<Settings>(() => structuredClone(initial))
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  const set = (path: string, value: unknown) => {
    setDraft((current) => {
      const next = structuredClone(current)
      const parts = path.split(".")
      let cursor = next as unknown as Record<string, unknown>
      for (let index = 0; index < parts.length - 1; index += 1) {
        cursor = cursor[parts[index]!] as Record<string, unknown>
      }
      cursor[parts[parts.length - 1]!] = value
      return next
    })
  }

  return (
    <form
      className="max-w-3xl space-y-8"
      onSubmit={(event) => {
        event.preventDefault()
        setMessage(null)
        startTransition(async () => {
          const result = await saveSettings(draft)
          setMessage(result.ok ? { ok: true, text: "Settings saved." } : { ok: false, text: result.error })
        })
      }}
    >
      <h1 className="display text-4xl">Company & homepage</h1>
      <section className="grid gap-3">
        <Text label="Company name" value={draft.company_name} onChange={(value) => set("company_name", value)} />
        <Text label="Legal name" value={draft.legal_name} onChange={(value) => set("legal_name", value)} />
        <Text label="Tagline" value={draft.tagline} onChange={(value) => set("tagline", value)} />
        <Area label="Description" value={draft.description} onChange={(value) => set("description", value)} />
        <Area label="Footer description" value={draft.footer_blurb} onChange={(value) => set("footer_blurb", value)} />
        <Area label="Demonstration notice" value={draft.demo_notice} onChange={(value) => set("demo_notice", value)} />
        <Text label="Email" value={draft.email} onChange={(value) => set("email", value)} />
        <Text label="Phone" value={draft.phone} onChange={(value) => set("phone", value)} />
        <Text label="Address" value={draft.address} onChange={(value) => set("address", value)} />
        <Text label="Hours" value={draft.hours} onChange={(value) => set("hours", value)} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={draft.contact_is_placeholder} onChange={(event) => set("contact_is_placeholder", event.target.checked)} />
          Contact details are placeholders
        </label>
      </section>
      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">Hero</h2>
        {Object.entries(draft.hero).map(([key, value]) => (
          <Text key={key} label={key} value={value} onChange={(next) => set(`hero.${key}`, next)} />
        ))}
      </section>
      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">Homepage copy</h2>
        {Object.entries(draft.homepage_copy).map(([key, value]) => (
          <Area key={key} label={key} value={value} onChange={(next) => set(`homepage_copy.${key}`, next)} />
        ))}
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Statistics</h2>
        {draft.stats.map((stat, index) => (
          // The row count never changes here, so the index is a stable key. Using the label made inputs lose focus on every keystroke.
          <div key={index} className="grid gap-2 rounded-2xl bg-white p-4 md:grid-cols-4">
            <input className="field" value={stat.label} onChange={(event) => set(`stats.${index}.label`, event.target.value)} />
            <input className="field" type="number" value={stat.value} onChange={(event) => set(`stats.${index}.value`, Number(event.target.value))} />
            <input className="field" value={stat.suffix || ""} onChange={(event) => set(`stats.${index}.suffix`, event.target.value)} placeholder="Suffix" />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(stat.is_placeholder)} onChange={(event) => set(`stats.${index}.is_placeholder`, event.target.checked)} />
              Placeholder
            </label>
          </div>
        ))}
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Placeholder client marks</h2>
        {draft.clients.map((client, index) => (
          <div key={index} className="flex gap-3">
            <input className="field" value={client.name} onChange={(event) => set(`clients.${index}.name`, event.target.value)} />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(client.is_placeholder)} onChange={(event) => set(`clients.${index}.is_placeholder`, event.target.checked)} />
              Placeholder
            </label>
          </div>
        ))}
      </section>
      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">About</h2>
        <Area label="Mission" value={draft.about.mission} onChange={(value) => set("about.mission", value)} />
        <Area label="Vision" value={draft.about.vision} onChange={(value) => set("about.vision", value)} />
        <Text label="Story title" value={draft.about.story_title} onChange={(value) => set("about.story_title", value)} />
        <Area label="Story paragraphs (blank line between)" value={draft.about.story.join("\n\n")} onChange={(value) => set("about.story", value.split(/\n{2,}/).map((item) => item.trim()).filter(Boolean))} />
        <Area label="Careers introduction" value={draft.careers_intro} onChange={(value) => set("careers_intro", value)} />
      </section>
      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">Legal</h2>
        <Area label="Privacy" value={draft.legal.privacy} onChange={(value) => set("legal.privacy", value)} />
        <Area label="Terms" value={draft.legal.terms} onChange={(value) => set("legal.terms", value)} />
        <Text label="SEO title" value={draft.seo.title} onChange={(value) => set("seo.title", value)} />
        <Area label="SEO description" value={draft.seo.description} onChange={(value) => set("seo.description", value)} />
      </section>
      <button className="rounded-full bg-ink px-5 py-3 text-sm text-cream disabled:opacity-60" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save settings"}
      </button>
      {message ? (
        <p className={`text-sm ${message.ok ? "text-muted" : "text-rust"}`} role="status">
          {message.text}
        </p>
      ) : null}
    </form>
  )
}

function Text({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input className="field" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  )
}

function Area({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <textarea className="field min-h-28" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  )
}
