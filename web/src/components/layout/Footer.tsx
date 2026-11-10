"use client"

import { Link } from "@/lib/router"
import { ArrowUpRight, Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react"
import { whatsappUrl } from "@/lib/phone"
import type { Navigation } from "@/services/types"
import { Button, Logo } from "@/components/ui/primitives"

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
  const socials = Object.entries(socialIcons).filter(([key]) => Boolean(settings.socials?.[key]))
  return (
    <footer className="dark-band grain relative overflow-hidden text-cream">
      <div className="container-page relative z-[2]">
        <div className="grid gap-8 border-b border-white/10 py-14 md:grid-cols-12 md:items-center md:py-20">
          <div className="md:col-span-8">
            <p className="eyebrow text-gold-2">Start a conversation</p>
            <h2 className="display text-display-3 mt-4 max-w-2xl text-cream">Have a system that needs building, or one that needs looking after?</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Button to="/contact" variant="light" size="lg" arrow>
              Start a project
            </Button>
          </div>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream/70">{settings.footer_blurb}</p>
            {settings.demo_notice ? <p className="mt-4 max-w-sm text-xs leading-relaxed text-gold-2/85">{settings.demo_notice}</p> : null}
            <ul className="mt-8 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-2" />
                <span>
                  {settings.address}
                  {settings.contact_is_placeholder ? <span className="mono-label ml-2 text-gold-2/80">Placeholder</span> : null}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-gold-2" />
                <a href={`mailto:${settings.email}`} className="link-ul">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-gold-2" />
                <a href={whatsappUrl(settings.phone)} className="link-ul" target="_blank" rel="noopener noreferrer">
                  {settings.phone}
                </a>
              </li>
            </ul>
          </div>
          <div className="grid gap-10 xs:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn title="Services" more={{ to: "/services", label: "All services" }} links={navigation.services.slice(0, 6).map((item) => ({ href: `/services/${item.slug}`, label: item.title }))} />
            <FooterColumn title="Industries" more={{ to: "/industries", label: "All industries" }} links={navigation.industries.slice(0, 6).map((item) => ({ href: `/industries/${item.slug}`, label: item.title }))} />
            <FooterColumn title="Products" more={{ to: "/products", label: "All products" }} links={navigation.products.map((item) => ({ href: `/products/${item.slug}`, label: item.name }))} />
            <FooterColumn
              title="Company"
              links={[
                { href: "/about", label: "About us" },
                { href: "/leadership", label: "Leadership" },
                { href: "/work", label: "Portfolio" },
                { href: "/case-studies", label: "Case studies" },
                { href: "/resources", label: "Resources" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p className="text-xs">
            © {year} {settings.legal_name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.length ? (
              <span className="flex items-center gap-4">
                {socials.map(([key, Glyph]) => (
                  <a key={key} href={settings.socials[key]} aria-label={key} className="text-cream/70 transition-colors hover:text-gold-2" target="_blank" rel="noreferrer">
                    <Glyph size={17} />
                  </a>
                ))}
              </span>
            ) : null}
            <Link to="/privacy" className="link-ul hover:text-cream">
              Privacy Policy
            </Link>
            <Link to="/terms" className="link-ul hover:text-cream">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="display pointer-events-none relative z-[1] -mb-[0.22em] max-w-full select-none overflow-hidden whitespace-nowrap text-center text-[clamp(2.6rem,16vw,22rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(250_248_243/0.1)]">
        FutureSolutionAI
      </p>
    </footer>
  )
}

function FooterColumn({ title, links, more }: { title: string; links: { href: string; label: string }[]; more?: { to: string; label: string } }) {
  return (
    <div>
      <p className="mono-label text-gold-2">{title}</p>
      <ul className="mt-5 space-y-2.5 text-[14.5px] text-cream/75">
        {links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="link-ul transition-colors hover:text-cream">
              {link.label}
            </Link>
          </li>
        ))}
        {more ? (
          <li className="pt-1">
            <Link to={more.to} className="group inline-flex items-center gap-1 text-xs font-medium text-gold-2">
              {more.label} <ArrowUpRight size={12} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ) : null}
      </ul>
    </div>
  )
}
