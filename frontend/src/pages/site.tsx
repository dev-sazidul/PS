import { useOutletContext, useParams } from "react-router-dom"
import { ContactForm } from "@/components/forms/ContactForm"
import { IndustryCard, PersonCard, ProductRow, ServiceCard } from "@/components/content/Cards"
import { Breadcrumb, PageHero } from "@/components/layout/PageHero"
import { Button, Media, PageError, PageLoader, SampleBadge, Seo } from "@/components/ui/primitives"
import { Icon } from "@/components/ui/Icon"
import { useQuery } from "@/hooks/useQuery"
import { copyOf } from "@/services/format"
import type { HomePayload, Industry, Navigation, Page, Product, Service } from "@/services/types"
import {
  CareersBanner,
  Clients,
  ContactBand,
  CultureBand,
  Hero,
  IndustriesBand,
  LeadershipBand,
  NotFoundPage,
  ProductsBand,
  ProjectsBand,
  ResourcesBand,
  ServicesBand,
  Stats,
  Technologies,
  Testimonials,
  WordMarquee,
} from "@/sections/home"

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

export function AboutPage() {
  const query = useQuery<HomePayload>("/homepage")
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const { settings, team } = query.data
  return (
    <>
      <Seo title={`About ${settings.company_name}`} description={settings.description} path="/about" />
      <PageHero eyebrow="About us" title={settings.tagline} text={settings.description} />
      <section className="container-page grid gap-6 py-16 md:grid-cols-2">
        <article className="rounded-[1.5rem] bg-white p-8">
          <p className="eyebrow">Mission</p>
          <p className="mt-3 text-lg leading-relaxed">{settings.about.mission}</p>
        </article>
        <article className="rounded-[1.5rem] bg-ink p-8 text-cream">
          <p className="eyebrow text-gold-2">Vision</p>
          <p className="mt-3 text-lg leading-relaxed text-cream/80">{settings.about.vision}</p>
        </article>
      </section>
      <section className="container-page pb-16">
        <h2 className="display text-4xl">{settings.about.story_title}</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          {settings.about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {settings.about.values.map((value) => (
            <article key={value.title} className="rounded-[1.3rem] border border-line p-5">
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <Stats settings={settings} />
      <CultureBand settings={settings} />
      <section className="dark-band py-16">
        <div className="container-page">
          <h2 className="display text-4xl text-cream">Leadership</h2>
          <p className="mt-3 max-w-2xl text-sm text-gold-2">{copyOf(settings.homepage_copy, "team_notice")}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ServicesPage() {
  const query = useQuery<Page<Service>>("/services?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Services" description={copyOf(nav.settings.homepage_copy, "services_text")} path="/services" />
      <PageHero eyebrow="Services" title={copyOf(nav.settings.homepage_copy, "services_title")} text={copyOf(nav.settings.homepage_copy, "services_text")} />
      <section className="container-page grid gap-4 py-16 md:grid-cols-2 xl:grid-cols-3">
        {query.data.items.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </section>
    </>
  )
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const query = useQuery<Service>(slug ? `/services/${slug}` : null)
  if (query.loading) return <PageLoader />
  if (query.notFound || !query.data) return query.notFound ? <NotFoundPage /> : <PageError message={query.error} onRetry={query.reload} />
  const item = query.data
  return (
    <>
      <Seo title={item.meta_title || item.title} description={item.meta_description || item.summary} path={`/services/${item.slug}`} image={item.image_url} />
      <PageHero eyebrow="Service" title={item.title} text={item.summary} />
      <article className="container-page py-16">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: item.title }]} />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {item.description.split("\n\n").map((paragraph) => (
              <p key={paragraph} className="mb-4 text-lg leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <h2 className="mt-8 text-2xl font-semibold">How an engagement runs</h2>
            <ol className="mt-4 space-y-4">
              {item.process.map((step, index) => (
                <li key={step.title} className="rounded-2xl bg-white p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-gold">0{index + 1}</p>
                  <h3 className="mt-1 font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Media src={item.image_url} alt="" className="aspect-[4/3] w-full rounded-[1.5rem] object-cover" />
            <div className="mt-6 rounded-[1.4rem] bg-ink p-6 text-cream">
              <Icon name={item.icon} />
              <h2 className="mt-4 text-xl font-semibold">Included in the work</h2>
              <ul className="mt-3 space-y-2 text-sm text-cream/80">
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="mt-6">
                <Button to="/contact" variant="light">
                  Start a project
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}

export function IndustriesPage() {
  const query = useQuery<Page<Industry>>("/industries?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Industries" description={copyOf(nav.settings.homepage_copy, "industries_text")} path="/industries" />
      <PageHero eyebrow="Industries" title={copyOf(nav.settings.homepage_copy, "industries_title")} text={copyOf(nav.settings.homepage_copy, "industries_text")} />
      <section className="container-page grid gap-4 py-16 md:grid-cols-2 xl:grid-cols-3">
        {query.data.items.map((item) => (
          <IndustryCard key={item.id} item={item} />
        ))}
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
      <PageHero eyebrow="Industry" title={item.title} text={item.summary} />
      <article className="container-page py-16">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Industries", to: "/industries" }, { label: item.title }]} />
        <Media src={item.image_url} alt="" className="aspect-[16/7] w-full rounded-[1.6rem] object-cover" priority />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">{item.description}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <ListBlock title="Constraints we expect" items={item.challenges} />
          <ListBlock title="How the work responds" items={item.solutions} />
        </div>
        {related.length ? (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold">Related services</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {related.map((service) => (
                <ServiceCard key={service.id} item={service} />
              ))}
            </div>
          </div>
        ) : null}
      </article>
    </>
  )
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[1.4rem] bg-white p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function ProductsPage() {
  const query = useQuery<Page<Product>>("/products?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Products" description={copyOf(nav.settings.homepage_copy, "products_text")} path="/products" />
      <PageHero eyebrow="Products" title={copyOf(nav.settings.homepage_copy, "products_title")} text={copyOf(nav.settings.homepage_copy, "products_text")} />
      <section className="container-page py-8">
        <p className="text-sm text-gold">{copyOf(nav.settings.homepage_copy, "products_notice")}</p>
        {query.data.items.map((item) => (
          <ProductRow key={item.id} item={item} />
        ))}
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
      <PageHero eyebrow={item.category || "Product"} title={item.name} text={item.tagline} />
      <article className="container-page py-16">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: item.name }]} />
        {item.is_sample ? <SampleBadge>Sample product</SampleBadge> : null}
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{item.description}</p>
        <Media src={item.screenshot_url} alt={`${item.name} interface`} className="mt-8 aspect-[16/8] w-full rounded-[1.6rem] object-cover" />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {item.features.map((feature) => (
            <article key={feature.title} className="rounded-[1.3rem] border border-line p-5">
              <h2 className="text-xl font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 max-w-2xl">
          <ContactForm services={nav.services} defaultService={`Demo request: ${item.name}`} heading="Request a demo" text="Tell us which workflow you want to see. This sends a project inquiry." />
        </div>
      </article>
    </>
  )
}

export { NotFoundPage }
