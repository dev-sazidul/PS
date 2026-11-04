"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { Navigation } from "@/services/types"

const NavigationContext = createContext<Navigation | null>(null)

export function NavigationProvider({ value, children }: { value: Navigation; children: ReactNode }) {
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

/** Company settings and menu lists, loaded once by the site layout. */
export function useNavigation() {
  const value = useContext(NavigationContext)
  if (!value) throw new Error("useNavigation must be used inside the site layout")
  return value
}
