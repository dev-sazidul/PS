import { AnimatePresence, motion } from "framer-motion"
import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { CursorMascot } from "@/components/cursor/CursorMascot"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { EASE, PageError, PageLoader } from "@/components/ui/primitives"
import { useQuery } from "@/hooks/useQuery"
import type { Navigation } from "@/services/types"
import { siteUrl } from "@/services/format"

export function SiteLayout() {
  const location = useLocation()
  const navigation = useQuery<Navigation>("/navigation")

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [location.pathname, location.hash])

  useEffect(() => {
    const settings = navigation.data?.settings
    if (!settings) return
    const scriptId = "org-jsonld"
    const existing = document.getElementById(scriptId)
    const script = existing ?? document.createElement("script")
    script.id = scriptId
    script.setAttribute("type", "application/ld+json")
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: settings.company_name,
      url: siteUrl("/"),
      email: settings.email,
      telephone: settings.phone,
      description: settings.seo.description,
      address: settings.address,
      sameAs: Object.values(settings.socials || {}).filter(Boolean),
    })
    if (!existing) document.head.appendChild(script)
  }, [navigation.data])

  if (navigation.loading && !navigation.data) return <PageLoader />
  if (!navigation.data) return <PageError message={navigation.error || "The API is unavailable."} onRetry={navigation.reload} />

  return (
    <div className="min-h-screen">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar navigation={navigation.data} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main id="main" key={location.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.22 } }} transition={{ duration: 0.5, ease: EASE }}>
          <Outlet context={navigation.data} />
        </motion.main>
      </AnimatePresence>
      <Footer navigation={navigation.data} />
      <CursorMascot />
    </div>
  )
}
