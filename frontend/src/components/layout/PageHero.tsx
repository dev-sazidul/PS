import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { EASE, Media, OrbitText, SplitHeadline } from "@/components/ui/primitives"

export type Crumb = { label: string; to?: string }

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  crumbs,
  meta,
  children,
  compact = false,
}: {
  eyebrow?: string
  title: string
  text?: string
  image?: string
  crumbs?: Crumb[]
  meta?: ReactNode
  children?: ReactNode
  compact?: boolean
}) {
  return (
    <section className="dark-band grain relative isolate overflow-hidden text-cream">
      {image ? (
        <>
          <motion.div className="absolute inset-0" initial={{ scale: 1.08, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease: EASE }}>
            <Media src={image} alt="" priority sizes="100vw" className="h-full w-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
        </>
      ) : (
        <>
          <div className="blob blob-gold left-[-12%] top-[-30%] h-[48vw] w-[48vw] max-h-[620px] max-w-[620px]" />
          <div className="blob blob-teal right-[-10%] bottom-[-40%] h-[42vw] w-[42vw] max-h-[560px] max-w-[560px]" />
          <div className="pointer-events-none absolute right-[4%] top-[18%] hidden h-48 w-48 text-cream/30 lg:block 2xl:h-60 2xl:w-60">
            <OrbitText text="FutureSolutionAI · Design · Engineering · Operations · " />
          </div>
        </>
      )}
      {eyebrow ? (
        <p aria-hidden="true" className="pointer-events-none absolute right-[max(1rem,var(--gutter))] top-24 hidden select-none font-display text-[clamp(5rem,12vw,13rem)] leading-none text-white/[0.06] lg:block">
          {eyebrow}
        </p>
      ) : null}
      <div className={`container-page relative z-[2] ${compact ? "pb-12 pt-[calc(var(--nav-h)+3.5rem)] md:pb-14 md:pt-36" : "pb-14 pt-[calc(var(--nav-h)+4rem)] md:pb-20 md:pt-44 2xl:pb-24 2xl:pt-48"}`}>
        {crumbs?.length ? <Breadcrumb items={crumbs} light className="mb-6 md:mb-8" /> : null}
        {eyebrow ? (
          <motion.p className="eyebrow text-gold-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            {eyebrow}
          </motion.p>
        ) : null}
        <SplitHeadline text={title} light className={`display mt-4 max-w-[18ch] text-cream sm:max-w-5xl ${compact ? "text-display-3" : "text-display-2"}`} delay={0.05} />
        {text ? (
          <motion.p className="text-lead mt-6 max-w-2xl text-cream/75" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: EASE }}>
            {text}
          </motion.p>
        ) : null}
        {meta ? (
          <motion.div className="mt-7 flex flex-wrap items-center gap-2.5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease: EASE }}>
            {meta}
          </motion.div>
        ) : null}
        {children ? (
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: EASE }}>
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  )
}

export function Breadcrumb({ items, light = false, className = "" }: { items: Crumb[]; light?: boolean; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1 text-xs ${light ? "text-cream/60" : "text-muted"} ${className}`}>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
          {index > 0 ? <ChevronRight size={12} className="opacity-60" /> : null}
          {item.to ? (
            <Link to={item.to} className={`link-ul ${light ? "hover:text-cream" : "hover:text-ink"}`}>
              {item.label}
            </Link>
          ) : (
            <span className={`max-w-[60vw] truncate ${light ? "text-cream" : "text-ink"}`} aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
