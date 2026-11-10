"use client"

import { useEffect, useRef, useState } from "react"
import type { MouseEvent as ReactMouseEvent } from "react"
import { Link } from "@/lib/router"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react"
import type { HomePayload } from "@/services/types"
import { whatsappUrl } from "@/lib/phone"
import { copyOf } from "@/services/format"
import { ContactForm } from "@/components/forms/ContactForm"
import { IndustryCard, PersonCard, ProductRow, ProjectCard, ResourceFeature, ResourceRow, ServiceRow } from "@/components/content/Cards"
import { Button, CountUp, EASE, IconButton, ImageReveal, Marquee, Media, Notice, OrbitText, Reveal, SampleBadge, SectionHeading, SplitHeadline, Stagger, StaggerItem } from "@/components/ui/primitives"

type Settings = HomePayload["settings"]

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero({ settings }: { settings: Settings }) {
  const root = useRef<HTMLElement>(null)
  const hero = settings.hero
  const secondImage = settings.gallery.find((image) => image.url !== hero.image_url)?.url
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] })
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 140])
  const yPanel = useTransform(scrollYProgress, [0, 1], [0, -50])
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section ref={root} data-hero className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-cream">
      <motion.div style={{ y: yBg }} className="absolute inset-[-14%_0]">
        <Media src={hero.image_url} alt="FutureSolutionAI studio workspace" priority sizes="100vw" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_15_20/0.72)_0%,rgb(11_15_20/0.28)_38%,rgb(11_15_20/0.88)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgb(11_15_20/0.82)_0%,rgb(11_15_20/0.35)_52%,transparent_78%)]" />
      <div className="blob blob-gold left-[-14%] top-[-16%] h-[48vw] w-[48vw] max-h-[640px] max-w-[640px]" />
      <div className="blob blob-teal right-[-16%] bottom-[-20%] h-[42vw] w-[42vw] max-h-[560px] max-w-[560px]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_30%_40%,black_20%,transparent_70%)]" />

      <div className="container-page relative z-[2] flex min-h-[100svh] flex-col justify-end pb-10 pt-[calc(var(--nav-h)+2.4rem)] sm:pb-14 lg:pb-16 xl:justify-center xl:pb-20 xl:pt-28">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-10 xl:items-center">
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.p className="eyebrow text-gold-2" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
              {hero.eyebrow}
            </motion.p>
            <SplitHeadline text={hero.headline} highlight={hero.highlight} light className="display text-display-1 mt-5 max-w-[16ch] text-cream sm:max-w-[18ch] xl:max-w-[20ch]" delay={0.08} />
            <motion.p className="text-lead mt-6 max-w-xl text-cream/78 sm:mt-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: EASE }}>
              {hero.description}
            </motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease: EASE }}>
              <Button to={hero.primary_href} variant="light" size="lg" arrow>
                {hero.primary_label}
              </Button>
              <Button to={hero.secondary_href} variant="ghost" size="lg">
                {hero.secondary_label}
              </Button>
            </motion.div>
            <motion.div style={{ opacity: fade }} className="scroll-cue mt-12 hidden lg:block">
              <span className="mono-label text-cream/55">Scroll</span>
            </motion.div>
          </div>

          <motion.div style={{ y: yPanel }} className="hidden lg:col-span-5 lg:block xl:col-span-6" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.05, delay: 0.45, ease: EASE }}>
            <div className="relative ml-auto max-w-[480px] xl:max-w-[540px]">
              {secondImage ? (
                <div className="aspect-[5/4] overflow-hidden rounded-xl2 border border-white/15 shadow-glow">
                  <Media src={secondImage} alt="Team working session" sizes="(max-width: 1280px) 40vw, 540px" className="h-full w-full object-cover" />
                </div>
              ) : null}
              <div className="glass absolute -bottom-8 left-[-12%] w-[58%] max-w-[250px] rounded-2xl p-4 xl:-left-16">
                <p className="mono-label text-gold-2">Delivery cadence</p>
                <Sparkline />
                <p className="mt-2 text-[11px] leading-snug text-cream/60">Illustrative release rhythm across a 12-week engagement.</p>
              </div>
              <div className="absolute -right-4 -top-8 h-28 w-28 text-cream/55 xl:-right-8 xl:h-36 xl:w-36">
                <OrbitText text="Design · Engineer · Operate · Maintain · " />
                <span className="absolute inset-0 grid place-items-center">
                  <ArrowDownRight size={20} className="text-gold-2" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Sparkline() {
  const points = [12, 18, 14, 22, 20, 28, 26, 34, 31, 38]
  const max = Math.max(...points)
  const width = 180
  const height = 52
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"}${(index / (points.length - 1)) * width},${height - (point / max) * height}`).join(" ")
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-3 h-12 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c9a76b" stopOpacity="0.4" />
          <stop offset="1" stopColor="#c9a76b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={`${path} L${width},${height} L0,${height} Z`} fill="url(#spark)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.8 }} />
      <motion.path d={path} fill="none" stroke="#c9a76b" strokeWidth="1.6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 1.2, ease: EASE }} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Ticker                                                              */
/* ------------------------------------------------------------------ */

export function WordMarquee({ words }: { words: string[] }) {
  return (
    <div className="hairline-y bg-paper py-4 md:py-5">
      <Marquee duration={50}>
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center gap-6 pr-6 md:gap-10 md:pr-10">
            <span className="display-italic whitespace-nowrap text-xl text-ink/70 md:text-2xl">{word}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-2" />
          </span>
        ))}
      </Marquee>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export function Stats({ settings, tone = "light" }: { settings: Settings; tone?: "light" | "dark" }) {
  const notice = copyOf(settings.homepage_copy, "stats_notice")
  const dark = tone === "dark"
  return (
    <section className={`section-y ${dark ? "dark-band" : ""}`}>
      <div className="container-page">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className={`eyebrow ${dark ? "text-gold-2" : ""}`}>By the numbers</p>
          <Notice light={dark} className="md:max-w-md md:text-right">
            {notice}
          </Notice>
        </Reveal>
        <Stagger className={`mt-8 grid border-t grid-cols-2 lg:grid-cols-5 ${dark ? "border-white/15" : "border-ink/15"}`}>
          {settings.stats.map((stat, index) => (
            <StaggerItem key={stat.label} className={`border-b py-6 pr-3 xs:py-7 xs:pr-4 xs:[&:nth-child(odd)]:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:py-9 lg:first:pl-0 lg:last:border-r-0 ${dark ? "border-white/15" : "border-ink/15"}`}>
              <p className={`mono-label ${dark ? "text-cream/55" : "text-muted"}`}>{String(index + 1).padStart(2, "0")}</p>
              <p className={`display mt-3 text-[2.15rem] leading-none xs:mt-4 xs:text-[2.6rem] md:text-[3.2rem] 2xl:text-[3.6rem] ${dark ? "text-cream" : "text-ink"}`}>
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className={`mt-3 text-sm ${dark ? "text-cream/70" : "text-ink-soft"}`}>{stat.label}</p>
              {stat.is_placeholder ? <p className={`mono-label mt-2 ${dark ? "text-gold-2/80" : "text-gold"}`}>Placeholder</p> : null}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Clients                                                             */
/* ------------------------------------------------------------------ */

export function Clients({ settings }: { settings: Settings }) {
  return (
    <section className="pb-6">
      <div className="container-page">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">{copyOf(settings.homepage_copy, "clients_eyebrow")}</p>
            <h2 className="display text-display-4 mt-4">{copyOf(settings.homepage_copy, "clients_title")}</h2>
          </div>
          <Notice className="md:max-w-md">{copyOf(settings.homepage_copy, "clients_notice")}</Notice>
        </Reveal>
      </div>
      <div className="relative mt-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee duration={40}>
          {settings.clients.map((client, index) => (
            <span key={`${client.name}-${index}`} className="mr-4 flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3 md:mr-5" aria-label={`${client.name}, placeholder mark`}>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-paper font-mono text-[10px] font-medium text-ink-soft">{client.name.slice(0, 2).toUpperCase()}</span>
              <span className="display-italic whitespace-nowrap text-xl text-ink/80">{client.name}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function ServicesBand({ data }: { data: HomePayload }) {
  const [active, setActive] = useState<number | null>(null)
  const preview = useRef<HTMLDivElement>(null)
  const onMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const node = preview.current
    if (!node) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const flip = x > rect.width - 320
    node.style.transform = `translate3d(${flip ? x - 300 : x + 28}px, ${y - 100}px, 0)`
  }
  return (
    <section className="section-y">
      <div className="container-page lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading align="stack" eyebrow={copyOf(data.settings.homepage_copy, "services_eyebrow")} title={copyOf(data.settings.homepage_copy, "services_title")} text={copyOf(data.settings.homepage_copy, "services_text")} action={<Button to="/services" arrow>All services</Button>} />
          </div>
        </div>
        <div className="relative mt-10 lg:col-span-8 lg:mt-0" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
          <ol className="divide-y divide-line border-y border-line">
            {data.services.map((item, index) => (
              <ServiceRow key={item.id} item={item} index={index} onHover={setActive} />
            ))}
          </ol>
          <div ref={preview} className={`pointer-events-none absolute left-0 top-0 hidden aspect-[4/3] w-[270px] overflow-hidden rounded-2xl shadow-lift transition-opacity duration-300 lg:block ${active === null ? "opacity-0" : "opacity-100"}`}>
            {data.services.map((item, index) => (
              <Media key={item.id} src={item.image_url} alt="" sizes="270px" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${active === index ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export function IndustriesBand({ data }: { data: HomePayload }) {
  const scroller = useRef<HTMLDivElement>(null)
  const scrollBy = (direction: number) => {
    const node = scroller.current
    if (!node) return
    const card = node.querySelector<HTMLElement>(":scope > a")
    node.scrollBy({ left: direction * ((card?.offsetWidth ?? 320) + 20), behavior: "smooth" })
  }
  return (
    <section className="dark-band grain section-y overflow-hidden text-cream">
      <div className="container-page relative z-[2] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading light align="stack" eyebrow={copyOf(data.settings.homepage_copy, "industries_eyebrow")} title={copyOf(data.settings.homepage_copy, "industries_title")} text={copyOf(data.settings.homepage_copy, "industries_text")} />
        <div className="flex items-center gap-3">
          <IconButton light label="Scroll industries left" onClick={() => scrollBy(-1)}>
            <ArrowLeft size={18} />
          </IconButton>
          <IconButton light label="Scroll industries right" onClick={() => scrollBy(1)}>
            <ArrowRight size={18} />
          </IconButton>
          <Button to="/industries" variant="light" className="ml-2 hidden sm:inline-flex">
            All industries
          </Button>
        </div>
      </div>
      <div ref={scroller} className="no-scrollbar bleed-pad relative z-[2] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:gap-5" style={{ scrollPaddingInline: "max(var(--gutter), calc((100% - var(--container-max)) / 2))" }}>
        {data.industries.map((item, index) => (
          <IndustryCard key={item.id} item={item} index={index} className="aspect-[3/4] w-[78vw] max-w-[340px] shrink-0 snap-start xs:w-[280px] sm:w-[300px] md:w-[340px] xl:w-[360px] 2xl:w-[380px]" />
        ))}
        <Link to="/industries" data-cursor="card" className="group flex aspect-[3/4] w-[68vw] max-w-[260px] shrink-0 snap-start flex-col justify-between rounded-xl2 border border-white/15 p-6 text-cream transition-colors hover:bg-white/5 xs:w-[240px]">
          <span className="font-mono text-xs text-cream/60">{String(data.industries.length + 1).padStart(2, "0")}</span>
          <span>
            <span className="display block text-2xl">Every sector has its own constraints.</span>
            <span className="mt-4 inline-flex items-center gap-2 text-sm text-gold-2">
              See all industries <ArrowUpRight size={15} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
      </div>
      <div className="container-page relative z-[2] mt-4 sm:hidden">
        <Button to="/industries" variant="light">
          All industries
        </Button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export function ProductsBand({ data }: { data: HomePayload }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={copyOf(data.settings.homepage_copy, "products_eyebrow")} title={copyOf(data.settings.homepage_copy, "products_title")} text={copyOf(data.settings.homepage_copy, "products_text")} action={<Button to="/products" variant="line" arrow>All products</Button>} />
        <Notice className="mt-6">{copyOf(data.settings.homepage_copy, "products_notice")}</Notice>
        <div className="mt-12 space-y-6 md:space-y-8">
          {data.products.map((item, index) => (
            <Reveal key={item.id}>
              <ProductRow item={item} reverse={index % 2 === 1} tone={index === 0 ? "dark" : "light"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Technologies                                                        */
/* ------------------------------------------------------------------ */

const bentoSpan = ["md:col-span-2 xl:col-span-2", "", "", "", "", "md:col-span-2 xl:col-span-2"]

export function Technologies({ settings }: { settings: Settings }) {
  const all = settings.technologies.flatMap((group) => group.items)
  return (
    <section className="section-y bg-paper">
      <div className="container-page">
        <SectionHeading eyebrow={copyOf(settings.homepage_copy, "tech_eyebrow")} title={copyOf(settings.homepage_copy, "tech_title")} text={copyOf(settings.homepage_copy, "tech_text")} />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {settings.technologies.map((group, index) => (
            <StaggerItem key={group.category} className={`group relative overflow-hidden rounded-xl2 border border-line bg-cream p-6 transition-colors duration-500 hover:border-teal/50 md:p-7 ${bentoSpan[index] ?? ""}`}>
              <span className="pointer-events-none absolute -bottom-6 -right-3 display text-[7rem] leading-none text-ink/[0.04] transition-colors duration-500 group-hover:text-teal/10">{String(index + 1).padStart(2, "0")}</span>
              <div className="relative flex items-center justify-between">
                <h3 className="mono-label text-teal">{group.category}</h3>
                <span className="font-mono text-xs text-muted">{group.items.length}</span>
              </div>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-soft">
                    {item}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      <div className="mt-12 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <Marquee duration={60} reverse>
          {all.map((item, index) => (
            <span key={`${item}-${index}`} className="mr-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {item}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export function ProjectsBand({ data }: { data: HomePayload }) {
  const [first, ...rest] = data.projects
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={copyOf(data.settings.homepage_copy, "projects_eyebrow")} title={copyOf(data.settings.homepage_copy, "projects_title")} text={copyOf(data.settings.homepage_copy, "projects_text")} action={<Button to="/work" variant="line" arrow>View portfolio</Button>} />
        <Notice className="mt-6">{copyOf(data.settings.homepage_copy, "projects_notice")}</Notice>
        {first ? (
          <ImageReveal className="mt-10">
            <ProjectCard item={first} featured />
          </ImageReveal>
        ) : null}
        {rest.length ? (
          <Stagger className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-8">
            {rest.map((item) => (
              <StaggerItem key={item.id}>
                <ProjectCard item={item} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : null}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Leadership                                                          */
/* ------------------------------------------------------------------ */

export function LeadershipBand({ data }: { data: HomePayload }) {
  return (
    <section className="dark-band grain section-y text-cream">
      <div className="container-page relative z-[2]">
        <SectionHeading light eyebrow={copyOf(data.settings.homepage_copy, "team_eyebrow")} title={copyOf(data.settings.homepage_copy, "team_title")} text={copyOf(data.settings.homepage_copy, "team_text")} action={<Button to="/leadership" variant="light" arrow>Meet the leadership</Button>} />
        <Notice light className="mt-6">
          {copyOf(data.settings.homepage_copy, "team_notice")}
        </Notice>
        <LeadershipGrid team={data.team} />
      </div>
    </section>
  )
}

export function LeadershipGrid({ team, showJoin = true }: { team: HomePayload["team"]; showJoin?: boolean }) {
  const [lead, ...others] = team
  if (!lead) return null
  return (
    <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-6 xl:col-span-5">
        <PersonCard person={lead} size="lg" className="h-full" />
      </Reveal>
      <Stagger className="grid gap-4 xs:grid-cols-2 sm:gap-5 lg:col-span-6 xl:col-span-7 xl:grid-cols-3">
        {others.map((person) => (
          <StaggerItem key={person.id}>
            <PersonCard person={person} />
          </StaggerItem>
        ))}
        {showJoin ? (
          <StaggerItem>
            <Link to="/careers" data-cursor="card" className="group flex aspect-[3/4] flex-col justify-between rounded-xl2 border border-white/15 bg-white/[0.03] p-5 transition-colors hover:bg-white/8 sm:aspect-[4/5]">
              <span className="mono-label text-gold-2">Open roles</span>
              <span>
                <span className="display block text-[1.7rem] leading-none text-cream sm:text-2xl">The next name on this wall could be yours.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-cream/80">
                  Explore careers <ArrowUpRight size={15} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          </StaggerItem>
        ) : null}
      </Stagger>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Culture                                                             */
/* ------------------------------------------------------------------ */

const galleryLayout = ["col-span-6 sm:col-span-3 sm:row-span-2 aspect-[4/5] sm:aspect-auto", "col-span-3 aspect-[4/3]", "col-span-3 aspect-[4/3]", "col-span-2 aspect-square", "col-span-2 aspect-square", "col-span-2 aspect-square"]

export function CultureBand({ settings }: { settings: Settings }) {
  return (
    <section className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading align="stack" eyebrow={copyOf(settings.homepage_copy, "culture_eyebrow")} title={copyOf(settings.homepage_copy, "culture_title")} text={copyOf(settings.homepage_copy, "culture_text")} />
            <Notice className="mt-5">{copyOf(settings.homepage_copy, "culture_notice")}</Notice>
            <ol className="mt-10 border-l border-line">
              {settings.culture_points.map((point, index) => (
                <Reveal key={point.title} delay={index * 0.08} className="relative pb-8 pl-8 last:pb-0">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cream bg-gold-2" />
                  <p className="font-mono text-xs text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{point.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{point.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
        <Stagger className="grid grid-cols-6 gap-3 lg:col-span-7 md:gap-4" amount={0.1}>
          {settings.gallery.slice(0, 6).map((image, index) => (
            <StaggerItem key={image.url} className={`group relative overflow-hidden rounded-[1.1rem] bg-ink-2 md:rounded-[1.4rem] ${galleryLayout[index] ?? "col-span-2 aspect-square"}`}>
              <Media src={image.url} alt={image.caption} sizes="(max-width: 768px) 50vw, 30vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/80 to-transparent p-3 text-[11px] text-cream/90 transition-transform duration-500 ease-expo group-hover:translate-y-0">
                {image.caption}
              </figcaption>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export function Testimonials({ data }: { data: HomePayload }) {
  const items = data.testimonials
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % items.length), 7000)
    return () => window.clearInterval(timer)
  }, [paused, items.length])
  const current = items[index]
  if (!current) return null
  return (
    <section className="section-y bg-paper" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">{copyOf(data.settings.homepage_copy, "testimonials_eyebrow")}</p>
          <h2 className="display text-display-3 mt-4">{copyOf(data.settings.homepage_copy, "testimonials_title")}</h2>
          <Notice className="mt-5">{copyOf(data.settings.homepage_copy, "testimonials_notice")}</Notice>
          <div className="mt-8 flex items-center gap-3">
            <IconButton label="Previous testimonial" onClick={() => setIndex((value) => (value - 1 + items.length) % items.length)}>
              <ArrowLeft size={18} />
            </IconButton>
            <IconButton label="Next testimonial" onClick={() => setIndex((value) => (value + 1) % items.length)}>
              <ArrowRight size={18} />
            </IconButton>
            <span className="ml-2 font-mono text-xs text-muted">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </Reveal>
        <div className="relative lg:col-span-8">
          <Quote className="absolute -left-2 -top-6 h-16 w-16 text-gold-2/30 md:-left-6 md:-top-10 md:h-24 md:w-24" strokeWidth={1} aria-hidden="true" />
          <motion.figure key={current.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="relative" aria-live="polite">
            {current.is_sample ? <SampleBadge>Sample testimonial</SampleBadge> : null}
            <blockquote className="display mt-5 text-[1.6rem] leading-[1.18] text-ink md:text-[2.3rem] 2xl:text-[2.6rem]">“{current.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Media src={current.portrait_url} alt="" sizes="64px" className="h-14 w-14 rounded-full object-cover ring-2 ring-white" />
              <div>
                <p className="font-semibold">{current.client_name}</p>
                <p className="text-sm text-muted">
                  {current.designation}
                  {current.company ? ` · ${current.company}` : ""}
                </p>
              </div>
            </figcaption>
          </motion.figure>
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            {items.map((item, itemIndex) => (
              <button key={item.id} type="button" onClick={() => setIndex(itemIndex)} aria-label={`Show testimonial from ${item.client_name}`} aria-pressed={itemIndex === index} className={`relative overflow-hidden rounded-full ring-2 transition-all duration-300 ${itemIndex === index ? "ring-teal scale-105" : "ring-transparent opacity-60 hover:opacity-100"}`}>
                <Media src={item.portrait_url} alt="" sizes="48px" className="h-11 w-11 object-cover" />
              </button>
            ))}
            <span className="relative ml-auto h-px w-full max-w-[140px] overflow-hidden bg-line">
              <motion.span key={`${index}-${paused}`} className="absolute inset-y-0 left-0 bg-teal" initial={{ width: "0%" }} animate={{ width: paused ? "0%" : "100%" }} transition={{ duration: paused ? 0 : 7, ease: "linear" }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */

export function ResourcesBand({ data }: { data: HomePayload }) {
  const [featured, ...rest] = data.resources
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={copyOf(data.settings.homepage_copy, "resources_eyebrow")} title={copyOf(data.settings.homepage_copy, "resources_title")} text={copyOf(data.settings.homepage_copy, "resources_text")} action={<Button to="/resources" variant="line" arrow>All resources</Button>} />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {featured ? (
            <ImageReveal className="lg:col-span-7">
              <ResourceFeature item={featured} />
            </ImageReveal>
          ) : null}
          <Reveal className="flex flex-col lg:col-span-5" delay={0.1}>
            <p className="mono-label text-muted">Latest from the library</p>
            <div className="mt-3 flex-1">
              {rest.slice(0, 4).map((item) => (
                <ResourceRow key={item.id} item={item} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export function CareersBanner({ settings }: { settings: Settings }) {
  const root = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const image = settings.gallery[2]?.url || settings.gallery[0]?.url || settings.hero.image_url
  return (
    <section ref={root} className="relative overflow-hidden bg-ink text-cream">
      <motion.div style={{ y }} className="absolute inset-[-14%_0]">
        <Media src={image} alt="" sizes="100vw" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/30" />
      <div className="container-page relative py-24 md:py-32 2xl:py-40">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold-2">{copyOf(settings.homepage_copy, "careers_eyebrow")}</p>
          <h2 className="display text-display-2 mt-4 text-cream">{copyOf(settings.homepage_copy, "careers_title")}</h2>
          <p className="text-lead mt-5 max-w-xl text-cream/75">{copyOf(settings.homepage_copy, "careers_text")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/careers" variant="light" size="lg" arrow>
              Explore careers
            </Button>
            <Button to="/about" variant="ghost" size="lg">
              Our culture
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

const nextSteps = [
  { title: "We read the brief", text: "A senior engineer reads every inquiry and replies within two working days." },
  { title: "A scoping conversation", text: "Forty-five minutes on the problem, the constraints, and what success looks like." },
  { title: "A written proposal", text: "Team shape, timeline, and budget range, with the assumptions spelled out." },
]

export function ContactBand({ data }: { data: HomePayload }) {
  const settings = data.settings
  return (
    <section id="contact" className="section-y bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">{copyOf(settings.homepage_copy, "contact_eyebrow")}</p>
          <h2 className="display text-display-2 mt-4">{copyOf(settings.homepage_copy, "contact_title")}</h2>
          <p className="text-lead mt-5 max-w-md text-muted">{copyOf(settings.homepage_copy, "contact_text")}</p>
          <ol className="mt-10 space-y-6">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 border-t border-line pt-6 text-sm text-muted">
            <p>{settings.address}</p>
            <p className="mt-1">
              <a href={`mailto:${settings.email}`} className="link-ul text-ink">
                {settings.email}
              </a>
              <span className="px-2">·</span>
              <a href={whatsappUrl(settings.phone)} className="link-ul text-ink" target="_blank" rel="noopener noreferrer">
                Phone/WhatsApp {settings.phone}
              </a>
            </p>
            {settings.contact_is_placeholder ? <p className="mono-label mt-3 text-gold">Contact details are placeholders</p> : null}
          </div>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <ContactForm services={data.services} />
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 404                                                                 */
/* ------------------------------------------------------------------ */

export function NotFoundPage() {
  return (
    <section className="dark-band grain relative overflow-hidden text-cream">
      <div className="blob blob-teal right-[-10%] top-[-10%] h-[40vw] w-[40vw] max-h-[600px] max-w-[600px]" />
      <div className="container-page relative z-[2] flex min-h-[100svh] flex-col justify-center py-32">
        <p className="font-mono text-sm text-gold-2">Error 404</p>
        <h1 className="display text-display-1 mt-4 max-w-[12ch] text-cream">This page is not on the map.</h1>
        <p className="text-lead mt-6 max-w-lg text-cream/70">The address may have changed, or the page was never published.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/" variant="light" size="lg" arrow>
            Back home
          </Button>
          <Button to="/contact" variant="ghost" size="lg">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  )
}
