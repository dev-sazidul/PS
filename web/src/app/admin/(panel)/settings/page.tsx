import { SettingsForm } from "@/admin/SettingsForm"
import { requireAdminPage } from "@/server/session"
import { getCompanySettings } from "@/server/settings"

export default async function SettingsPage() {
  await requireAdminPage()
  return <SettingsForm initial={getCompanySettings()} />
}
