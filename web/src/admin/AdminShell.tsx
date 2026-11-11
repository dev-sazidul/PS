import type { ReactNode } from "react"
import { logout } from "@/app/admin/actions"
import { resources } from "@/admin/resources"
import { SideLink } from "@/admin/SideLink"

export function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[250px_1fr]">
      <aside className="bg-ink text-cream md:min-h-screen">
        <div className="px-5 py-6">
          <div className="flex items-center gap-3">
            <img src="/brand/logo.jpg" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-cover" />
            <p className="text-sm font-semibold">FutureSolutionAI CMS</p>
          </div>
          <p className="mt-2 truncate text-xs text-cream/60" title={email}>{email}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:block md:space-y-1">
          <SideLink to="/admin">Overview</SideLink>
          <SideLink to="/admin/settings">Company & homepage</SideLink>
          <SideLink to="/admin/inquiries">Inquiries</SideLink>
          <SideLink to="/admin/applications">Applications</SideLink>
          {resources.map((item) => (
            <SideLink key={item.key} to={`/admin/${item.key}`}>
              {item.label}
            </SideLink>
          ))}
        </nav>
        <form action={logout}>
          <button type="submit" className="m-4 text-sm text-gold-2">
            Log out
          </button>
        </form>
      </aside>
      <div className="px-5 py-8 md:px-8">{children}</div>
    </div>
  )
}
