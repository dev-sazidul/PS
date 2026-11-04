import { AdminShell } from "@/admin/AdminShell"
import { requireAdminPage } from "@/server/session"

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage()
  return <AdminShell email={admin.email}>{children}</AdminShell>
}
