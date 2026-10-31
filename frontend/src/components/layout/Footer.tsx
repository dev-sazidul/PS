import { Link } from "react-router-dom"
import { Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react"
import type { Navigation } from "@/services/types"
import { Logo } from "@/components/ui/primitives"

const socialIcons = {
  linkedin: Linkedin,
  github: Github,
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
}

export function Footer({ navigation }: { navigation: Navigation }) {
  const { settings } = navigation
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-cream">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">{settings.footer_blurb}</p>
          {settings.demo_notice ? <p className="mt-4 text-xs leading-relaxed text-gold-2">{settings.demo_notice}</p> : null}
        </div>
        <FooterColumn title="Services" links={navigation.services.slice(0, 6).map((item) => ({ href: `/services/${item.slug}`, label: item.title }))} />
        <FooterColumn title="Industries" links={navigation.industries.slice(0, 6).map((item) => ({ href: `/industries/${item.slug}`, label: item.title }))} />
        <FooterColumn title="Products" links={navigation.products.map((item) => ({ href: `/products/${item.slug}`, label: item.name }))} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-2">Resources</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            {navigation.resources.slice(0, 5).map((item) => (
              <li key={item.slug}>
                <Link to={`/resources/${item.slug}`} className="hover:text-cream">
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/case-studies" className="hover:text-cream">
                Case studies
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-6 py-6 text-sm text-cream/70 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {settings.address}
              {settings.contact_is_placeholder ? " · Placeholder" : ""}
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} /> <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> {settings.phone}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {Object.entries(socialIcons).map(([key, Glyph]) => {
              const href = settings.socials?.[key]
              if (!href) return null
              return (
                <a key={key} href={href} aria-label={key} className="text-cream/80 hover:text-cream" target="_blank" rel="noreferrer">
                  <Glyph size={18} />
                </a>
              )
            })}
            <Link to="/privacy" className="hover:text-cream">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-cream">
              Terms & Conditions
            </Link>
          </div>
        </div>
        <p className="container-page pb-8 text-xs text-cream/45">
          © {year} {settings.legal_name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-2">{title}</p>
      <ul className="mt-4 space-y-2 text-sm text-cream/75">
        {links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="hover:text-cream">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
