import Link from "next/link"
import { notFound } from "next/navigation"
import { Pager, pageNumber } from "@/admin/Pager"
import { findResource } from "@/admin/resources"
import { listDocuments } from "@/server/repository"
import { requireAdminPage } from "@/server/session"
import { findSpec } from "@/server/specs"

const PAGE_SIZE = 50

type Props = {
  params: Promise<{ resource: string }>
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>
}

export default async function ResourceListPage({ params, searchParams }: Props) {
  await requireAdminPage()
  const { resource } = await params
  const { q: rawQuery, page } = await searchParams
  const config = findResource(resource)
  const target = findSpec(resource)
  if (!config || !target || target.submission) notFound()
  const q = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery) ?? ""
  const result = listDocuments<Record<string, unknown>>(target, { q, page: pageNumber(page), pageSize: PAGE_SIZE, includeUnpublished: true })
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="display text-4xl">{config.label}</h1>
        <Link href={`/admin/${config.key}/new`} className="rounded-full bg-ink px-4 py-2 text-sm text-cream">
          New
        </Link>
      </div>
      <form className="mt-4 flex max-w-sm gap-2" role="search">
        <input className="field" name="q" defaultValue={q} placeholder="Search" aria-label={`Search ${config.label}`} />
        <button type="submit" className="rounded-full border border-line px-4 text-sm">
          Search
        </button>
      </form>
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
            {result.items.map((item) => (
              <tr key={String(item.id)} className="border-t border-line">
                <td className="px-4 py-3">{String(item[config.titleField] || item.slug || item.id)}</td>
                <td className="px-4 py-3">{item.published === false ? "Draft" : "Published"}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/${config.key}/${item.id}`} className="text-teal">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {result.items.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-muted" colSpan={3}>
                  {q ? "No records match this search." : "No records yet."}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <Pager basePath={`/admin/${config.key}`} page={result.page} pageSize={PAGE_SIZE} total={result.total} query={{ q }} />
    </div>
  )
}
