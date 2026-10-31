import { useMemo, useState } from "react"
import type { FormEvent } from "react"
import { Link, useOutletContext, useParams, useSearchParams } from "react-router-dom"
import { ContactForm } from "@/components/forms/ContactForm"
import { ProjectCard, ResourceCard } from "@/components/content/Cards"
import { Breadcrumb, PageHero } from "@/components/layout/PageHero"
import { Button, Media, PageError, PageLoader, SampleBadge, Seo } from "@/components/ui/primitives"
import { PersonCard } from "@/components/content/Cards"
import { useQuery } from "@/hooks/useQuery"
import { api } from "@/services/api"
import { categoryLabel, copyOf, renderMarkdown } from "@/services/format"
import type { Application, CaseStudy, Job, Navigation, Page, Project, Resource, TeamMember } from "@/services/types"
import { NotFoundPage } from "@/sections/home"

export function PortfolioPage() {
  const query = useQuery<Page<Project>>("/projects?page_size=100")
  const [industry, setIndustry] = useState("All")
  const nav = useOutletContext<Navigation>()
  const industries = useMemo(() => ["All", ...new Set(query.data?.items.map((item) => item.industry).filter(Boolean) ?? [])], [query.data])
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const items = query.data.items.filter((item) => industry === "All" || item.industry === industry)
  return (
    <>
      <Seo title="Portfolio" description={copyOf(nav.settings.homepage_copy, "projects_text")} path="/work" />
      <PageHero eyebrow="Portfolio" title="Selected work" text={copyOf(nav.settings.homepage_copy, "projects_notice")} />
      <section className="container-page py-16">
        <div className="flex flex-wrap gap-2">
          {industries.map((item) => (
            <button key={item} type="button" onClick={() => setIndustry(item)} className={`rounded-full px-4 py-2 text-sm ${industry === item ? "bg-ink text-cream" : "bg-white"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = useQuery<Project>(slug ? `/projects/${slug}` : null)
  const study = useQuery<CaseStudy>(slug ? `/case-studies/${slug}` : null, { ignoreNotFound: true })
  if (project.loading) return <PageLoader />
  if (project.notFound || !project.data) return project.notFound ? <NotFoundPage /> : <PageError message={project.error} onRetry={project.reload} />
  return <CaseStudyView project={project.data} study={study.data} />
}

export function CaseStudiesPage() {
  const query = useQuery<Page<CaseStudy>>("/case-studies?page_size=100")
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Case studies" description="Sample and published case studies from FSolution." path="/case-studies" />
      <PageHero eyebrow="Case studies" title="The shape of the work" text="Each study names the constraint, the response, and the result. Sample studies are labeled." />
      <section className="container-page grid gap-6 py-16">
        {query.data.items.map((item) => (
          <Link key={item.id} to={`/case-studies/${item.slug}`} className="grid gap-6 rounded-[1.5rem] bg-white p-4 md:grid-cols-[280px_1fr] md:p-6">
            <Media src={item.images[0]} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs uppercase tracking-[0.14em] text-muted">{item.industry}</span>
                {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
              </div>
              <h2 className="mt-2 text-3xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-muted">{item.summary}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}

export function CaseStudyDetailPage() {
  const { slug } = useParams()
  const study = useQuery<CaseStudy>(slug ? `/case-studies/${slug}` : null)
  const project = useQuery<Project>(slug ? `/projects/${slug}` : null, { ignoreNotFound: true })
  if (study.loading) return <PageLoader />
  if (study.notFound || !study.data) return study.notFound ? <NotFoundPage /> : <PageError message={study.error} onRetry={study.reload} />
  return <CaseStudyView project={project.data} study={study.data} />
}

function CaseStudyView({ project, study }: { project: Project | null; study: CaseStudy | null }) {
  const title = study?.title || project?.title || ""
  const summary = study?.summary || project?.summary || ""
  const images = study?.images?.length ? study.images : project?.images || []
  const technologies = study?.technologies?.length ? study.technologies : project?.technologies || []
  const slug = study?.slug || project?.slug || ""
  return (
    <>
      <Seo title={title} description={summary} path={study ? `/case-studies/${slug}` : `/work/${slug}`} image={images[0]} />
      <PageHero eyebrow={study?.industry || project?.industry} title={title} text={summary} />
      <article className="container-page py-16">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            { label: study ? "Case studies" : "Portfolio", to: study ? "/case-studies" : "/work" },
            { label: title },
          ]}
        />
        {(study?.is_sample || project?.is_sample) ? <SampleBadge>Sample case study</SampleBadge> : null}
        <p className="mt-4 text-sm text-muted">
          {study?.client_label || project?.client_label} {study?.year || project?.year ? `· ${study?.year || project?.year}` : ""}
        </p>
        {project?.description ? <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{project.description}</p> : null}
        {study ? (
          <div className="mt-8 grid gap-6">
            <Narrative title="Overview" text={study.overview} />
            <Narrative title="Challenge" text={study.challenge} />
            <Narrative title="Solution" text={study.solution} />
            <div>
              <h2 className="text-2xl font-semibold">Results</h2>
              <p className="mt-2 text-sm text-gold">Result figures are placeholders unless an administrator marks them otherwise.</p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                {study.results.map((result) => (
                  <div key={result.label} className="rounded-2xl bg-white p-5">
                    <dt className="text-sm text-muted">{result.label}</dt>
                    <dd className="display mt-2 text-3xl">{result.value}</dd>
                    {result.is_placeholder ? <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-gold">Placeholder</p> : null}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-paper px-3 py-1 text-sm">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {images.map((image) => (
            <Media key={image} src={image} alt="" className="aspect-[16/10] w-full rounded-[1.4rem] object-cover" />
          ))}
        </div>
        <div className="mt-10">
          <Button to="/contact">Start a project</Button>
        </div>
      </article>
    </>
  )
}

function Narrative({ title, text }: { title: string; text: string }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-muted">{text}</p>
    </section>
  )
}

export function ResourcesPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get("category") || "all"
  const query = useQuery<Page<Resource>>("/resources?page_size=100")
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const categories = ["all", ...new Set(query.data.items.map((item) => item.category))]
  const items = query.data.items.filter((item) => category === "all" || item.category === category)
  return (
    <>
      <Seo title="Resources" description="Essays, insights, news, whitepapers, and tutorials from FSolution." path="/resources" />
      <PageHero eyebrow="Resources" title="Notes from the practice" text="Blog, technology insights, case studies, news, whitepapers, and tutorials." />
      <section className="container-page py-16">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button key={item} type="button" className={`rounded-full px-4 py-2 text-sm ${category === item ? "bg-ink text-cream" : "bg-white"}`} onClick={() => setParams(item === "all" ? {} : { category: item })}>
              {item === "all" ? "All" : categoryLabel(item)}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}

export function ResourceDetailPage() {
  const { slug } = useParams()
  const query = useQuery<Resource>(slug ? `/resources/${slug}` : null)
  if (query.loading) return <PageLoader />
  if (query.notFound || !query.data) return query.notFound ? <NotFoundPage /> : <PageError message={query.error} onRetry={query.reload} />
  const item = query.data
  return (
    <>
      <Seo title={item.meta_title || item.title} description={item.meta_description || item.excerpt} path={`/resources/${item.slug}`} image={item.cover_url} />
      <PageHero eyebrow={categoryLabel(item.category)} title={item.title} text={item.excerpt} />
      <article className="container-page max-w-3xl py-16">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Resources", to: "/resources" }, { label: item.title }]} />
        {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
        <p className="mt-4 text-sm text-muted">
          {item.author} · {item.read_time}
        </p>
        <Media src={item.cover_url} alt="" className="mt-6 aspect-[16/8] w-full rounded-[1.4rem] object-cover" priority />
        <div className="prose-studio mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(item.content) }} />
      </article>
    </>
  )
}

export function LeadershipPage() {
  const query = useQuery<Page<TeamMember>>("/team?page_size=100")
  const nav = useOutletContext<Navigation>()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  return (
    <>
      <Seo title="Leadership" description={copyOf(nav.settings.homepage_copy, "team_text")} path="/leadership" />
      <PageHero eyebrow="Leadership" title={copyOf(nav.settings.homepage_copy, "team_title")} text={copyOf(nav.settings.homepage_copy, "team_notice")} />
      <section className="dark-band py-16">
        <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {query.data.items.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </section>
    </>
  )
}

export function CareersPage() {
  const query = useQuery<Page<Job>>("/job-openings?page_size=100")
  const nav = useOutletContext<Navigation>()
  const { slug } = useParams()
  if (query.loading && !query.data) return <PageLoader />
  if (!query.data) return <PageError message={query.error} onRetry={query.reload} />
  const selected = query.data.items.find((job) => job.slug === slug) ?? query.data.items[0]
  return (
    <>
      <Seo title="Careers" description={nav.settings.careers_intro} path="/careers" />
      <PageHero eyebrow="Careers" title={copyOf(nav.settings.homepage_copy, "careers_title")} text={nav.settings.careers_intro} />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          {query.data.items.map((job) => (
            <Link key={job.id} to={`/careers/${job.slug}`} className={`block rounded-2xl border p-5 ${selected?.id === job.id ? "border-teal bg-white" : "border-line bg-white/60"}`}>
              <div className="flex flex-wrap gap-2">
                {job.is_sample ? <SampleBadge>Sample opening</SampleBadge> : null}
                <span className="text-xs uppercase tracking-[0.14em] text-muted">{job.department}</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold">{job.title}</h2>
              <p className="mt-1 text-sm text-muted">
                {job.location} · {job.employment_type}
              </p>
            </Link>
          ))}
          {query.data.items.length === 0 ? <p>No open roles are published.</p> : null}
        </div>
        {selected ? (
          <div>
            <h2 className="display text-4xl">{selected.title}</h2>
            <p className="mt-4 leading-relaxed text-muted">{selected.description}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
              {selected.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ApplicationForm job={selected} />
          </div>
        ) : null}
      </section>
    </>
  )
}

function ApplicationForm({ job }: { job: Job }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState("")
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("sending")
    setError("")
    try {
      let resumeUrl = ""
      const file = data.get("resume")
      if (file instanceof File && file.size > 0) {
        const body = new FormData()
        body.append("file", file)
        const uploaded = await api<{ url: string }>("/uploads/public", { method: "POST", body })
        resumeUrl = uploaded.url
      }
      await api<Application>("/job-applications", {
        method: "POST",
        body: JSON.stringify({
          job_id: job.id,
          job_title: job.title,
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          phone: String(data.get("phone") || ""),
          portfolio_url: String(data.get("portfolio_url") || ""),
          cover_letter: String(data.get("cover_letter") || ""),
          resume_url: resumeUrl,
          fax_number: String(data.get("fax_number") || ""),
        }),
      })
      setStatus("sent")
      form.reset()
    } catch (caught) {
      setStatus("error")
      setError(caught instanceof Error ? caught.message : "Application could not be sent.")
    }
  }
  if (status === "sent") return <p className="mt-8 rounded-2xl bg-mist p-5 text-teal">Application received. This does not confirm an open search if the role is still marked as a sample.</p>
  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4 rounded-[1.4rem] bg-white p-6">
      <h3 className="text-xl font-semibold">Apply</h3>
      <input className="field" name="name" required placeholder="Name" minLength={2} />
      <input className="field" type="email" name="email" required placeholder="Email" />
      <input className="field" name="phone" placeholder="Phone" />
      <input className="field" name="portfolio_url" placeholder="Portfolio URL" />
      <textarea className="field min-h-32" name="cover_letter" required minLength={10} placeholder="Why this role" />
      <label className="text-sm text-muted">
        Résumé (PDF or image, optional)
        <input className="mt-2 block w-full text-sm" type="file" name="resume" accept="application/pdf,image/png,image/jpeg,image/webp" />
      </label>
      <input className="hidden" name="fax_number" tabIndex={-1} autoComplete="off" />
      {error ? <p className="text-sm text-rust">{error}</p> : null}
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit application"}
      </Button>
    </form>
  )
}

export function ContactPage() {
  const nav = useOutletContext<Navigation>()
  const [params] = useSearchParams()
  return (
    <>
      <Seo title="Contact" description={copyOf(nav.settings.homepage_copy, "contact_text")} path="/contact" />
      <PageHero eyebrow="Contact" title={copyOf(nav.settings.homepage_copy, "contact_title")} text={copyOf(nav.settings.homepage_copy, "contact_text")} />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-3 text-sm leading-relaxed text-muted">
          <p>{nav.settings.address}</p>
          <p>{nav.settings.email}</p>
          <p>{nav.settings.phone}</p>
          <p>{nav.settings.hours}</p>
          {nav.settings.contact_is_placeholder ? <p className="text-gold">Contact details are placeholders until company settings are updated.</p> : null}
        </div>
        <ContactForm services={nav.services} defaultService={params.get("service") || ""} />
      </section>
    </>
  )
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const nav = useOutletContext<Navigation>()
  const title = kind === "privacy" ? "Privacy Policy" : "Terms & Conditions"
  const body = kind === "privacy" ? nav.settings.legal.privacy : nav.settings.legal.terms
  return (
    <>
      <Seo title={title} description={`${title} for ${nav.settings.company_name}.`} path={kind === "privacy" ? "/privacy" : "/terms"} />
      <PageHero eyebrow="Legal" title={title} text="Draft text stored in company settings. Replace it after legal review." />
      <article className="prose-studio container-page max-w-3xl py-16" dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
    </>
  )
}
