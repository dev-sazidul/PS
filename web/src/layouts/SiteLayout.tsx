"use client"

import { useEffect, useRef } from "react"
import { PageError } from "@/components/ui/primitives"
import { useLocation } from "@/lib/router"

export function ApiUnavailable() {
  return <PageError message="The API is unavailable." />
}

export function RouteEffects() {
  const location = useLocation()
  const first = useRef(true)

  useEffect(() => {
    const main = document.getElementById("main")
    if (!first.current && main) {
      main.animate(
        [
          { opacity: 0, transform: "translateY(14px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
      )
    }
    first.current = false
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [location.pathname, location.hash])

  return null
}
