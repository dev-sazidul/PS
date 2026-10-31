import { useEffect, useRef, useState } from "react"
import type { CSSProperties, MouseEvent, ReactNode } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { headlineParts, mediaUrl, siteUrl } from "@/services/format"

export const EASE = [0.22, 1, 0.36, 1] as const

/* ------------------------------------------------------------------ */
/* Brand                                                               */
/* ------------------------------------------------------------------ */

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="12" fill={light ? "#faf8f3" : "#0d1117"} />
        <path d="M12.5 11.5h16M12.5 11.5v18M12.5 20.5h11.5" fill="none" stroke={light ? "#0d1117" : "#c9a76b"} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="28.5" cy="28.5" r="2.6" fill={light ? "#176a60" : "#2a8f82"} />
      </svg>
      {compact ? null : (
        <span className="leading-none">
          <span className={`block text-[1.08rem] font-semibold tracking-tight ${light ? "text-cream" : "text-ink"}`}>FSolution</span>
          <span className={`mt-1 block text-[9.5px] uppercase tracking-[0.2em] ${light ? "text-cream/55" : "text-muted"}`}>Software & IT</span>
        </span>
      )}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonProps = {
  to?: string
  href?: string
  type?: "button" | "submit"
  variant?: "primary" | "light" | "line" | "gold" | "ghost" | "teal"
  size?: "sm" | "md" | "lg"
  arrow?: boolean
  className?: string
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
}

const buttonStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-ink text-cream hover:bg-teal",
  light: "bg-cream text-ink hover:bg-white",
  line: "border border-current/25 bg-transparent hover:border-current/70",
  gold: "bg-gold-2 text-ink hover:bg-gold hover:text-cream",
  ghost: "glass text-cream hover:bg-white/15",
  teal: "bg-teal text-cream hover:bg-teal-2",
}

const buttonSizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-[15px] md:px-7 md:py-4",
}

export function Button({ to, href, type = "button", variant = "primary", size = "md", arrow = false, className = "", children, onClick, disabled }: ButtonProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const classNameAll = `group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,color] duration-300 ${buttonStyles[variant]} ${buttonSizes[size]} ${className} disabled:cursor-not-allowed disabled:opacity-60`
  const onMove = (event: MouseEvent<HTMLElement>) => {
    const node = ref.current
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    node.style.transform = `translate(${x * 0.18}px, ${y * 0.26}px)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }
  const inner = (
    <span ref={ref} className="inline-flex items-center gap-2 transition-transform duration-300 ease-out">
      {children}
      {arrow ? (
        <span className="relative grid h-4 w-4 place-items-center overflow-hidden">
          <ArrowRight size={15} className="absolute transition-transform duration-500 ease-expo group-hover/btn:translate-x-5" />
          <ArrowRight size={15} className="absolute -translate-x-5 transition-transform duration-500 ease-expo group-hover/btn:translate-x-0" />
        </span>
      ) : null}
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

export function ArrowLink({ to, children, light = false, className = "" }: { to: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <Link to={to} data-cursor="link" className={`group inline-flex items-center gap-2 text-sm font-medium ${light ? "text-gold-2" : "text-teal"} ${className}`}>
      <span className="link-ul">{children}</span>
      <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  )
}

export function IconButton({ onClick, label, children, light = false }: { onClick: () => void; label: string; children: ReactNode; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-cursor="button"
      className={`grid h-11 w-11 place-items-center rounded-full border transition duration-300 ${light ? "border-white/20 text-cream hover:bg-cream hover:text-ink" : "border-line text-ink hover:bg-ink hover:text-cream"}`}
    >
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Labels                                                              */
/* ------------------------------------------------------------------ */

export function SampleBadge({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${light ? "border-gold-2/40 bg-gold-2/10 text-gold-2" : "border-gold/35 bg-gold/10 text-gold"}`}>
      <span className="h-1 w-1 rounded-full bg-current" />
      {children}
    </span>
  )
}

