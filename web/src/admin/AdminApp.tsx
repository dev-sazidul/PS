"use client"

import { useEffect, useState } from "react"
import type { FormEvent, ReactNode } from "react"
import { Link, NavLink, Navigate, Outlet, Route, Routes, useNavigate, useParams } from "@/lib/router"
import { api, TOKEN_KEY } from "@/services/api"
import { mediaUrl } from "@/services/format"
import { useQuery } from "@/hooks/useQuery"
import type { Analytics, Application, Inquiry, Page, Settings } from "@/services/types"
import { findResource, resources } from "@/admin/resources"
import type { Field, ResourceConfig } from "@/admin/resources"

function useAdminSession() {
  const [ready, setReady] = useState(false)
  const [email, setEmail] = useState("")
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setReady(true)
      return
    }
    api<{ email: string }>("/auth/me", {}, true)
      .then((profile) => setEmail(profile.email))
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setReady(true))
  }, [])
  return { ready, email, setEmail }
}

export default function AdminApp() {
  const session = useAdminSession()
  if (!session.ready) return <p className="p-10 text-sm text-muted">Checking session…</p>
  return (
    <Routes>
      <Route path="login" element={<LoginPage onLogin={session.setEmail} />} />
      <Route element={session.email ? <AdminLayout email={session.email} /> : <Navigate to="/admin/login" replace />}>
        <Route index element={<Dashboard />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="inquiries" element={<Inbox kind="inquiries" />} />
        <Route path="applications" element={<Inbox kind="applications" />} />
        <Route path=":resource" element={<ResourceList />} />
        <Route path=":resource/:id" element={<ResourceForm />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}

function LoginPage({ onLogin }: { onLogin: (email: string) => void }) {
  const navigate = useNavigate()
  const [error, setError] = useState("")
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setError("")
    try {
      const result = await api<{ access_token: string; admin: { email: string } }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: data.get("email"), password: data.get("password") }),
      })
      localStorage.setItem(TOKEN_KEY, result.access_token)
      onLogin(result.admin.email)
      navigate("/admin")
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Login failed")
    }
  }
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[1.6rem] bg-white p-8 shadow-[0_20px_60px_rgb(18_23_31/0.08)]">
        <img src="/brand/logo.jpg" alt="FutureSolutionAI" width={64} height={64} className="h-16 w-16 rounded-full object-cover shadow-[0_0_0_1px_rgb(46_168_255/0.35)]" />
        <p className="eyebrow mt-5">FutureSolutionAI</p>
        <h1 className="display mt-3 text-4xl">Admin sign in</h1>
        <label className="mt-6 block text-sm">
          Email
          <input className="field mt-1" type="email" name="email" required autoComplete="username" />
        </label>
        <label className="mt-4 block text-sm">
          Password
          <input className="field mt-1" type="password" name="password" required autoComplete="current-password" />
        </label>
        {error ? <p className="mt-3 text-sm text-rust">{error}</p> : null}
        <button className="mt-6 w-full rounded-full bg-ink py-3 text-sm text-cream" type="submit">
          Sign in
        </button>
      </form>
    </main>
  )
}

function AdminLayout({ email }: { email: string }) {
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[250px_1fr]">
      <aside className="bg-ink text-cream md:min-h-screen">
        <div className="flex items-center gap-3 px-5 py-6">
          <img src="/brand/logo.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
          <p className="text-sm font-semibold">FutureSolutionAI CMS</p>
          <p className="mt-1 text-xs text-cream/60">{email}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:block md:space-y-1">
          <SideLink to="/admin">Overview</SideLink>
          <SideLink to="/admin/settings">Company & homepage</SideLink>
          <SideLink to="/admin/inquiries">Inquiries</SideLink>
          <SideLink to="/admin/applications">Applications</SideLink>
          {resources.map((item) => (
            <SideLink key={item.key} to={`/admin/${item.key}`}>
              {item.label}
            </SideLink>
          ))}
        </nav>
        <button
          type="button"
          className="m-4 text-sm text-gold-2"
          onClick={() => {
            localStorage.removeItem(TOKEN_KEY)
            window.location.assign("/admin/login")
          }}
        >
          Log out
        </button>
      </aside>
      <div className="px-5 py-8 md:px-8">
        <Outlet />
      </div>
    </div>
  )
}

function SideLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink to={to} end={to === "/admin"} className={({ isActive }) => `block whitespace-nowrap rounded-xl px-3 py-2 text-sm ${isActive ? "bg-white/10 text-gold-2" : "text-cream/75"}`}>
      {children}
    </NavLink>
  )
}

