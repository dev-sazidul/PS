"use client"

import type { ReactNode } from "react"
import { NavLink } from "@/lib/router"

export function SideLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink to={to} end={to === "/admin"} className={({ isActive }) => `block whitespace-nowrap rounded-xl px-3 py-2 text-sm ${isActive ? "bg-white/10 text-gold-2" : "text-cream/75"}`}>
      {children}
    </NavLink>
  )
}
