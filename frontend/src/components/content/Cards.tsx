import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import type { Industry, Product, Project, Resource, Service, TeamMember } from "@/services/types"
import { categoryLabel } from "@/services/format"
import { Icon } from "@/components/ui/Icon"
import { Media, SampleBadge } from "@/components/ui/primitives"

export function ServiceCard({ item }: { item: Service }) {
  return (
    <Link to={`/services/${item.slug}`} data-cursor="card" className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgb(18_23_31/0.08)]">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-teal">
        <Icon name={item.icon} size={22} />
      </span>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-teal">
        Learn more <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  )
}

export function IndustryCard({ item }: { item: Industry }) {
  return (
    <Link to={`/industries/${item.slug}`} data-cursor="card" className="group relative block min-h-72 overflow-hidden rounded-[1.6rem]">
      <Media src={item.image_url} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
      <div className="relative flex h-full min-h-72 flex-col justify-end p-6 text-cream">
        <Icon name={item.icon} size={20} />
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-cream/80">{item.summary}</p>
      </div>
    </Link>
  )
}

export function ProjectCard({ item }: { item: Project }) {
  return (
    <article data-cursor="card" className="group overflow-hidden rounded-[1.6rem] bg-white shadow-[0_16px_40px_rgb(18_23_31/0.05)]">
      <Link to={`/work/${item.slug}`} className="block">
        <div className="aspect-[16/10] overflow-hidden">
          <Media src={item.thumbnail_url} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
            <span>{item.industry}</span>
            {item.is_sample ? <SampleBadge>Sample case</SampleBadge> : null}
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="rounded-full bg-paper px-3 py-1 text-xs">
                {tech}
              </span>
            ))}
          </div>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-teal">
            View case study <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>
    </article>
  )
}

export function ResourceCard({ item }: { item: Resource }) {
  return (
    <Link to={`/resources/${item.slug}`} data-cursor="card" className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white">
      <div className="aspect-[16/9] overflow-hidden">
        <Media src={item.cover_url} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">{categoryLabel(item.category)}</span>
          {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.excerpt}</p>
        <span className="mt-4 text-xs text-muted">{item.read_time}</span>
      </div>
    </Link>
  )
}

export function ProductMark({ name, color }: { name: string; color?: string }) {
  const letters = name.slice(0, 2).toUpperCase()
  return (
    <span className="grid h-14 w-14 place-items-center rounded-2xl text-sm font-semibold text-cream" style={{ background: color || "#1b655c" }}>
      {letters}
    </span>
  )
}

export function PersonCard({ person }: { person: TeamMember }) {
  return (
    <article data-cursor="card" className="rounded-[1.5rem] bg-white/5 p-4 text-cream ring-1 ring-white/10">
      <div className="aspect-[4/5] overflow-hidden rounded-[1.2rem]">
        <Media src={person.portrait_url} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="px-1 py-4">
        {person.is_placeholder ? <SampleBadge>Placeholder profile</SampleBadge> : null}
        <h3 className="mt-3 text-lg font-semibold">{person.full_name}</h3>
        <p className="text-sm text-gold-2">{person.designation}</p>
        <p className="mt-3 text-sm leading-relaxed text-cream/70">{person.bio}</p>
        {person.linkedin_url ? (
          <a href={person.linkedin_url} className="mt-4 inline-block text-sm text-cream underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
            LinkedIn profile
          </a>
        ) : (
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-cream/45">LinkedIn profile not provided</p>
        )}
      </div>
    </article>
  )
}

export function ProductRow({ item }: { item: Product }) {
  return (
    <article className="grid items-center gap-8 border-t border-line py-12 lg:grid-cols-2">
      <div>
        <div className="flex items-center gap-4">
          <ProductMark name={item.name} color={item.mark_color} />
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{item.category}</p>
            <h3 className="text-3xl font-semibold tracking-tight">{item.name}</h3>
          </div>
        </div>
        {item.is_sample ? (
          <div className="mt-4">
            <SampleBadge>Sample product</SampleBadge>
          </div>
        ) : null}
        <p className="mt-4 text-lg text-ink-soft">{item.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{item.summary}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {item.features.slice(0, 3).map((feature) => (
            <li key={feature.title}>
              <span className="font-medium">{feature.title}. </span>
              <span className="text-muted">{feature.description}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={`/products/${item.slug}`} data-cursor="button" className="rounded-full bg-ink px-5 py-3 text-sm text-cream">
            Product details
          </Link>
          <Link to={`/contact?service=${encodeURIComponent(`Demo request: ${item.name}`)}`} data-cursor="button" className="rounded-full border border-ink/15 px-5 py-3 text-sm">
            Request demo
          </Link>
        </div>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] border border-line bg-paper p-3 shadow-[0_24px_50px_rgb(18_23_31/0.08)]">
        <div className="mb-3 flex gap-1.5 px-2">
          <span className="h-2.5 w-2.5 rounded-full bg-sand" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand" />
        </div>
        <Media src={item.screenshot_url} alt={`${item.name} interface`} className="aspect-[16/10] w-full rounded-xl object-cover" />
      </div>
    </article>
  )
}
