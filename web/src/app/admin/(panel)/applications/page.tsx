import { InboxList } from "@/admin/InboxList"
import { pageNumber } from "@/admin/Pager"
import { requireAdminPage } from "@/server/session"

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  await requireAdminPage()
  const { page } = await searchParams
  return <InboxList kind="applications" page={pageNumber(page)} />
}
