"use client"

import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { deleteSubmission, setSubmissionStatus } from "@/app/admin/actions"
import type { Application, Inquiry } from "@/services/types"

const STATUSES = {
  inquiries: ["new", "in_review", "closed"],
  applications: ["new", "reviewing", "archived"],
} as const

type Props =
  | { kind: "inquiries"; item: Inquiry; received: string }
  | { kind: "applications"; item: Application; received: string }

function safeLink(url: string | undefined) {
  return url && /^https?:\/\//i.test(url) ? url : ""
}

export function InboxItem({ kind, item, received }: Props) {
  const router = useRouter()
  const [status, setStatus] = useState<string>(item.status)
  const [error, setError] = useState("")
  const [pending, startTransition] = useTransition()

  function changeStatus(next: string) {
    const previous = status
    setStatus(next)
    setError("")
    startTransition(async () => {
      const result = await setSubmissionStatus(kind, item.id, next)
      if (!result.ok) {
        setStatus(previous)
        setError(result.error)
      }
    })
  }

  function remove() {
    if (!confirm(`Delete this ${kind === "inquiries" ? "inquiry" : "application"} from ${item.name}? This cannot be undone.`)) return
    setError("")
    startTransition(async () => {
      const result = await deleteSubmission(kind, item.id)
      if (!result.ok) setError(result.error)
      else router.refresh()
    })
  }

  const details: [string, string][] =
    kind === "inquiries"
      ? [
          ["Company", item.company],
          ["Phone", item.phone],
          ["Service", item.service],
          ["Budget", item.budget],
        ]
      : [
          ["Role", item.job_title],
          ["Phone", item.phone],
        ]
  const portfolio = kind === "applications" ? safeLink(item.portfolio_url) : ""
  const resume = kind === "applications" && item.resume_url?.startsWith("/admin/files/") ? item.resume_url : ""

  return (
    <article className="rounded-2xl bg-white p-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">
          {item.name} ·{" "}
          <a href={`mailto:${item.email}`} className="text-teal">
            {item.email}
          </a>
        </p>
        <div className="flex items-center gap-3">
          {received ? <span className="text-xs text-muted">{received}</span> : null}
          <select className="field w-auto" value={status} disabled={pending} onChange={(event) => changeStatus(event.target.value)} aria-label="Status">
            {STATUSES[kind].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
        {details
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label}>
              <dt className="inline">{label}: </dt>
              <dd className="inline text-ink">{value}</dd>
            </div>
          ))}
        {portfolio ? (
          <a href={portfolio} target="_blank" rel="noreferrer noopener" className="text-teal">
            Portfolio
          </a>
        ) : null}
        {resume ? (
          <a href={resume} className="text-teal">
            Download résumé
          </a>
        ) : null}
      </dl>
      <p className="mt-2 whitespace-pre-wrap text-muted">{kind === "inquiries" ? item.message : item.cover_letter}</p>
      {error ? (
        <p className="mt-2 text-xs text-rust" role="alert">
          {error}
        </p>
      ) : null}
      <button type="button" className="mt-3 text-xs text-rust disabled:opacity-60" onClick={remove} disabled={pending}>
        Delete
      </button>
    </article>
  )
}
