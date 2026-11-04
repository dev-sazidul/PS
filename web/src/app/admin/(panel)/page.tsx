import { PasswordForm } from "@/admin/PasswordForm"
import { adminOverview } from "@/server/admin-data"
import { requireAdminPage } from "@/server/session"

export default async function DashboardPage() {
  await requireAdminPage()
  const data = adminOverview()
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
      <PasswordForm />
    </div>
  )
}
