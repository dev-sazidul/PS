import Link from "next/link"

export function Pager({ basePath, page, pageSize, total, query = {} }: { basePath: string; page: number; pageSize: number; total: number; query?: Record<string, string> }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  if (pages <= 1) return null
  const href = (target: number) => {
    const params = new URLSearchParams({ ...query, page: String(target) })
    for (const [key, value] of [...params.entries()]) if (!value) params.delete(key)
    return `${basePath}?${params.toString()}`
  }
  return (
    <nav className="mt-4 flex items-center gap-4 text-sm" aria-label="Pagination">
      {page > 1 ? (
        <Link href={href(page - 1)} className="text-teal">
          Previous
        </Link>
      ) : null}
      <span className="text-muted">
        Page {page} of {pages} · {total} records
      </span>
      {page < pages ? (
        <Link href={href(page + 1)} className="text-teal">
          Next
        </Link>
      ) : null}
    </nav>
  )
}

export function pageNumber(value: string | string[] | undefined) {
  const parsed = Number(Array.isArray(value) ? value[0] : value)
  return Number.isFinite(parsed) && parsed >= 1 ? Math.trunc(parsed) : 1
}
