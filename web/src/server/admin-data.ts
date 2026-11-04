import "server-only"
import { countDocuments, listDocuments } from "./repository"
import { SPECS, spec } from "./specs"
import type { Analytics, Inquiry } from "@/services/types"

export function adminOverview(): Analytics {
  const counts: Record<string, number> = {}
  for (const item of SPECS) counts[item.table] = countDocuments(item)
  const inquiries = spec("inquiries")
  const applications = spec("job-applications")
  return {
    counts,
    inquiries: {
      total: counts[inquiries.table],
      new: countDocuments(inquiries, { status: "new" }),
      in_review: countDocuments(inquiries, { status: "in_review" }),
    },
    applications: {
      total: counts[applications.table],
      new: countDocuments(applications, { status: "new" }),
    },
    recent_inquiries: listDocuments<Inquiry>(inquiries, { pageSize: 6 }).items,
    note: "This overview counts records stored in the database. It is not website traffic analytics.",
  }
}

/** Fixed-format timestamp, so server and browser render the same text. */
export function formatStamp(iso: unknown) {
  return typeof iso === "string" && iso.length >= 16 ? `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC` : ""
}
