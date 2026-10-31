import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import type { HomePayload } from "@/services/types"
import { copyOf } from "@/services/format"
import { ContactForm } from "@/components/forms/ContactForm"
import { IndustryCard, PersonCard, ProductRow, ProjectCard, ResourceCard, ServiceCard } from "@/components/content/Cards"
import { Button, CountUp, Headline, Media, SampleBadge, SectionHeading, Seo } from "@/components/ui/primitives"

export function Hero({ settings }: { settings: HomePayload["settings"] }) {
  const root = useRef<HTMLDivElement>(null)
  const hero = settings.hero
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const context = gsap.context(() => {
      gsap.to(".orbit", { rotation: 360, duration: 28, repeat: -1, ease: "none", transformOrigin: "50% 50%" })
      gsap.to(".float-a", { y: -14, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" })
      gsap.to(".float-b", { y: 12, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" })
    }, root)
    return () => context.revert()
  }, [])
  return (
    <section data-hero className="relative min-h-[100svh] overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0 bg-[radial-gradient(800px_400px_at_15%_10%,rgb(198_163_106/0.18),transparent_55%),radial-gradient(700px_420px_at_90%_20%,rgb(27_101_92/0.35),transparent_50%)]" />
      <div className="container-page relative grid items-center gap-12 pb-20 pt-32 lg:grid-cols-12 lg:pt-36">
        <div className="lg:col-span-6">
          <p className="eyebrow text-gold-2">{hero.eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(3rem,6vw,5.8rem)]">
            <Headline text={hero.headline} highlight={hero.highlight} />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">{hero.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={hero.primary_href} variant="light">
              {hero.primary_label}
            </Button>
            <Button to={hero.secondary_href} variant="line" className="text-cream">
              {hero.secondary_label}
            </Button>
          </div>
        </div>
        <div className="stage lg:col-span-6" ref={root}>
          <div className="orbit orbit-ring left-6 top-10 h-72 w-72" />
          <div className="orbit-ring right-4 bottom-8 h-40 w-40 border-teal/50" />
          <div className="float-a relative overflow-hidden rounded-[1.8rem] border border-white/10 shadow-[0_30px_80px_rgb(0_0_0/0.35)]">
            <Media src={hero.image_url} alt="Studio workspace" className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" priority />
          </div>
          <div className="float-b absolute bottom-8 left-0 max-w-[220px] rounded-2xl bg-cream p-4 text-ink shadow-xl">
            <p className="text-xs uppercase tracking-[0.14em] text-gold">In the work</p>
            <p className="mt-1 text-sm font-medium">Architecture, delivery, and the year after launch.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function WordMarquee({ words }: { words: string[] }) {
  const line = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-line bg-paper py-4">
      <div className="marquee-track gap-8">
        {line.map((word, index) => (
          <span key={`${word}-${index}`} className="font-display text-2xl italic text-ink/70">
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Stats({ settings }: { settings: HomePayload["settings"] }) {
  const notice = copyOf(settings.homepage_copy, "stats_notice")
  return (
    <section className="container-page py-16 md:py-20">
      {notice ? <p className="max-w-3xl text-sm text-gold">{notice}</p> : null}
      <dl className="mt-8 grid gap-px overflow-hidden rounded-[1.6rem] bg-line sm:grid-cols-2 lg:grid-cols-5">
        {settings.stats.map((stat) => (
          <div key={stat.label} className="bg-cream px-5 py-7">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="display mt-2 text-4xl">
              <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </dd>
            {stat.is_placeholder ? <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-gold">Placeholder</p> : null}
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Clients({ settings }: { settings: HomePayload["settings"] }) {
  const names = settings.clients.map((client) => client.name)
  const loop = [...names, ...names]
  return (
    <section className="pb-8">
      <div className="container-page">
        <p className="eyebrow">{copyOf(settings.homepage_copy, "clients_eyebrow")}</p>
        <h2 className="display mt-3 text-4xl">{copyOf(settings.homepage_copy, "clients_title")}</h2>
        <p className="mt-3 max-w-2xl text-sm text-gold">{copyOf(settings.homepage_copy, "clients_notice")}</p>
      </div>
      <div className="mt-8 overflow-hidden">
        <div className="marquee-track items-center gap-14 px-6">
          {loop.map((name, index) => (
            <span key={`${name}-${index}`} className="font-display text-3xl italic text-ink/55" aria-label={`${name}, placeholder mark`}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServicesBand({ data }: { data: HomePayload }) {
  return (
    <section className="container-page py-20">
      <SectionHeading
        eyebrow={copyOf(data.settings.homepage_copy, "services_eyebrow")}
        title={copyOf(data.settings.homepage_copy, "services_title")}
        text={copyOf(data.settings.homepage_copy, "services_text")}
        action={<Button to="/services" variant="line">All services</Button>}
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.services.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export function IndustriesBand({ data }: { data: HomePayload }) {
  return (
    <section className="dark-band py-20 text-cream">
      <div className="container-page">
        <SectionHeading
          light
          eyebrow={copyOf(data.settings.homepage_copy, "industries_eyebrow")}
          title={copyOf(data.settings.homepage_copy, "industries_title")}
          text={copyOf(data.settings.homepage_copy, "industries_text")}
          action={<Button to="/industries" variant="light">All industries</Button>}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.industries.slice(0, 6).map((item) => (
            <IndustryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProductsBand({ data }: { data: HomePayload }) {
  return (
    <section className="container-page py-20">
      <SectionHeading
        eyebrow={copyOf(data.settings.homepage_copy, "products_eyebrow")}
        title={copyOf(data.settings.homepage_copy, "products_title")}
        text={copyOf(data.settings.homepage_copy, "products_text")}
      />
      <p className="mt-4 text-sm text-gold">{copyOf(data.settings.homepage_copy, "products_notice")}</p>
      <div>
        {data.products.map((item) => (
          <ProductRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export function Technologies({ settings }: { settings: HomePayload["settings"] }) {
  return (
    <section className="bg-paper py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={copyOf(settings.homepage_copy, "tech_eyebrow")}
          title={copyOf(settings.homepage_copy, "tech_title")}
          text={copyOf(settings.homepage_copy, "tech_text")}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {settings.technologies.map((group) => (
            <div key={group.category} className="rounded-[1.4rem] bg-cream p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-line bg-white px-4 py-2 text-sm transition hover:-translate-y-0.5">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProjectsBand({ data }: { data: HomePayload }) {
  return (
    <section className="container-page py-20">
      <SectionHeading
        eyebrow={copyOf(data.settings.homepage_copy, "projects_eyebrow")}
        title={copyOf(data.settings.homepage_copy, "projects_title")}
        text={copyOf(data.settings.homepage_copy, "projects_text")}
        action={<Button to="/work" variant="line">View portfolio</Button>}
      />
      <p className="mt-4 text-sm text-gold">{copyOf(data.settings.homepage_copy, "projects_notice")}</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {data.projects.map((item) => (
          <ProjectCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export function LeadershipBand({ data }: { data: HomePayload }) {
  return (
    <section className="dark-band py-20 text-cream">
      <div className="container-page">
        <SectionHeading
          light
          eyebrow={copyOf(data.settings.homepage_copy, "team_eyebrow")}
          title={copyOf(data.settings.homepage_copy, "team_title")}
          text={copyOf(data.settings.homepage_copy, "team_text")}
          action={<Button to="/leadership" variant="light">Leadership</Button>}
        />
        <p className="mt-4 max-w-3xl text-sm text-gold-2">{copyOf(data.settings.homepage_copy, "team_notice")}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.team.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function CultureBand({ settings }: { settings: HomePayload["settings"] }) {
  return (
    <section className="container-page py-20">
      <SectionHeading
        eyebrow={copyOf(settings.homepage_copy, "culture_eyebrow")}
        title={copyOf(settings.homepage_copy, "culture_title")}
        text={copyOf(settings.homepage_copy, "culture_text")}
      />
      <p className="mt-4 text-sm text-gold">{copyOf(settings.homepage_copy, "culture_notice")}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {settings.culture_points.map((point) => (
          <article key={point.title} className="rounded-[1.4rem] border border-line bg-white p-6">
            <h3 className="text-xl font-semibold">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{point.description}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        {settings.gallery.map((image) => (
          <figure key={image.url} className="overflow-hidden rounded-[1.2rem]">
            <Media src={image.url} alt={image.caption} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="px-1 pt-2 text-xs text-muted">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Testimonials({ data }: { data: HomePayload }) {
  const items = data.testimonials
  const [index, setIndex] = useState(0)
  const current = items[index]
  if (!current) return null
  return (
    <section className="bg-paper py-20">
      <div className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{copyOf(data.settings.homepage_copy, "testimonials_eyebrow")}</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">{copyOf(data.settings.homepage_copy, "testimonials_title")}</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" className="rounded-full border border-line px-4 py-2 text-sm" onClick={() => setIndex((value) => (value - 1 + items.length) % items.length)} aria-label="Previous testimonial">
              Prev
            </button>
            <button type="button" className="rounded-full border border-line px-4 py-2 text-sm" onClick={() => setIndex((value) => (value + 1) % items.length)} aria-label="Next testimonial">
              Next
            </button>
          </div>
        </div>
        <p className="mt-4 text-sm text-gold">{copyOf(data.settings.homepage_copy, "testimonials_notice")}</p>
        <figure className="mt-8 max-w-4xl">
          {current.is_sample ? <SampleBadge>Sample testimonial</SampleBadge> : null}
          <blockquote className="display mt-4 text-3xl leading-tight md:text-5xl">“{current.quote}”</blockquote>
          <figcaption className="mt-6 flex items-center gap-4">
            <Media src={current.portrait_url} alt="" className="h-14 w-14 rounded-full object-cover" />
            <div>
              <p className="font-semibold">{current.client_name}</p>
              <p className="text-sm text-muted">
                {current.designation}
                {current.company ? `, ${current.company}` : ""}
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export function ResourcesBand({ data }: { data: HomePayload }) {
  return (
    <section className="container-page py-20">
      <SectionHeading
        eyebrow={copyOf(data.settings.homepage_copy, "resources_eyebrow")}
        title={copyOf(data.settings.homepage_copy, "resources_title")}
        text={copyOf(data.settings.homepage_copy, "resources_text")}
        action={<Button to="/resources" variant="line">All resources</Button>}
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.resources.slice(0, 3).map((item) => (
          <ResourceCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export function CareersBanner({ settings }: { settings: HomePayload["settings"] }) {
  return (
    <section className="container-page pb-8">
      <div className="relative overflow-hidden rounded-[1.8rem]">
        <Media src={settings.gallery[1]?.url || settings.hero.image_url} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative max-w-xl px-8 py-16 text-cream md:px-12">
          <p className="eyebrow text-gold-2">{copyOf(settings.homepage_copy, "careers_eyebrow")}</p>
          <h2 className="display mt-3 text-5xl">{copyOf(settings.homepage_copy, "careers_title")}</h2>
          <p className="mt-4 text-cream/80">{copyOf(settings.homepage_copy, "careers_text")}</p>
          <div className="mt-6">
            <Button to="/careers" variant="light">
              Explore careers
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactBand({ data }: { data: HomePayload }) {
  return (
    <section className="container-page grid items-start gap-10 py-20 lg:grid-cols-2">
      <div>
        <p className="eyebrow">{copyOf(data.settings.homepage_copy, "contact_eyebrow")}</p>
        <h2 className="display mt-3 text-5xl">{copyOf(data.settings.homepage_copy, "contact_title")}</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{copyOf(data.settings.homepage_copy, "contact_text")}</p>
      </div>
      <ContactForm services={data.services} />
    </section>
  )
}

export function NotFoundPage() {
  return (
    <section className="container-page py-36">
      <Seo title="Page not found" description="The address may have changed, or the page was never published." path="/404" />
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-6xl">This page is not on the map.</h1>
      <p className="mt-4 max-w-lg text-muted">The address may have changed, or the page was never published.</p>
      <div className="mt-8 flex gap-3">
        <Button to="/">Back home</Button>
        <Button to="/contact" variant="line">
          Contact us
        </Button>
      </div>
    </section>
  )
}
