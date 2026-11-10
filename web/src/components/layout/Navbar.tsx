"use client"

import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "@/lib/router"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
import { whatsappUrl } from "@/lib/phone"
import type { Navigation } from "@/services/types"
import { categoryLabel } from "@/services/format"
import { Icon } from "@/components/ui/Icon"
import { ProductMark } from "@/components/content/Cards"
import { Button, EASE, Logo, Media, SampleBadge } from "@/components/ui/primitives"

type MenuKey = "services" | "industries" | "products" | "resources" | null

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services", menu: "services" as const },
  { label: "Industries", to: "/industries", menu: "industries" as const },
  { label: "Products", to: "/products", menu: "products" as const },
  { label: "Resources", to: "/resources", menu: "resources" as const },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
]

const resourceCategories = ["blog", "insight", "case-study", "news", "whitepaper", "tutorial"]

export function Navbar({ navigation }: { navigation: Navigation }) {
  const location = useLocation()
  const home = location.pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState<MenuKey>(null)
  const [mobile, setMobile] = useState(false)
  const [mobileSection, setMobileSection] = useState<MenuKey>(null)
  const [heroReady, setHeroReady] = useState(false)
  const solid = !home || scrolled || Boolean(menu) || mobile || !heroReady
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenu(null)
    setMobile(false)
    setScrolled(window.scrollY > 16)
    const mark = () => setHeroReady(Boolean(document.querySelector("[data-hero]")))
    mark()
    const observer = new MutationObserver(mark)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobile])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(null)
        setMobile(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${solid ? "bg-cream/90 text-ink shadow-[0_1px_0_rgb(13_17_23/0.06),0_14px_40px_rgb(13_17_23/0.06)] backdrop-blur-xl" : "bg-transparent text-cream"}`} onMouseLeave={() => setMenu(null)}>
      <motion.span style={{ scaleX: progress }} className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-gold-2 via-teal-2 to-gold-2" aria-hidden="true" />
      <div className="container-page flex h-[var(--nav-h)] items-center justify-between gap-4">
        <Link to="/" aria-label="FutureSolutionAI home" data-cursor="link" className="relative z-10 min-w-0 shrink">
          <Logo light={!solid} />
        </Link>

        <nav className="hidden items-center gap-0.5 nav:flex" aria-label="Primary">
          {links.map((link) => (
            <div key={link.label} onMouseEnter={() => setMenu(link.menu ?? null)} className="relative">
              <NavLink
                to={link.to}
                end={link.to === "/"}
                aria-haspopup={link.menu ? "true" : undefined}
                aria-expanded={link.menu ? menu === link.menu : undefined}
                onFocus={() => setMenu(link.menu ?? null)}
                className={({ isActive }) => `group relative inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[13.5px] font-medium transition-colors duration-300 xl:px-3.5 xl:text-[14px] ${isActive ? (solid ? "text-ink" : "text-cream") : solid ? "text-ink/70 hover:text-ink" : "text-cream/75 hover:text-cream"}`}
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {link.menu ? <ChevronDown size={14} className={`transition-transform duration-300 ${menu === link.menu ? "rotate-180" : ""}`} /> : null}
                    <span className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-expo ${isActive || menu === link.menu ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                  </>
                )}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 nav:flex">
          <Button to="/contact" variant={solid ? "primary" : "light"} arrow>
            Let’s talk
          </Button>
        </div>

        <button type="button" className={`relative z-10 grid h-11 w-11 place-items-center rounded-full border transition-colors nav:hidden ${solid ? "border-ink/15" : "border-cream/25"}`} aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile((open) => !open)}>
          {mobile ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {menu ? (
          <motion.div key={menu} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }} className="absolute inset-x-0 top-full hidden border-t border-line bg-cream text-ink shadow-[0_40px_80px_rgb(13_17_23/0.12)] nav:block" onMouseEnter={() => setMenu(menu)}>
            <div className="container-page grid min-w-0 gap-10 py-9 lg:grid-cols-[minmax(0,1fr)_minmax(220px,320px)] 2xl:grid-cols-[minmax(0,1fr)_380px]">
              <MegaColumns menu={menu} navigation={navigation} />
              <MegaFeature menu={menu} navigation={navigation} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobile ? (
          <motion.div key="drawer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-var(--nav-h))] overflow-y-auto bg-cream text-ink nav:hidden">
            <div className="container-page flex min-h-full min-w-0 flex-col py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <ul className="divide-y divide-line">
                {links.map((link, index) => (
                  <motion.li key={link.label} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * index, duration: 0.4, ease: EASE }}>
                    <div className="flex items-center justify-between">
                      <Link to={link.to} className="display min-w-0 break-words py-3.5 text-[1.65rem] leading-none xs:text-[1.9rem] sm:text-[2.3rem]">
                        {link.label}
                      </Link>
                      {link.menu ? (
                        <button type="button" aria-expanded={mobileSection === link.menu} aria-label={`Toggle ${link.label} menu`} className="grid h-10 w-10 place-items-center rounded-full border border-line" onClick={() => setMobileSection((current) => (current === link.menu ? null : (link.menu ?? null)))}>
                          <ChevronDown size={16} className={`transition-transform duration-300 ${mobileSection === link.menu ? "rotate-180" : ""}`} />
                        </button>
                      ) : null}
                    </div>
                    <AnimatePresence initial={false}>
                      {link.menu && mobileSection === link.menu ? (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                          <div className="grid gap-1 pb-5 xs:grid-cols-2">
                            <MobileLinks menu={link.menu} navigation={navigation} />
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-5 border-t border-line py-6">
                <Button to="/contact" size="lg" arrow className="w-full sm:w-auto">
                  Let’s talk
                </Button>
                <p className="text-sm text-muted">
                  <a href={`mailto:${navigation.settings.email}`} className="link-ul text-ink">
                    {navigation.settings.email}
                  </a>
                  <span className="px-2">·</span>
                  <a href={whatsappUrl(navigation.settings.phone)} className="link-ul text-ink" target="_blank" rel="noopener noreferrer">
                    {navigation.settings.phone}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function MegaColumns({ menu, navigation }: { menu: Exclude<MenuKey, null>; navigation: Navigation }) {
  if (menu === "services") {
    return (
      <div>
        <MegaHeading label="Services" to="/services" />
        <div className="mt-4 grid gap-1 sm:grid-cols-2">
          {navigation.services.map((item) => (
            <Link key={item.slug} to={`/services/${item.slug}`} data-cursor="link" className="group flex gap-3 rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mist text-teal transition-colors duration-300 group-hover:bg-ink group-hover:text-gold-2">
                <Icon name={item.icon} size={18} strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{item.title}</span>
                <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">{item.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    )
  }
  if (menu === "industries") {
    return (
      <div>
        <MegaHeading label="Industries" to="/industries" />
        <div className="mt-4 grid gap-1 sm:grid-cols-2">
          {navigation.industries.map((item) => (
            <Link key={item.slug} to={`/industries/${item.slug}`} data-cursor="link" className="group flex gap-3 rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-gold-2">
                <Icon name={item.icon} size={18} strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{item.title}</span>
                <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">{item.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    )
  }
  if (menu === "products") {
    return (
      <div>
        <MegaHeading label="Products" to="/products" />
        <div className="mt-4 grid gap-1 sm:grid-cols-2">
          {navigation.products.map((item) => (
            <Link key={item.slug} to={`/products/${item.slug}`} data-cursor="link" className="group flex gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
              <ProductMark name={item.name} color={item.mark_color} size="sm" />
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  {item.name}
                  {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
                </span>
                <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">{item.tagline || item.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div>
      <MegaHeading label="Resources" to="/resources" />
      <div className="mt-4 grid gap-1 sm:grid-cols-2 2xl:grid-cols-3">
        {resourceCategories.map((category) => {
          const match = navigation.resources.find((item) => item.category === category)
          return (
            <Link key={category} to={match ? `/resources/${match.slug}` : `/resources?category=${category}`} data-cursor="link" className="group rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
              <span className="eyebrow-plain">{categoryLabel(category)}</span>
              <span className="mt-2 line-clamp-2 block text-sm font-medium leading-snug">{match?.title ?? "Browse the library"}</span>
              <span className="mt-1 line-clamp-2 block text-xs text-muted">{match?.excerpt ?? "Published notes from the studio."}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function MegaHeading({ label, to }: { label: string; to: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line pb-3">
      <p className="mono-label text-muted">{label}</p>
      <Link to={to} className="group inline-flex items-center gap-1 text-xs font-medium text-teal">
        <span className="link-ul">View all</span>
        <ArrowUpRight size={13} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </div>
  )
}

function MegaFeature({ menu, navigation }: { menu: Exclude<MenuKey, null>; navigation: Navigation }) {
  const service = navigation.services.find((item) => item.featured) ?? navigation.services[0]
  const industry = navigation.industries.find((item) => item.featured) ?? navigation.industries[0]
  const product = navigation.products.find((item) => item.featured) ?? navigation.products[0]
  const resource = navigation.resources.find((item) => item.featured) ?? navigation.resources[0]

  const feature =
    menu === "services" && service
      ? { label: "Featured service", title: service.title, text: service.summary, image: service.image_url, to: `/services/${service.slug}` }
      : menu === "industries" && industry
        ? { label: "Featured industry", title: industry.title, text: industry.summary, image: industry.image_url, to: `/industries/${industry.slug}` }
        : menu === "products" && product
          ? { label: "Featured product", title: product.name, text: product.tagline || product.summary, image: product.screenshot_url, to: `/products/${product.slug}` }
          : resource
            ? { label: "From the library", title: resource.title, text: resource.excerpt, image: resource.cover_url, to: `/resources/${resource.slug}` }
            : null
  if (!feature) return null
  return (
    <Link to={feature.to} data-cursor="card" className="group relative hidden min-h-[340px] overflow-hidden rounded-xl2 bg-ink text-cream lg:block 2xl:min-h-[400px]">
      <Media src={feature.image} alt="" sizes="380px" className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1200ms] ease-expo group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
      <div className="relative flex h-full flex-col justify-end p-6">
        <p className="eyebrow-plain text-gold-2">{feature.label}</p>
        <h3 className="display mt-3 text-2xl leading-tight">{feature.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-cream/75">{feature.text}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold-2">
          Continue <ArrowUpRight size={15} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

function MobileLinks({ menu, navigation }: { menu: Exclude<MenuKey, null>; navigation: Navigation }) {
  const rowClass = "flex items-center gap-3 rounded-xl px-2 py-2.5 text-[15px] text-ink-soft transition-colors hover:bg-white"
  if (menu === "services") {
    return (
      <>
        {navigation.services.map((item) => (
          <Link key={item.slug} to={`/services/${item.slug}`} className={rowClass}>
            <Icon name={item.icon} size={16} className="shrink-0 text-teal" /> {item.title}
          </Link>
        ))}
      </>
    )
  }
  if (menu === "industries") {
    return (
      <>
        {navigation.industries.map((item) => (
          <Link key={item.slug} to={`/industries/${item.slug}`} className={rowClass}>
            <Icon name={item.icon} size={16} className="shrink-0 text-teal" /> {item.title}
          </Link>
        ))}
      </>
    )
  }
  if (menu === "products") {
    return (
      <>
        {navigation.products.map((item) => (
          <Link key={item.slug} to={`/products/${item.slug}`} className={rowClass}>
            <ProductMark name={item.name} color={item.mark_color} size="sm" /> {item.name}
          </Link>
        ))}
      </>
    )
  }
  return (
    <>
      {resourceCategories.map((category) => {
        const match = navigation.resources.find((item) => item.category === category)
        return (
          <Link key={category} to={match ? `/resources/${match.slug}` : `/resources?category=${category}`} className={rowClass}>
            {categoryLabel(category)}
          </Link>
        )
      })}
    </>
  )
}
