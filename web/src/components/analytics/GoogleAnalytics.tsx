"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useEffect } from "react"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Survives a Strict Mode remount so the same URL is not sent twice. */
let lastPage = ""

/** One page_view per URL. The initial gtag config does not send its own page_view. */
export function GoogleAnalytics() {
  const pathname = usePathname()
  const query = useSearchParams().toString()

  useEffect(() => {
    const page_path = query ? `${pathname}?${query}` : pathname
    const timer = window.setTimeout(() => {
      if (lastPage === page_path || typeof window.gtag !== "function") return
      lastPage = page_path
      window.gtag("event", "page_view", {
        page_path,
        page_location: `${window.location.origin}${page_path}`,
        page_title: document.title,
      })
    }, 0)
    return () => window.clearTimeout(timer)
  }, [pathname, query])

  return null
}
