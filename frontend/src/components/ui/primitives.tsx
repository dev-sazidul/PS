import { useEffect, useRef, useState } from "react"
import type { MouseEvent, ReactNode } from "react"
import { Link } from "react-router-dom"
import { headlineParts, mediaUrl, siteUrl } from "@/services/format"

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill={light ? "#fbf9f5" : "#12171f"} />
        <path d="M10 9h15.5M10 9v18M10 17.5h11" fill="none" stroke={light ? "#12171f" : "#c6a36a"} strokeWidth="2.4" />
      </svg>
      <span>
        <span className={`block text-[1.05rem] font-semibold leading-none tracking-tight ${light ? "text-cream" : "text-ink"}`}>
          FSolution
        </span>
        <span className={`mt-1 block text-[10px] uppercase tracking-[0.18em] ${light ? "text-cream/60" : "text-muted"}`}>
          Software & IT
        </span>
      </span>
    </span>
  )
}

type ButtonProps = {
  to?: string
  href?: string
  type?: "button" | "submit"
  variant?: "primary" | "light" | "line" | "gold"
  className?: string
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
}

const buttonStyles = {
  primary: "bg-ink text-cream hover:bg-teal",
  light: "bg-cream text-ink hover:bg-white",
  line: "border border-current/30 bg-transparent",
  gold: "bg-gold-2 text-ink hover:bg-gold",
}

export function Button({ to, href, type = "button", variant = "primary", className = "", children, onClick, disabled }: ButtonProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const classNameAll = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition ${buttonStyles[variant]} ${className} disabled:cursor-not-allowed disabled:opacity-60`
  const onMove = (event: MouseEvent<HTMLElement>) => {
    const node = ref.current
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    node.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }
  const inner = (
    <span ref={ref} className="inline-flex items-center gap-2 transition-transform duration-200">
      {children}
    </span>
  )
  if (to) {
    return (
      <Link to={to} data-cursor="button" className={classNameAll} onMouseMove={onMove} onMouseLeave={onLeave}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} data-cursor="button" className={classNameAll} onMouseMove={onMove} onMouseLeave={onLeave}>
        {inner}
      </a>
    )
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} data-cursor="button" className={classNameAll} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </button>
  )
}

export function SampleBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
      {children}
    </span>
  )
}

export function Media({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src?: string
  alt: string
  className?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div className={`bg-[linear-gradient(145deg,#e6dece,#f3f0e8)] ${className}`} role="img" aria-label={alt} />
  }
  return (
    <img
      src={mediaUrl(src)}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={className} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  action,
}: {
  eyebrow?: string
  title: string
  text?: string
  light?: boolean
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className={`eyebrow ${light ? "text-gold-2" : ""}`}>{eyebrow}</p> : null}
        <h2 className={`display mt-3 text-4xl md:text-5xl ${light ? "text-cream" : "text-ink"}`}>{title}</h2>
        {text ? <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-cream/75" : "text-muted"}`}>{text}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function Headline({ text, highlight }: { text: string; highlight?: string }) {
  const parts = headlineParts(text, highlight)
  if (!parts.highlight) return <>{text}</>
  return (
    <>
      {parts.before}
      <em className="italic text-gold-2">{parts.highlight}</em>
      {parts.after}
    </>
  )
}

export function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [current, setCurrent] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value)
      return
    }
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 1100)
          const eased = 1 - (1 - progress) ** 3
          setCurrent(Math.round(value * eased))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])
  return (
    <span ref={ref}>
      {prefix}
      {current}
      {suffix}
    </span>
  )
}

export function PageLoader() {
  return (
    <div className="grid min-h-[50vh] place-items-center px-6 py-24">
      <div className="text-center">
        <Logo />
        <p className="mt-4 text-sm text-muted">Loading the studio</p>
      </div>
    </div>
  )
}

export function PageError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="container-page py-28">
      <p className="eyebrow">Connection</p>
      <h1 className="display mt-3 text-4xl">The site content could not be loaded.</h1>
      <p className="mt-4 max-w-xl text-muted">{message || "Start the API and MongoDB, then try again."}</p>
      {onRetry ? (
        <button type="button" className="mt-6 rounded-full bg-ink px-5 py-3 text-sm text-cream" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  )
}

export function Seo({
  title,
  description,
  path = "",
  image,
}: {
  title: string
  description: string
  path?: string
  image?: string
}) {
  useEffect(() => {
    const url = siteUrl(path || "/")
    const brand = import.meta.env.VITE_SITE_NAME || "FSolution"
    const fullTitle = title.includes(brand) ? title : `${title} — ${brand}`
    document.title = fullTitle
    const set = (selector: string, create: () => HTMLElement, content: string) => {
      let node = document.head.querySelector(selector)
      if (!node) {
        node = create()
        document.head.appendChild(node)
      }
      node.setAttribute("content", content)
    }
    set('meta[name="description"]', () => {
      const meta = document.createElement("meta")
      meta.name = "description"
      return meta
    }, description)
    set('meta[property="og:title"]', () => Object.assign(document.createElement("meta"), { }), fullTitle)
    const ogTitle = document.querySelector('meta[property="og:title"]') ?? document.createElement("meta")
    ogTitle.setAttribute("property", "og:title")
    ogTitle.setAttribute("content", fullTitle)
    if (!ogTitle.parentElement) document.head.appendChild(ogTitle)
    const tags: [string, string, string][] = [
      ["property", "og:description", description],
      ["property", "og:url", url],
      ["property", "og:type", "website"],
      ["name", "twitter:card", image ? "summary_large_image" : "summary"],
      ["name", "twitter:title", fullTitle],
      ["name", "twitter:description", description],
    ]
    if (image) tags.push(["property", "og:image", image], ["name", "twitter:image", image])
    for (const [attr, key, content] of tags) {
      let node = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (!node) {
        node = document.createElement("meta")
        node.setAttribute(attr, key)
        document.head.appendChild(node)
      }
      node.setAttribute("content", content)
    }
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement("link")
      canonical.setAttribute("rel", "canonical")
      document.head.appendChild(canonical)
    }
    canonical.setAttribute("href", url)
  }, [title, description, path, image])
  return null
}
