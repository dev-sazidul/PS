"use client"

import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import type { FormEvent } from "react"
import { deleteResource, saveResource, uploadImage } from "@/app/admin/actions"
import { findResource } from "@/admin/resources"
import type { Field, ResourceConfig } from "@/admin/resources"
import { mediaUrl } from "@/services/format"

type Props = { resourceKey: string; id: string; initial: Record<string, unknown> | null }

export function ResourceForm({ resourceKey, id, initial }: Props) {
  const config = findResource(resourceKey)
  const router = useRouter()
  const [state, setState] = useState<Record<string, unknown>>(() => (config ? (initial ? fromDocument(config, initial) : blank(config)) : {}))
  const [error, setError] = useState("")
  const [pending, startTransition] = useTransition()
  if (!config) return <p>That section does not exist.</p>
  const isNew = id === "new"

  function save(event: FormEvent) {
    event.preventDefault()
    if (!config) return
    setError("")
    startTransition(async () => {
      const result = await saveResource(config.key, id, toPayload(config, state))
      if (!result.ok) {
        setError(result.error)
        return
      }
      router.push(`/admin/${config.key}`)
    })
  }

  function remove() {
    if (!config || !confirm("Delete this record?")) return
    setError("")
    startTransition(async () => {
      const result = await deleteResource(config.key, id)
      if (!result.ok) {
        setError(result.error)
        return
      }
      router.push(`/admin/${config.key}`)
    })
  }

  return (
    <form onSubmit={save} className="max-w-3xl space-y-4">
      <h1 className="display text-4xl">
        {isNew ? "New" : "Edit"} {config.label.replace(/s$/, "")}
      </h1>
      {config.fields.map((field) => (
        <FieldControl key={field.name} field={field} value={state[field.name]} onChange={(value) => setState((current) => ({ ...current, [field.name]: value }))} />
      ))}
      {error ? (
        <p className="text-sm text-rust" role="alert">
          {error}
        </p>
      ) : null}
      <div className="flex gap-3">
        <button className="rounded-full bg-ink px-5 py-3 text-sm text-cream disabled:opacity-60" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </button>
        {!isNew ? (
          <button type="button" className="rounded-full border border-rust px-5 py-3 text-sm text-rust disabled:opacity-60" onClick={remove} disabled={pending}>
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

function ImageField({ field, value, onChange }: { field: Field; value: unknown; onChange: (value: unknown) => void }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{field.label}</span>
      <input className="field" value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />
      <input
        className="mt-2 block text-sm"
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        disabled={uploading}
        onChange={async (event) => {
          const input = event.currentTarget
          const file = input.files?.[0]
          if (!file) return
          setError("")
          setUploading(true)
          const body = new FormData()
          body.append("file", file)
          try {
            const result = await uploadImage(body)
            if (result.ok && result.url) onChange(result.url)
            else setError(result.ok ? "Upload failed" : result.error)
          } catch {
            setError("Upload failed. The file may be too large.")
          } finally {
            setUploading(false)
            input.value = ""
          }
        }}
      />
      {uploading ? <p className="mt-1 text-xs text-muted">Uploading…</p> : null}
      {error ? <p className="mt-1 text-xs text-rust">{error}</p> : null}
      {value ? <img src={mediaUrl(String(value))} alt="" className="mt-3 h-24 rounded-xl object-cover" /> : null}
    </label>
  )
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
  if (field.type === "image") return <ImageField field={field} value={value} onChange={onChange} />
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
