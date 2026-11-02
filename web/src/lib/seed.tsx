"use client"

import { createContext, useContext, type ReactNode } from "react"
import { NavigationProvider } from "@/lib/router"

const SeedContext = createContext<Record<string, unknown | null> | null>(null)

export function useSeeds() {
  return useContext(SeedContext)
}

export function SeedProvider({ entries, navigation, children }: { entries: Record<string, unknown | null>; navigation?: unknown; children: ReactNode }) {
  const seeded = <SeedContext.Provider value={entries}>{children}</SeedContext.Provider>
  if (navigation === undefined) return seeded
  return <NavigationProvider value={navigation}>{seeded}</NavigationProvider>
}