export function Pill({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs ${light ? "border-white/15 bg-white/5 text-cream/80" : "border-line bg-white text-ink-soft"} ${className}`}>{children}</span>
}

export function Notice({ children, light = false, className = "" }: { children: string; light?: boolean; className?: string }) {
  if (!children) return null
  return (
    <p className={`flex max-w-3xl items-start gap-2 text-sm leading-relaxed ${light ? "text-gold-2/90" : "text-gold"} ${className}`}>
      <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
      <span>{children}</span>
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

const WIDTHS = [480, 768, 1024, 1400, 1800]

function responsiveSet(src: string) {
  if (!src.includes("images.unsplash.com") || /[?&]h=\d+/.test(src)) return undefined
  if (!/[?&]w=\d+/.test(src)) return undefined
  return WIDTHS.map((width) => `${src.replace(/([?&])w=\d+/, `$1w=${width}`)} ${width}w`).join(", ")
}

export function Media({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 50vw",
  style,
}: {
  src?: string
  alt: string
  className?: string
  priority?: boolean
  sizes?: string
  style?: CSSProperties
}) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div className={`bg-[linear-gradient(145deg,#e5dccb,#f2eee6_60%,#e4f1ee)] ${className}`} role="img" aria-label={alt} style={style} />
  }
  const url = mediaUrl(src)
  return (
    <img
      src={url}
      srcSet={responsiveSet(url)}
      sizes={sizes}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */

export function Reveal({ children, className = "", delay = 0, y = 28, once = true, style }: { children: ReactNode; className?: string; delay?: number; y?: number; once?: boolean; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once, margin: "-8% 0px -8% 0px" }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

export const staggerParent = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } }
export const staggerChild = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }

export function Stagger({ children, className = "", amount = 0.15 }: { children: ReactNode; className?: string; amount?: number }) {
  return (
    <motion.div className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerChild}>
      {children}
    </motion.div>
  )
}

export function ImageReveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(0 0 100% 0 round var(--radius-xl))" }}
      whileInView={{ clipPath: "inset(0 0 0% 0 round var(--radius-xl))" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

type SplitProps = {
  text: string
  highlight?: string
  className?: string
  as?: "h1" | "h2" | "h3" | "p"
  delay?: number
  inView?: boolean
  light?: boolean
}

export function SplitHeadline({ text, highlight, className = "", as = "h1", delay = 0, inView = false, light = false }: SplitProps) {
  const Tag = as
  const start = highlight ? text.indexOf(highlight) : -1
  const end = start >= 0 && highlight ? start + highlight.length : -1
  const words = text.split(" ")
  let cursor = 0
  const nodes = words.map((word, index) => {
    const wordStart = cursor
    const wordEnd = cursor + word.length
    cursor = wordEnd + 1
    const inHighlight = start >= 0 && wordStart < end && wordEnd > start
    return (
      <motion.span
        key={`${word}-${index}`}
        className={`inline-block will-change-transform ${inHighlight ? `display-italic ${light ? "text-gold-2" : "text-gold"}` : ""}`}
        initial={{ opacity: 0, y: "0.55em", filter: "blur(6px)" }}
        {...(inView ? { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }, viewport: { once: true, amount: 0.6 } } : { animate: { opacity: 1, y: 0, filter: "blur(0px)" } })}
        transition={{ duration: 0.9, delay: delay + index * 0.045, ease: EASE }}
      >
        {word}
        {index < words.length - 1 ? "\u00A0" : ""}
      </motion.span>
    )
  })
  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true">{nodes}</span>
    </Tag>
  )
}

export function Headline({ text, highlight, light = true }: { text: string; highlight?: string; light?: boolean }) {
  const parts = headlineParts(text, highlight)
  if (!parts.highlight) return <>{text}</>
  return (
    <>
      {parts.before}
      <em className={`display-italic ${light ? "text-gold-2" : "text-gold"}`}>{parts.highlight}</em>
      {parts.after}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Section scaffolding                                                 */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  action,
  align = "split",
  size = "md",
  className = "",
}: {
  eyebrow?: string
  title: string
  text?: string
  light?: boolean
  action?: ReactNode
  align?: "split" | "stack" | "center"
  size?: "md" | "lg"
  className?: string
}) {
  const titleClass = `display mt-4 ${size === "lg" ? "text-display-2" : "text-display-3"} ${light ? "text-cream" : "text-ink"}`
  if (align === "center") {
    return (
      <Reveal className={`mx-auto max-w-3xl text-center ${className}`}>
        {eyebrow ? <p className={`eyebrow-plain ${light ? "text-gold-2" : ""}`}>{eyebrow}</p> : null}
        <h2 className={titleClass}>{title}</h2>
        {text ? <p className={`text-lead mx-auto mt-5 max-w-2xl ${light ? "text-cream/70" : "text-muted"}`}>{text}</p> : null}
        {action ? <div className="mt-7 flex justify-center">{action}</div> : null}
      </Reveal>
    )
  }
  if (align === "stack") {
    return (
      <Reveal className={`max-w-2xl ${className}`}>
        {eyebrow ? <p className={`eyebrow ${light ? "text-gold-2" : ""}`}>{eyebrow}</p> : null}
        <h2 className={titleClass}>{title}</h2>
        {text ? <p className={`text-lead mt-5 ${light ? "text-cream/70" : "text-muted"}`}>{text}</p> : null}
        {action ? <div className="mt-7">{action}</div> : null}
      </Reveal>
    )
  }
  return (
    <Reveal className={`grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        {eyebrow ? <p className={`eyebrow ${light ? "text-gold-2" : ""}`}>{eyebrow}</p> : null}
        <h2 className={titleClass}>{title}</h2>
      </div>
      <div className="flex flex-col gap-5 lg:col-span-5 lg:items-start lg:pb-1">
        {text ? <p className={`text-lead max-w-xl ${light ? "text-cream/70" : "text-muted"}`}>{text}</p> : null}
        {action ? <div>{action}</div> : null}
      </div>
    </Reveal>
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
          const progress = Math.min(1, (now - start) / 1400)
          const eased = 1 - (1 - progress) ** 4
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
    <span ref={ref} className="tabular-nums">
      {prefix}
      {current.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Marquee({ children, duration = 44, reverse = false, className = "" }: { children: ReactNode; duration?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`marquee-pause overflow-hidden ${className}`}>
      <div className="marquee-track" data-reverse={reverse} style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
        {children}
        {children}
      </div>
    </div>
  )
}

export function OrbitText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`spin-slow ${className}`} aria-hidden="true">
      <defs>
        <path id="orbit-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text className="fill-current font-mono text-[12.5px] uppercase tracking-[0.3em]">
        <textPath href="#orbit-path">{text}</textPath>
      </text>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* States                                                              */
/* ------------------------------------------------------------------ */

export function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-6 py-24">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-[spin_1.4s_linear_infinite] rounded-full border-2 border-line border-t-teal" />
        <p className="mono-label mt-5 text-muted">Loading</p>
      </div>
    </div>
  )
}

export function PageError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="container-page py-32">
      <p className="eyebrow">Connection</p>
      <h1 className="display text-display-3 mt-4">The site content could not be loaded.</h1>
      <p className="mt-4 max-w-xl text-muted">{message || "Start the API and MongoDB, then try again."}</p>
      {onRetry ? (
        <div className="mt-6">
          <Button onClick={onRetry}>Try again</Button>
        </div>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */

export function Seo({ title, description, path = "", image }: { title: string; description: string; path?: string; image?: string }) {
  useEffect(() => {
    const url = siteUrl(path || "/")
    const brand = import.meta.env.VITE_SITE_NAME || "FSolution"
    const fullTitle = title.includes(brand) ? title : `${title} — ${brand}`
    document.title = fullTitle
    const upsert = (attr: "name" | "property", key: string, content: string) => {
      let node = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (!node) {
        node = document.createElement("meta")
        node.setAttribute(attr, key)
        document.head.appendChild(node)
      }
      node.setAttribute("content", content)
    }
    upsert("name", "description", description)
    upsert("property", "og:title", fullTitle)
    upsert("property", "og:description", description)
    upsert("property", "og:url", url)
    upsert("property", "og:type", "website")
    upsert("name", "twitter:card", image ? "summary_large_image" : "summary")
    upsert("name", "twitter:title", fullTitle)
    upsert("name", "twitter:description", description)
    if (image) {
      upsert("property", "og:image", image)
      upsert("name", "twitter:image", image)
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