function Dashboard() {
  const query = useQuery<Analytics>("/analytics/overview", { auth: true })
  const [passwordMessage, setPasswordMessage] = useState("")
  if (query.loading && !query.data) return <p>Loading overview…</p>
  if (!query.data) return <p>{query.error}</p>
  const data = query.data
  return (
    <div>
      <h1 className="display text-4xl">Overview</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">{data.note}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Object.entries(data.counts).map(([key, value]) => (
          <article key={key} className="rounded-2xl bg-white p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{key.replaceAll("_", " ")}</p>
            <p className="mt-2 text-3xl font-semibold">{value}</p>
          </article>
        ))}
      </div>
      <h2 className="mt-10 text-xl font-semibold">Recent inquiries</h2>
      <div className="mt-3 space-y-3">
        {data.recent_inquiries.map((item) => (
          <article key={item.id} className="rounded-2xl bg-white p-4 text-sm">
            <p className="font-medium">
              {item.name} · {item.company || "No company"} · {item.status}
            </p>
            <p className="text-muted">{item.message}</p>
          </article>
        ))}
        {data.recent_inquiries.length === 0 ? <p className="text-sm text-muted">No inquiries yet.</p> : null}
      </div>
      <form
        className="mt-10 max-w-md rounded-2xl bg-white p-5"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = new FormData(event.currentTarget)
          try {
            await api("/auth/change-password", {
              method: "POST",
              body: JSON.stringify({
                current_password: form.get("current_password"),
                new_password: form.get("new_password"),
              }),
              headers: {},
            }, true)
            setPasswordMessage("Password updated.")
            event.currentTarget.reset()
          } catch (caught) {
            setPasswordMessage(caught instanceof Error ? caught.message : "Could not update password")
          }
        }}
      >
        <h2 className="text-lg font-semibold">Change password</h2>
        <input className="field mt-3" type="password" name="current_password" required placeholder="Current password" />
        <input className="field mt-3" type="password" name="new_password" required minLength={8} placeholder="New password" />
        <button className="mt-3 rounded-full bg-ink px-4 py-2 text-sm text-cream" type="submit">
          Update
        </button>
        {passwordMessage ? <p className="mt-2 text-sm text-muted">{passwordMessage}</p> : null}
      </form>
    </div>
  )
}

