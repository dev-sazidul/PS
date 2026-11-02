"use client"

import { Link, useOutletContext, useParams } from "@/lib/router"
import { ArrowUpRight, Check } from "lucide-react"
import { ContactForm } from "@/components/forms/ContactForm"
import { DeviceFrame, IndustryCard, ProductMark, ProductRow, ServiceCard } from "@/components/content/Cards"
import { Breadcrumb, PageHero } from "@/components/layout/PageHero"
import { Button, ImageReveal, Media, Notice, PageError, PageLoader, Pill, Reveal, SampleBadge, SectionHeading, Seo, Stagger, StaggerItem } from "@/components/ui/primitives"
import { Icon } from "@/components/ui/Icon"
import { useQuery } from "@/hooks/useQuery"
import { copyOf } from "@/services/format"
import type { HomePayload, Industry, Navigation, Page, Product, Service } from "@/services/types"
import { CareersBanner, Clients, ContactBand, CultureBand, Hero, IndustriesBand, LeadershipBand, LeadershipGrid, NotFoundPage, ProductsBand, ProjectsBand, ResourcesBand, ServicesBand, Stats, Technologies, Testimonials, WordMarquee } from "@/sections/home"

const pad = (index: number) => String(index + 1).padStart(2, "0")

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export function HomePage() {
  const query = useQuery<HomePayload>("/homepage")
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const data = query.data
  return (
    <>
      <Seo title={data.settings.seo.title} description={data.settings.seo.description} path="/" image={data.settings.hero.image_url} />
      <Hero settings={data.settings} />
      <WordMarquee words={data.services.map((item) => item.title)} />
      <Stats settings={data.settings} />
      <Clients settings={data.settings} />
      <ServicesBand data={data} />
      <IndustriesBand data={data} />
      <ProductsBand data={data} />
      <Technologies settings={data.settings} />
      <ProjectsBand data={data} />
      <LeadershipBand data={data} />
      <CultureBand settings={data.settings} />
      <Testimonials data={data} />
      <ResourcesBand data={data} />
      <CareersBanner settings={data.settings} />
      <ContactBand data={data} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export function AboutPage() {
  const query = useQuery<HomePayload>("/homepage")
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const { settings, team } = query.data
  const portrait = settings.gallery[0]?.url || settings.hero.image_url
  const second = settings.gallery[3]?.url || settings.gallery[1]?.url
  return (
    <>
      <Seo title={`About ${settings.company_name}`} description={settings.description} path="/about" />
      <PageHero eyebrow="About us" title={settings.tagline} text={settings.description} crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}>
        <Button to="/contact" variant="light" size="lg" arrow>
          Work with us
        </Button>
        <Button to="/leadership" variant="ghost" size="lg">
          Leadership
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ImageReveal>
              <Media src={portrait} alt="Studio workspace" sizes="(max-width: 1024px) 100vw, 40vw" className="aspect-[4/5] w-full rounded-xl2 object-cover" />
            </ImageReveal>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal>
              <p className="eyebrow">Mission</p>
              <p className="display text-display-4 mt-4 leading-tight">{settings.about.mission}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 rounded-xl2 dark-band grain p-7 text-cream md:p-9">
              <p className="eyebrow relative z-[2] text-gold-2">Vision</p>
              <p className="relative z-[2] mt-4 text-lg leading-relaxed text-cream/85">{settings.about.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-b">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="eyebrow">Our story</p>
                <h2 className="display text-display-3 mt-4">{settings.about.story_title}</h2>
              </Reveal>
              {second ? (
                <ImageReveal className="mt-8 hidden lg:block">
                  <Media src={second} alt="" sizes="30vw" className="aspect-[4/3] w-full rounded-xl2 object-cover" />
                </ImageReveal>
              ) : null}
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal className="max-w-3xl space-y-5 text-lead text-ink-soft">
              {settings.about.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
            <Stagger className="mt-12 grid gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-2">
              {settings.about.values.map((value, index) => (
                <StaggerItem key={value.title} className="group bg-cream p-6 transition-colors duration-500 hover:bg-white md:p-7">
                  <p className="font-mono text-xs text-gold">{pad(index)}</p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{value.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{value.description}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <Stats settings={settings} tone="dark" />
      <CultureBand settings={settings} />
      <section className="dark-band grain section-y text-cream">
        <div className="container-page relative z-[2]">
          <SectionHeading light eyebrow="Leadership" title={copyOf(settings.homepage_copy, "team_title")} text={copyOf(settings.homepage_copy, "team_text")} action={<Button to="/leadership" variant="light" arrow>Full leadership page</Button>} />
          <Notice light className="mt-6">
            {copyOf(settings.homepage_copy, "team_notice")}
          </Notice>
          <LeadershipGrid team={team} />
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function ServicesPage() {
  const query = useQuery<Page<Service>>("/services?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const [lead, ...rest] = query.data.items
  return (
    <>
      <Seo title="Services" description={copyOf(nav.settings.homepage_copy, "services_text")} path="/services" />
      <PageHero eyebrow="Services" title={copyOf(nav.settings.homepage_copy, "services_title")} text={copyOf(nav.settings.homepage_copy, "services_text")} crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}>
        <Button to="/contact" variant="light" size="lg" arrow>
          Start a project
        </Button>
      </PageHero>
      <section className="section-y">
        <div className="container-page">
          {lead ? (
            <Reveal>
              <Link to={`/services/${lead.slug}`} data-cursor="card" className="group grid overflow-hidden rounded-xl2 border border-line bg-white lg:grid-cols-12">
                <div className="relative min-h-[220px] overflow-hidden xs:min-h-[260px] lg:col-span-6 lg:min-h-[420px]">
                  <Media src={lead.image_url} alt="" priority sizes="(max-width: 1024px) 100vw, 50vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6 xl:p-14">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-teal">
                        <Icon name={lead.icon} size={22} strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-xs text-muted">01</span>
                    </div>
                    <h2 className="display text-display-4 mt-7">{lead.title}</h2>
                    <p className="text-lead mt-4 text-muted">{lead.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {lead.features.slice(0, 4).map((feature) => (
                        <Pill key={feature}>{feature}</Pill>
                      ))}
                    </ul>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal">
                    <span className="link-ul">Explore the practice</span>
                    <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 md:mt-8">
            {rest.map((item, index) => (
              <StaggerItem key={item.id}>
                <ServiceCard item={item} index={index + 1} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const query = useQuery<Service>(slug ? `/services/${slug}` : null)
  const nav = useOutletContext<Navigation>()
  if (query.loading) return <PageLoader />
  if (query.notFound || !query.data) return query.notFound ? <NotFoundPage /> : <PageError message={query.error} onRetry={query.reload} />
  const item = query.data
  const others = nav.services.filter((service) => service.slug !== item.slug).slice(0, 3)
  return (
    <>
      <Seo title={item.meta_title || item.title} description={item.meta_description || item.summary} path={`/services/${item.slug}`} image={item.image_url} />
      <PageHero eyebrow="Service" title={item.title} text={item.summary} image={item.image_url} crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: item.title }]} meta={item.features.slice(0, 4).map((feature) => <Pill key={feature} light>{feature}</Pill>)}>
        <Button to={`/contact?service=${encodeURIComponent(item.title)}`} variant="light" size="lg" arrow>
          Start a project
        </Button>
      </PageHero>

      <article className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal className="space-y-5 text-lead text-ink-soft">
              {item.description.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            {item.outcomes?.length ? (
              <Reveal className="mt-12">
                <p className="eyebrow">Outcomes</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-[15px] leading-relaxed">
                      <Check size={18} className="mt-0.5 shrink-0 text-teal" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            <div className="mt-14">
              <Reveal>
                <p className="eyebrow">Process</p>
                <h2 className="display text-display-4 mt-4">How an engagement runs</h2>
              </Reveal>
              <ol className="mt-8 border-l border-line">
                {item.process.map((step, index) => (
                  <Reveal key={step.title} delay={index * 0.06} className="relative pb-9 pl-8 last:pb-0 md:pl-10">
                    <span className="absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full border border-line bg-cream font-mono text-[10px] text-gold">{pad(index)}</span>
                    <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{step.description}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal className="dark-band grain overflow-hidden rounded-xl2 p-7 text-cream md:p-8">
                <div className="relative z-[2]">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-gold-2">
                    <Icon name={item.icon} size={22} strokeWidth={1.75} />
                  </span>
                  <h2 className="display mt-6 text-2xl">Included in the work</h2>
                  <ul className="mt-5 divide-y divide-white/10">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 py-3 text-sm text-cream/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button to={`/contact?service=${encodeURIComponent(item.title)}`} variant="light" arrow>
                      Start a project
                    </Button>
                  </div>
                </div>
              </Reveal>
              {others.length ? (
                <Reveal delay={0.1} className="mt-6 rounded-xl2 border border-line bg-white p-6">
                  <p className="mono-label text-muted">Related practices</p>
                  <ul className="mt-3 divide-y divide-line">
                    {others.map((service) => (
                      <li key={service.slug}>
                        <Link to={`/services/${service.slug}`} className="group flex items-center justify-between gap-3 py-3 text-sm font-medium">
                          <span className="flex items-center gap-3">
                            <Icon name={service.icon} size={16} className="text-teal" />
                            {service.title}
                          </span>
                          <ArrowUpRight size={15} className="text-muted transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}
            </div>
          </aside>
        </div>
      </article>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export function IndustriesPage() {
  const query = useQuery<Page<Industry>>("/industries?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Industries" description={copyOf(nav.settings.homepage_copy, "industries_text")} path="/industries" />
      <PageHero eyebrow="Industries" title={copyOf(nav.settings.homepage_copy, "industries_title")} text={copyOf(nav.settings.homepage_copy, "industries_text")} crumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]} />
      <section className="section-y">
        <Stagger className="container-page grid gap-4 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-5" amount={0.05}>
          {query.data.items.map((item, index) => (
            <StaggerItem key={item.id} className={index % 7 === 0 ? "xs:col-span-2 lg:col-span-2" : ""}>
              <IndustryCard item={item} index={index} className={index % 7 === 0 ? "aspect-[4/3] md:aspect-[16/9] lg:aspect-[3/2]" : "aspect-[3/4]"} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  )
}

export function IndustryDetailPage() {
  const { slug } = useParams()
  const query = useQuery<Industry>(slug ? `/industries/${slug}` : null)
  const services = useQuery<Page<Service>>("/services?page_size=100")
  if (query.loading) return <PageLoader />
  if (query.notFound || !query.data) return query.notFound ? <NotFoundPage /> : <PageError message={query.error} onRetry={query.reload} />
  const item = query.data
  const related = services.data?.items.filter((service) => item.related_services.includes(service.slug)) ?? []
  return (
    <>
      <Seo title={item.meta_title || item.title} description={item.meta_description || item.summary} path={`/industries/${item.slug}`} image={item.image_url} />
      <PageHero eyebrow="Industry" title={item.title} text={item.summary} image={item.image_url} crumbs={[{ label: "Home", to: "/" }, { label: "Industries", to: "/industries" }, { label: item.title }]}>
        <Button to="/contact" variant="light" size="lg" arrow>
          Discuss a project
        </Button>
      </PageHero>
      <article className="section-y">
        <div className="container-page">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mist text-teal">
                <Icon name={item.icon} size={26} strokeWidth={1.6} />
              </span>
            </div>
            <p className="text-lead max-w-3xl text-ink-soft lg:col-span-9">{item.description}</p>
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <ListBlock index="01" title="Constraints we expect" items={item.challenges} />
            <ListBlock index="02" title="How the work responds" items={item.solutions} tone="dark" />
          </div>
          {related.length ? (
            <div className="mt-16">
              <SectionHeading eyebrow="Related services" title="Practices that usually show up in this sector" action={<Button to="/services" variant="line" arrow>All services</Button>} />
              <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {related.map((service, index) => (
                  <StaggerItem key={service.id}>
                    <ServiceCard item={service} index={index} />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ) : null}
        </div>
      </article>
    </>
  )
}

function ListBlock({ index, title, items, tone = "light" }: { index: string; title: string; items: string[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <Reveal className={`rounded-xl2 p-7 md:p-9 ${dark ? "dark-band grain text-cream" : "border border-line bg-white"}`}>
      <div className="relative z-[2]">
        <p className={`font-mono text-xs ${dark ? "text-gold-2" : "text-gold"}`}>{index}</p>
        <h2 className="display mt-3 text-2xl md:text-[1.8rem]">{title}</h2>
        <ul className={`mt-6 divide-y ${dark ? "divide-white/10" : "divide-line"}`}>
          {items.map((entry) => (
            <li key={entry} className={`flex gap-3 py-3.5 text-[15px] leading-relaxed ${dark ? "text-cream/80" : "text-ink-soft"}`}>
              <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-gold-2" : "bg-teal"}`} />
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export function ProductsPage() {
  const query = useQuery<Page<Product>>("/products?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Products" description={copyOf(nav.settings.homepage_copy, "products_text")} path="/products" />
      <PageHero eyebrow="Products" title={copyOf(nav.settings.homepage_copy, "products_title")} text={copyOf(nav.settings.homepage_copy, "products_text")} crumbs={[{ label: "Home", to: "/" }, { label: "Products" }]} meta={query.data.items.map((item) => <span key={item.id} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3 text-xs text-cream/85"><ProductMark name={item.name} color={item.mark_color} size="sm" />{item.name}</span>)} />
      <section className="section-y">
        <div className="container-page">
          <Notice>{copyOf(nav.settings.homepage_copy, "products_notice")}</Notice>
          <div className="mt-10 space-y-6 md:space-y-8">
            {query.data.items.map((item, index) => (
              <Reveal key={item.id}>
                <ProductRow item={item} reverse={index % 2 === 1} tone={index === 0 ? "dark" : "light"} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ProductDetailPage() {
  const { slug } = useParams()
  const query = useQuery<Product>(slug ? `/products/${slug}` : null)
  const nav = useOutletContext<Navigation>()
  if (query.loading) return <PageLoader />
  if (query.notFound || !query.data) return query.notFound ? <NotFoundPage /> : <PageError message={query.error} onRetry={query.reload} />
  const item = query.data
  return (
    <>
      <Seo title={item.meta_title || item.name} description={item.meta_description || item.summary} path={`/products/${item.slug}`} image={item.screenshot_url} />
      <PageHero eyebrow={item.category || "Product"} title={item.name} text={item.tagline} crumbs={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: item.name }]} meta={<>{item.is_sample ? <SampleBadge light>Sample product</SampleBadge> : null}<ProductMark name={item.name} color={item.mark_color} size="sm" /></>}>
        <Button to="#demo" variant="light" size="lg" arrow>
          Request a demo
        </Button>
        <Button to="/contact" variant="ghost" size="lg">
          Talk to the team
        </Button>
      </PageHero>

      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-ink" aria-hidden="true" />
        <div className="container-page relative">
          <ImageReveal>
            <DeviceFrame src={item.screenshot_url} alt={`${item.name} interface`} priority />
          </ImageReveal>
        </div>
      </section>

      <article className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Overview</p>
            <p className="text-lead mt-5 text-ink-soft">{item.description}</p>
          </Reveal>
          <div className="lg:col-span-7">
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {item.features.map((feature, index) => (
                <StaggerItem key={feature.title} className="group rounded-xl2 border border-line bg-white p-6 transition-colors duration-500 hover:border-ink">
                  <p className="font-mono text-xs text-gold">{pad(index)}</p>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight">{feature.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{feature.description}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
        <div id="demo" className="container-page mt-16 grid gap-10 scroll-mt-28 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Demo</p>
            <h2 className="display text-display-3 mt-4">See {item.name} on your own workflow.</h2>
            <p className="text-lead mt-5 text-muted">Tell us which process you want to walk through. We will prepare a session around it rather than a generic tour.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm services={nav.services} defaultService={`Demo request: ${item.name}`} heading="Request a demo" text="This sends a project inquiry to the team." />
          </Reveal>
        </div>
      </article>
    </>
  )
}

export { NotFoundPage, Breadcrumb }
