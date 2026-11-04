import { redirect } from "next/navigation"
import { LoginForm } from "@/admin/LoginForm"
import { getCurrentAdmin } from "@/server/session"

export default async function LoginPage() {
  if (await getCurrentAdmin()) redirect("/admin")
  return <LoginForm />
}