function ResourceList() {
  const { resource } = useParams()
  const config = findResource(resource)
  const [q, setQ] = useState("")
  const query = useQuery<Page<Record<string, unknown>>>(config ? `/${config.key}?include_unpublished=true&page_size=100&q=${encodeURIComponent(q)}` : null, { auth: true })
  if (!config) return <p>That section does not exist.</p>
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="display text-4xl">{config.label}</h1>
        <Link to={`/admin/${config.key}/new`} className="rounded-full bg-ink px-4 py-2 text-sm text-cream">
          New
        </Link>
      </div>
      <input className="field mt-4 max-w-sm" value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search" />
      {query.loading && !query.data ? <p className="mt-6 text-sm">Loading…</p> : null}
      {query.error ? <p className="mt-4 text-sm text-rust">{query.error}</p> : null}
      <div className="mt-4 overflow-x-auto rounded-2xl bg-white">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="px-4 py-3">Record</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {query.data?.items.map((item) => (
              <tr key={String(item.id)} className="border-t border-line">
                <td className="px-4 py-3">{String(item[config.titleField] || item.slug || item.id)}</td>
                <td className="px-4 py-3">{item.published === false ? "Draft" : "Published"}</td>
                <td className="px-4 py-3 text-right">
                  <Link to={`/admin/${config.key}/${item.id}`} className="text-teal">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ResourceForm() {
  const { resource, id } = useParams()
  const config = findResource(resource)
  const navigate = useNavigate()
  const existing = useQuery<Record<string, unknown>>(config && id && id !== "new" ? `/${config.key}/${id}` : null, { auth: true })
  const [state, setState] = useState<Record<string, unknown>>({})
  const [error, setError] = useState("")
  const [ready, setReady] = useState(id === "new")
  useEffect(() => {
    if (!config) return
    if (id === "new") {
      setState(blank(config))
      setReady(true)
      return
    }
    if (existing.data) {
      setState(fromDocument(config, existing.data))
      setReady(true)
    }
  }, [config, id, existing.data])
  if (!config) return <p>That section does not exist.</p>
  if (!ready || (id !== "new" && existing.loading)) return <p>Loading…</p>
  async function save(event: FormEvent) {
    event.preventDefault()
    if (!config || !id) return
    setError("")
    const payload = toPayload(config, state)
    try {
      if (id === "new") await api(`/${config.key}`, { method: "POST", body: JSON.stringify(payload) }, true)
      else await api(`/${config.key}/${id}`, { method: "PUT", body: JSON.stringify(payload) }, true)
      navigate(`/admin/${config.key}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Save failed")
    }
  }
  return (
    <form onSubmit={save} className="max-w-3xl space-y-4">
      <h1 className="display text-4xl">{id === "new" ? "New" : "Edit"} {config.label.replace(/s$/, "")}</h1>
      {config.fields.map((field) => (
        <FieldControl key={field.name} field={field} value={state[field.name]} onChange={(value) => setState((current) => ({ ...current, [field.name]: value }))} />
      ))}
      {error ? <p className="text-sm text-rust">{error}</p> : null}
      <div className="flex gap-3">
        <button className="rounded-full bg-ink px-5 py-3 text-sm text-cream" type="submit">
          Save
        </button>
        {id !== "new" ? (
          <button
            type="button"
            className="rounded-full border border-rust px-5 py-3 text-sm text-rust"
            onClick={async () => {
              if (!config || !id || !confirm("Delete this record?")) return
              await api(`/${config.key}/${id}`, { method: "DELETE" }, true)
              navigate(`/admin/${config.key}`)
            }}
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  )
}

function blank(config: ResourceConfig) {
  return Object.fromEntries(config.fields.map((field) => [field.name, emptyValue(field)]))
}

function emptyValue(field: Field) {
  if (field.type === "checkbox") return field.name === "published" || field.name === "is_placeholder"
  if (field.type === "number") return 0
  if (field.type === "objects") return []
  return ""
}

function fromDocument(config: ResourceConfig, doc: Record<string, unknown>) {
  const next: Record<string, unknown> = {}
  for (const field of config.fields) {
    const value = doc[field.name]
    if (field.type === "lines") next[field.name] = Array.isArray(value) ? value.join("\n") : ""
    else if (value === undefined || value === null) next[field.name] = emptyValue(field)
    else next[field.name] = value
  }
  return next
}

function toPayload(config: ResourceConfig, state: Record<string, unknown>) {
  const payload: Record<string, unknown> = {}
  for (const field of config.fields) {
    const value = state[field.name]
    if (field.name === "slug" && !String(value ?? "").trim()) continue
    if (field.type === "lines") {
      payload[field.name] = String(value ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    } else if (field.type === "number") payload[field.name] = Number(value || 0)
    else payload[field.name] = value
  }
  return payload
}

function FieldControl({ field, value, onChange }: { field: Field; value: unknown; onChange: (value: unknown) => void }) {
  const label = <span className="mb-1 block text-sm font-medium">{field.label}</span>
  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
        {field.label}
      </label>
    )
  }
  if (field.type === "textarea" || field.type === "markdown" || field.type === "lines") {
    return (
      <label className="block">
        {label}
        <textarea className="field min-h-28" value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />
      </label>
    )
  }
  if (field.type === "select") {
    return (
      <label className="block">
        {label}
        <select className="field" value={String(value ?? "")} onChange={(event) => onChange(event.target.value)}>
          <option value="">Select</option>
          {field.options?.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
    )
  }
  if (field.type === "image") {
    return (
      <label className="block">
        {label}
        <input className="field" value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />
        <input
          className="mt-2 block text-sm"
          type="file"
          accept="image/*"
          onChange={async (event) => {
            const file = event.target.files?.[0]
            if (!file) return
            const body = new FormData()
            body.append("file", file)
            const uploaded = await api<{ url: string }>("/uploads", { method: "POST", body }, true)
            onChange(uploaded.url)
          }}
        />
        {value ? <img src={mediaUrl(String(value))} alt="" className="mt-3 h-24 rounded-xl object-cover" /> : null}
      </label>
    )
  }
  if (field.type === "objects") {
    const rows = Array.isArray(value) ? (value as Record<string, unknown>[]) : []
    return (
      <fieldset className="rounded-2xl border border-line p-4">
        <legend className="px-1 text-sm font-medium">{field.label}</legend>
        <div className="space-y-3">
          {rows.map((row, index) => (
            <div key={index} className="grid gap-2 rounded-xl bg-paper p-3">
              {field.itemFields?.map((item) =>
                item.type === "checkbox" ? (
                  <label key={item.name} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={Boolean(row[item.name])}
                      onChange={(event) => {
                        const next = [...rows]
                        next[index] = { ...row, [item.name]: event.target.checked }
                        onChange(next)
                      }}
                    />
                    {item.label}
                  </label>
                ) : (
                  <input
                    key={item.name}
                    className="field"
                    placeholder={item.label}
                    value={String(row[item.name] ?? "")}
                    onChange={(event) => {
                      const next = [...rows]
                      next[index] = { ...row, [item.name]: event.target.value }
                      onChange(next)
                    }}
                  />
                ),
              )}
              <button type="button" className="text-left text-xs text-rust" onClick={() => onChange(rows.filter((_, rowIndex) => rowIndex !== index))}>
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-3 text-sm text-teal"
          onClick={() => onChange([...rows, Object.fromEntries((field.itemFields ?? []).map((item) => [item.name, item.type === "checkbox" ? true : ""]))])}
        >
          Add item
        </button>
      </fieldset>
    )
  }
  return (
    <label className="block">
      {label}
      <input className="field" type={field.type === "number" ? "number" : "text"} value={String(value ?? "")} onChange={(event) => onChange(field.type === "number" ? Number(event.target.value) : event.target.value)} />
    </label>
  )
}

function Inbox({ kind }: { kind: "inquiries" | "applications" }) {
  const path = kind === "inquiries" ? "/inquiries?page_size=100" : "/job-applications?page_size=100"
  const query = useQuery<Page<Inquiry | Application>>(path, { auth: true })
  if (query.loading && !query.data) return <p>Loading…</p>
  if (!query.data) return <p>{query.error}</p>
  return (
    <div>
      <h1 className="display text-4xl">{kind === "inquiries" ? "Inquiries" : "Applications"}</h1>
      <div className="mt-6 space-y-3">
        {query.data.items.map((item) => (
          <article key={item.id} className="rounded-2xl bg-white p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium">
                {item.name} · {item.email}
                {"company" in item && item.company ? ` · ${item.company}` : ""}
                {"job_title" in item && item.job_title ? ` · ${item.job_title}` : ""}
              </p>
              <select
                className="field w-auto"
                value={item.status}
                onChange={async (event) => {
                  const endpoint = kind === "inquiries" ? `/inquiries/${item.id}` : `/job-applications/${item.id}`
                  await api(endpoint, { method: "PUT", body: JSON.stringify({ status: event.target.value }) }, true)
                  query.reload()
                }}
              >
                {(kind === "inquiries" ? ["new", "in_review", "closed"] : ["new", "reviewing", "archived"]).map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-muted">{"message" in item ? item.message : item.cover_letter}</p>
            <button
              type="button"
              className="mt-3 text-xs text-rust"
              onClick={async () => {
                const endpoint = kind === "inquiries" ? `/inquiries/${item.id}` : `/job-applications/${item.id}`
                await api(endpoint, { method: "DELETE" }, true)
                query.reload()
              }}
            >
              Delete
            </button>
          </article>
        ))}
        {query.data.items.length === 0 ? <p className="text-muted">Nothing here yet.</p> : null}
      </div>
    </div>
  )
}

function SettingsPage() {
  const query = useQuery<Settings>("/settings", { auth: true })
  const [draft, setDraft] = useState<Settings | null>(null)
  const [message, setMessage] = useState("")
  useEffect(() => {
    if (query.data) setDraft(structuredClone(query.data))
  }, [query.data])
  if (!draft) return <p>Loading settings…</p>
  const set = (path: string, value: unknown) => {
    setDraft((current) => {
      if (!current) return current
      const next = structuredClone(current)
      const parts = path.split(".")
      let cursor: Record<string, unknown> = next as unknown as Record<string, unknown>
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
      onSubmit={async (event) => {
        event.preventDefault()
        setMessage("")
        try {
          const saved = await api<Settings>("/settings", { method: "PUT", body: JSON.stringify(draft) }, true)
          setDraft(saved)
          setMessage("Settings saved.")
        } catch (caught) {
          setMessage(caught instanceof Error ? caught.message : "Save failed")
        }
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
          <div key={`${stat.label}-${index}`} className="grid gap-2 rounded-2xl bg-white p-4 md:grid-cols-4">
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
      <button className="rounded-full bg-ink px-5 py-3 text-sm text-cream" type="submit">
        Save settings
      </button>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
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
