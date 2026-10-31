import { motion } from "framer-motion"
import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { CursorMascot } from "@/components/cursor/CursorMascot"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { PageError, PageLoader } from "@/components/ui/primitives"
import { useQuery } from "@/hooks/useQuery"
import type { Navigation } from "@/services/types"
import { siteUrl } from "@/services/format"

export function SiteLayout() {
  const location = useLocation()
  const navigation = useQuery<Navigation>("/navigation")

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "auto" : "auto" })
  }, [location.pathname])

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
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <Outlet context={navigation.data} />
      </motion.main>
      <Footer navigation={navigation.data} />
      <CursorMascot />
    </div>
  )
}
