import { ArrowUpRight, Linkedin } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import type { Industry, Product, Project, Resource, Service, TeamMember } from "@/services/types"
import { categoryLabel } from "@/services/format"
import { Icon } from "@/components/ui/Icon"
import { Media, Pill, SampleBadge } from "@/components/ui/primitives"

const pad = (index: number) => String(index + 1).padStart(2, "0")

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function ServiceCard({ item, index = 0 }: { item: Service; index?: number }) {
  return (
    <Link to={`/services/${item.slug}`} data-cursor="card" className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-line bg-white transition-[border-color,box-shadow] duration-500 hover:border-ink hover:shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-2">
        <Media src={item.image_url} alt="" sizes="(max-width: 768px) 100vw, 33vw" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-cream/95 text-teal shadow-soft">
          <Icon name={item.icon} size={20} strokeWidth={1.75} />
        </span>
        <span className="absolute right-4 top-4 font-mono text-[11px] text-cream/80">{pad(index)}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-xl font-semibold tracking-tight md:text-[1.35rem]">{item.title}</h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">{item.summary}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal">
          <span className="link-ul">Learn more</span>
          <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

export function ServiceRow({ item, index, onHover }: { item: Service; index: number; onHover?: (index: number | null) => void }) {
  return (
    <li>
      <Link
        to={`/services/${item.slug}`}
        data-cursor="link"
        onMouseEnter={() => onHover?.(index)}
        onFocus={() => onHover?.(index)}
        className="group grid grid-cols-[2.2rem_1fr_2.75rem] items-center gap-3 py-5 sm:grid-cols-[3rem_1fr_3rem] sm:gap-5 md:py-7"
      >
        <span className="font-mono text-xs text-muted transition-colors group-hover:text-gold">{pad(index)}</span>
        <span className="min-w-0">
          <span className="flex items-center gap-3">
            <Icon name={item.icon} size={18} strokeWidth={1.75} className="hidden shrink-0 text-teal sm:block" />
            <span className="text-xl font-medium tracking-tight transition-transform duration-500 ease-expo group-hover:translate-x-1 md:text-[1.6rem]">{item.title}</span>
          </span>
          <span className="mt-1.5 block max-w-xl text-sm leading-relaxed text-muted md:text-[15px]">{item.summary}</span>
        </span>
        <span className="grid h-10 w-10 place-items-center justify-self-end rounded-full border border-line transition-all duration-500 ease-expo group-hover:border-ink group-hover:bg-ink group-hover:text-cream sm:h-12 sm:w-12">
          <ArrowUpRight size={17} />
        </span>
      </Link>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export function IndustryCard({ item, index = 0, className = "" }: { item: Industry; index?: number; className?: string }) {
  return (
    <Link to={`/industries/${item.slug}`} data-cursor="card" className={`group relative block overflow-hidden rounded-xl2 bg-ink-2 ${className}`}>
      <Media src={item.image_url} alt="" sizes="(max-width: 640px) 80vw, 400px" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/5 transition-opacity duration-500 group-hover:opacity-90" />
      <div className="relative flex h-full flex-col justify-between p-5 text-cream md:p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-cream/70">{pad(index)}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full glass">
            <Icon name={item.icon} size={17} strokeWidth={1.75} />
          </span>
        </div>
        <div>
          <h3 className="display text-[1.7rem] leading-none md:text-[2rem]">{item.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-cream/75">{item.summary}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-2">
            Explore <ArrowUpRight size={15} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export function ProjectCard({ item, featured = false }: { item: Project; featured?: boolean }) {
  if (featured) {
    return (
      <Link to={`/work/${item.slug}`} data-cursor="card" className="group relative block overflow-hidden rounded-xl2 bg-ink-2 text-cream">
        <div className="aspect-[4/5] xs:aspect-[4/3] md:aspect-[21/10] 2xl:aspect-[21/9]">
          <Media src={item.thumbnail_url} alt="" priority sizes="(max-width: 1280px) 100vw, 1360px" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.04]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent md:bg-gradient-to-r md:from-ink/90 md:via-ink/40 md:to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:max-w-xl md:p-10 lg:p-12">
          <div className="flex flex-wrap items-center gap-2">
            <Pill light>{item.industry}</Pill>
            {item.is_sample ? <SampleBadge light>Sample case</SampleBadge> : null}
          </div>
          <h3 className="display mt-4 text-display-4 text-cream">{item.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-cream/75 md:text-base">{item.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {item.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="font-mono text-[11px] uppercase tracking-wider text-cream/60">
                {tech}
              </span>
            ))}
          </div>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-2">
            View case study <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    )
  }
  return (
    <Link to={`/work/${item.slug}`} data-cursor="card" className="group block">
      <div className="relative overflow-hidden rounded-xl2 bg-ink-2">
        <div className="aspect-[4/3]">
          <Media src={item.thumbnail_url} alt="" sizes="(max-width: 768px) 100vw, 33vw" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-105" />
        </div>
        <span className="absolute right-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="pt-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="font-mono uppercase tracking-wider">{item.industry}</span>
          {item.is_sample ? <SampleBadge>Sample case</SampleBadge> : null}
        </div>
        <h3 className="mt-2.5 text-xl font-semibold tracking-tight md:text-2xl">{item.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{item.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.technologies.slice(0, 3).map((tech) => (
            <Pill key={tech}>{tech}</Pill>
          ))}
        </div>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */

export function ResourceCard({ item }: { item: Resource }) {
  return (
    <Link to={`/resources/${item.slug}`} data-cursor="card" className="group flex h-full flex-col">
      <div className="overflow-hidden rounded-xl2 bg-ink-2">
        <div className="aspect-[16/10]">
          <Media src={item.cover_url} alt="" sizes="(max-width: 768px) 100vw, 33vw" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-105" />
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow-plain">{categoryLabel(item.category)}</span>
          {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight transition-colors group-hover:text-teal">{item.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{item.excerpt}</p>
        <p className="mono-label mt-4 text-muted">
          {item.author} · {item.read_time}
        </p>
      </div>
    </Link>
  )
}

export function ResourceFeature({ item }: { item: Resource }) {
  return (
    <Link to={`/resources/${item.slug}`} data-cursor="card" className="group relative block h-full min-h-[22rem] overflow-hidden rounded-xl2 bg-ink-2 text-cream md:min-h-[28rem]">
      <Media src={item.cover_url} alt="" sizes="(max-width: 1024px) 100vw, 60vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5" />
      <div className="relative flex h-full flex-col justify-end p-6 md:p-9">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow-plain text-gold-2">{categoryLabel(item.category)}</span>
          {item.is_sample ? <SampleBadge light>Sample</SampleBadge> : null}
        </div>
        <h3 className="display mt-3 max-w-xl text-display-4 text-cream">{item.title}</h3>
        <p className="mt-3 max-w-lg line-clamp-2 text-sm leading-relaxed text-cream/75 md:text-base">{item.excerpt}</p>
        <p className="mono-label mt-5 text-cream/60">
          {item.author} · {item.read_time}
        </p>
      </div>
    </Link>
  )
}

export function ResourceRow({ item }: { item: Resource }) {
  return (
    <Link to={`/resources/${item.slug}`} data-cursor="link" className="group flex gap-4 border-t border-line py-5 first:border-t-0 md:gap-5">
      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-ink-2 xs:h-24 xs:w-32">
        <Media src={item.cover_url} alt="" sizes="160px" className="h-full w-full object-cover transition-transform duration-1000 ease-expo group-hover:scale-110" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow-plain">{categoryLabel(item.category)}</span>
          {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
        </div>
        <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-teal md:text-lg">{item.title}</h3>
        <p className="mono-label mt-2 text-muted">{item.read_time}</p>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export function ProductMark({ name, color, size = "md" }: { name: string; color?: string; size?: "sm" | "md" | "lg" }) {
  const letters = name.slice(0, 2).toUpperCase()
  const dims = size === "lg" ? "h-16 w-16 text-lg rounded-[1.2rem]" : size === "sm" ? "h-10 w-10 text-xs rounded-xl" : "h-14 w-14 text-sm rounded-2xl"
  return (
    <span className={`grid shrink-0 place-items-center font-semibold tracking-wide text-cream shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] ${dims}`} style={{ background: `linear-gradient(145deg, ${color || "#176a60"}, ${color || "#176a60"}cc)` }}>
      {letters}
    </span>
  )
}

export function DeviceFrame({ src, alt, className = "", priority = false, tone = "light" }: { src?: string; alt: string; className?: string; priority?: boolean; tone?: "light" | "dark" }) {
  return (
    <div className={`overflow-hidden rounded-[1.4rem] border p-2 shadow-lift ${tone === "dark" ? "border-white/10 bg-white/5" : "border-line bg-paper"} ${className}`}>
      <div className="mb-2 flex items-center gap-1.5 px-2 pt-1">
        <span className={`h-2 w-2 rounded-full ${tone === "dark" ? "bg-white/20" : "bg-sand"}`} />
        <span className={`h-2 w-2 rounded-full ${tone === "dark" ? "bg-white/20" : "bg-sand"}`} />
        <span className={`h-2 w-2 rounded-full ${tone === "dark" ? "bg-white/20" : "bg-sand"}`} />
        <span className={`ml-3 h-2 flex-1 rounded-full ${tone === "dark" ? "bg-white/10" : "bg-sand/70"}`} />
      </div>
      <Media src={src} alt={alt} priority={priority} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[16/10] w-full rounded-lg object-cover" />
    </div>
  )
}

export function ProductRow({ item, reverse = false, tone = "light" }: { item: Product; reverse?: boolean; tone?: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <article className={`relative overflow-hidden rounded-xl2 ${dark ? "dark-band grain text-cream" : "border border-line bg-white"}`}>
      <div className={`relative z-[2] grid items-center gap-8 p-6 md:p-10 lg:grid-cols-12 lg:gap-12 xl:p-14 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <ProductMark name={item.name} color={item.mark_color} />
            <div>
              <p className={`mono-label ${dark ? "text-cream/60" : "text-muted"}`}>{item.category}</p>
              <h3 className="display mt-1 text-[2rem] leading-none md:text-[2.4rem]">{item.name}</h3>
            </div>
          </div>
          {item.is_sample ? (
            <div className="mt-5">
              <SampleBadge light={dark}>Sample product</SampleBadge>
            </div>
          ) : null}
          <p className={`mt-5 text-lg leading-snug md:text-xl ${dark ? "text-cream/90" : "text-ink-soft"}`}>{item.tagline}</p>
          <p className={`mt-3 text-[15px] leading-relaxed ${dark ? "text-cream/65" : "text-muted"}`}>{item.summary}</p>
          <ul className={`mt-6 divide-y ${dark ? "divide-white/10" : "divide-line"}`}>
            {item.features.slice(0, 3).map((feature, index) => (
              <li key={feature.title} className="flex gap-4 py-3 text-sm">
                <span className={`font-mono text-xs ${dark ? "text-gold-2" : "text-gold"}`}>{pad(index)}</span>
                <span>
                  <span className="font-medium">{feature.title}</span>
                  <span className={dark ? "text-cream/60" : "text-muted"}> — {feature.description}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={`/products/${item.slug}`} data-cursor="button" className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 ${dark ? "bg-cream text-ink hover:bg-white" : "bg-ink text-cream hover:bg-teal"}`}>
              Product details <ArrowUpRight size={15} />
            </Link>
            <Link to={`/contact?service=${encodeURIComponent(`Demo request: ${item.name}`)}`} data-cursor="button" className={`inline-flex items-center rounded-full border px-5 py-3 text-sm font-medium transition-colors duration-300 ${dark ? "border-white/25 text-cream hover:border-white/60" : "border-ink/15 hover:border-ink"}`}>
              Request demo
            </Link>
          </div>
        </div>
        <motion.div className="lg:col-span-7" whileHover={{ rotateX: 2, rotateY: reverse ? 3 : -3, scale: 1.01 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 1600 }}>
          <DeviceFrame src={item.screenshot_url} alt={`${item.name} interface`} tone={tone} />
        </motion.div>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* People                                                              */
/* ------------------------------------------------------------------ */

export function PersonCard({ person, size = "md", className = "" }: { person: TeamMember; size?: "md" | "lg"; className?: string }) {
  const large = size === "lg"
  return (
    <figure data-cursor="card" className={`group relative overflow-hidden rounded-xl2 bg-ink-2 text-cream ${className}`}>
      <div className={large ? "aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-full lg:min-h-[38rem]" : "aspect-[3/4] sm:aspect-[4/5]"}>
        <Media src={person.portrait_url} alt={`${person.full_name}, ${person.designation}`} sizes={large ? "(max-width: 1024px) 100vw, 42vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"} className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.05]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(13_17_23/0.05)_0%,rgb(13_17_23/0.15)_42%,rgb(13_17_23/0.92)_100%)] transition-opacity duration-500" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-2/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <figcaption className={`absolute inset-x-0 bottom-0 ${large ? "p-6 md:p-8" : "p-4 sm:p-5"}`}>
        {person.is_placeholder ? <SampleBadge light>Placeholder profile</SampleBadge> : null}
        <p className={`mono-label mt-3 text-gold-2 ${large ? "text-[11px]" : ""}`}>{person.designation}</p>
        <h3 className={`mt-1.5 font-semibold tracking-tight ${large ? "display text-display-4" : "text-[1.05rem] leading-tight sm:text-lg"}`}>{person.full_name}</h3>
        <div className={`grid transition-[grid-template-rows] duration-500 ease-expo ${large ? "grid-rows-[1fr]" : "grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]"}`}>
          <div className="overflow-hidden">
            <p className={`mt-3 leading-relaxed text-cream/75 ${large ? "max-w-md text-[15px]" : "line-clamp-4 text-sm"}`}>{person.bio}</p>
            {person.linkedin_url ? (
              <a href={person.linkedin_url} className="mt-4 inline-flex items-center gap-2 text-sm text-cream" target="_blank" rel="noreferrer">
                <Linkedin size={15} /> <span className="link-ul">LinkedIn</span>
              </a>
            ) : (
              <p className="mono-label mt-4 text-cream/45">LinkedIn not provided</p>
            )}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
