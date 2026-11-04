import { InboxItem } from "@/admin/InboxItem"
import { Pager } from "@/admin/Pager"
import { formatStamp } from "@/server/admin-data"
import { listDocuments } from "@/server/repository"
import { spec } from "@/server/specs"
import type { Application, Inquiry } from "@/services/types"

const PAGE_SIZE = 50

export function InboxList({ kind, page }: { kind: "inquiries" | "applications"; page: number }) {
  const title = kind === "inquiries" ? "Inquiries" : "Applications"
  const basePath = `/admin/${kind}`
  if (kind === "inquiries") {
    const result = listDocuments<Inquiry>(spec("inquiries"), { page, pageSize: PAGE_SIZE })
    return (
      <Shell title={title} empty={result.items.length === 0}>
        {result.items.map((item) => (
          <InboxItem key={item.id} kind="inquiries" item={item} received={formatStamp(item.created_at)} />
        ))}
        <Pager basePath={basePath} page={result.page} pageSize={PAGE_SIZE} total={result.total} />
      </Shell>
    )
  }
  const result = listDocuments<Application>(spec("job-applications"), { page, pageSize: PAGE_SIZE })
  return (
    <Shell title={title} empty={result.items.length === 0}>
      {result.items.map((item) => (
        <InboxItem key={item.id} kind="applications" item={item} received={formatStamp(item.created_at)} />
      ))}
      <Pager basePath={basePath} page={result.page} pageSize={PAGE_SIZE} total={result.total} />
    </Shell>
  )
}

function Shell({ title, empty, children }: { title: string; empty: boolean; children: React.ReactNode }) {
  return (
    <div>
      <h1 className="display text-4xl">{title}</h1>
      <div className="mt-6 space-y-3">
        {children}
        {empty ? <p className="text-muted">Nothing here yet.</p> : null}
      </div>
    </div>
  )
}
