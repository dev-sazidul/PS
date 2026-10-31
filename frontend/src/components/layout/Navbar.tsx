import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import type { Navigation } from "@/services/types"
import { Icon } from "@/components/ui/Icon"
import { Button, Logo } from "@/components/ui/primitives"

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

export function Navbar({ navigation }: { navigation: Navigation }) {
  const location = useLocation()
  const home = location.pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState<MenuKey>(null)
  const [mobile, setMobile] = useState(false)
  const [mobileSection, setMobileSection] = useState<MenuKey>(null)
  const [heroReady, setHeroReady] = useState(false)
  const solid = !home || scrolled || Boolean(menu) || mobile || !heroReady

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenu(null)
    setMobile(false)
    const mark = () => setHeroReady(Boolean(document.querySelector("[data-hero]")))
    mark()
    const observer = new MutationObserver(mark)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [location.pathname])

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

  const featuredService = navigation.services.find((item) => item.featured) ?? navigation.services[0]
  const featuredProduct = navigation.products.find((item) => item.featured) ?? navigation.products[0]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${solid ? "bg-cream/95 text-ink shadow-[0_10px_40px_rgb(18_23_31/0.06)] backdrop-blur" : "bg-transparent text-cream"}`}
      onMouseLeave={() => setMenu(null)}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="FSolution home" data-cursor="link">
          <Logo light={!solid} />
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {links.map((link) => (
            <div key={link.label} onMouseEnter={() => setMenu(link.menu ?? null)}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm transition ${isActive ? "bg-ink/5" : "hover:bg-ink/5"} ${solid ? "" : "hover:bg-white/10"}`
                }
              >
                {link.label}
              </NavLink>
            </div>
          ))}
        </nav>
        <div className="hidden xl:block">
          <Button to="/contact" variant={solid ? "primary" : "light"}>
            Let’s talk
          </Button>
        </div>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-current/20 xl:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile((open) => !open)}>
          {mobile ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {menu ? (
        <div className="hidden border-t border-line bg-cream text-ink xl:block" onMouseEnter={() => setMenu(menu)}>
          <div className="container-page grid gap-8 py-8 lg:grid-cols-[1.4fr_0.8fr]">
            {menu === "services" ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {navigation.services.map((item) => (
                  <Link key={item.slug} to={`/services/${item.slug}`} className="flex gap-3 rounded-2xl p-3 transition hover:bg-white" data-cursor="link">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mist text-teal">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{item.summary}</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
            {menu === "industries" ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {navigation.industries.map((item) => (
                  <Link key={item.slug} to={`/industries/${item.slug}`} className="flex gap-3 rounded-2xl p-3 transition hover:bg-white" data-cursor="link">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper text-ink">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{item.summary}</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
            {menu === "products" ? (
              <div className="grid gap-3">
                {navigation.products.map((item) => (
                  <Link key={item.slug} to={`/products/${item.slug}`} className="rounded-2xl p-4 transition hover:bg-white" data-cursor="link">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">{item.tagline || item.summary}</span>
                  </Link>
                ))}
              </div>
            ) : null}
            {menu === "resources" ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {["blog", "insight", "case-study", "news", "whitepaper", "tutorial"].map((category) => {
                  const match = navigation.resources.find((item) => item.category === category)
                  return (
                    <Link key={category} to={match ? `/resources/${match.slug}` : `/resources?category=${category}`} className="rounded-2xl p-4 transition hover:bg-white" data-cursor="link">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">{category.replace("-", " ")}</span>
                      <span className="mt-2 block text-sm font-medium">{match?.title ?? "View the library"}</span>
                      <span className="mt-1 block text-xs text-muted">{match?.excerpt ?? "Published notes from the studio."}</span>
                    </Link>
                  )
                })}
              </div>
            ) : null}
            <aside className="rounded-[1.4rem] bg-ink p-6 text-cream">
              {menu === "products" && featuredProduct ? (
                <>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-2">Featured product</p>
                  <h3 className="mt-3 text-2xl font-semibold">{featuredProduct.name}</h3>
                  <p className="mt-2 text-sm text-cream/75">{featuredProduct.summary || featuredProduct.tagline}</p>
                  <Link to={`/products/${featuredProduct.slug}`} className="mt-5 inline-block text-sm text-gold-2">
                    View product
                  </Link>
                </>
              ) : featuredService ? (
                <>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-2">Featured</p>
                  <h3 className="mt-3 text-2xl font-semibold">{menu === "resources" ? "From the library" : featuredService.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">
                    {menu === "resources" ? navigation.resources[0]?.excerpt : featuredService.summary}
                  </p>
                  <Link to={menu === "resources" ? "/resources" : `/services/${featuredService.slug}`} className="mt-5 inline-block text-sm text-gold-2">
                    Continue
                  </Link>
                </>
              ) : null}
            </aside>
          </div>
        </div>
      ) : null}
      {mobile ? (
        <div className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-line bg-cream px-5 py-4 text-ink xl:hidden">
          {links.map((link) => (
            <div key={link.label} className="border-b border-line/80">
              <div className="flex items-center justify-between">
                <Link to={link.to} className="py-3 text-base font-medium">
                  {link.label}
                </Link>
                {link.menu ? (
                  <button type="button" className="px-3 py-3 text-xs uppercase tracking-[0.14em] text-muted" onClick={() => setMobileSection((current) => (current === link.menu ? null : link.menu ?? null))}>
                    {mobileSection === link.menu ? "Hide" : "Menu"}
                  </button>
                ) : null}
              </div>
              {link.menu && mobileSection === link.menu ? (
                <div className="grid gap-2 pb-4">
                  {link.menu === "services"
                    ? navigation.services.map((item) => (
                        <Link key={item.slug} to={`/services/${item.slug}`} className="text-sm text-muted">
                          {item.title}
                        </Link>
                      ))
                    : null}
                  {link.menu === "industries"
                    ? navigation.industries.map((item) => (
                        <Link key={item.slug} to={`/industries/${item.slug}`} className="text-sm text-muted">
                          {item.title}
                        </Link>
                      ))
                    : null}
                  {link.menu === "products"
                    ? navigation.products.map((item) => (
                        <Link key={item.slug} to={`/products/${item.slug}`} className="text-sm text-muted">
                          {item.name}
                        </Link>
                      ))
                    : null}
                  {link.menu === "resources"
                    ? navigation.resources.slice(0, 6).map((item) => (
                        <Link key={item.slug} to={`/resources/${item.slug}`} className="text-sm text-muted">
                          {item.title}
                        </Link>
                      ))
                    : null}
                </div>
              ) : null}
            </div>
          ))}
          <div className="py-4">
            <Button to="/contact">Let’s talk</Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
