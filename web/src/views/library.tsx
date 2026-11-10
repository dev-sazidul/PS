"use client"

import { useMemo, useState } from "react"
import type { FormEvent } from "react"
import { Link, useSearchParams } from "@/lib/router"
import { useNavigation } from "@/lib/navigation"
import { submitApplication } from "@/app/actions/forms"
import { ArrowUpRight, Briefcase, Clock, Mail, MapPin, Phone, Upload } from "lucide-react"
import { whatsappUrl } from "@/lib/phone"
import { ContactForm } from "@/components/forms/ContactForm"
import { PersonCard, ProjectCard, ResourceCard, ResourceFeature } from "@/components/content/Cards"
import { PageHero } from "@/components/layout/PageHero"
import { Button, ImageReveal, Media, Notice, Pill, Reveal, SampleBadge, SectionHeading, Stagger, StaggerItem } from "@/components/ui/primitives"
import { categoryLabel, copyOf, renderMarkdown } from "@/services/format"
import type { CaseStudy, Job, Project, Resource, TeamMember } from "@/services/types"
import { LeadershipGrid } from "@/sections/home"

function FilterBar({ items, value, onChange, label }: { items: { key: string; label: string }[]; value: string; onChange: (key: string) => void; label: string }) {
  return (
    <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label={label}>
      {items.map((item) => (
        <button key={item.key} type="button" role="tab" aria-selected={value === item.key} onClick={() => onChange(item.key)} data-cursor="button" className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${value === item.key ? "border-ink bg-ink text-cream" : "border-line bg-white text-ink-soft hover:border-ink"}`}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export function PortfolioPage({ projects }: { projects: Project[] }) {
  const [industry, setIndustry] = useState("All")
  const nav = useNavigation()
  const industries = useMemo(() => ["All", ...new Set(projects.map((item) => item.industry).filter(Boolean))], [projects])
  const items = projects.filter((item) => industry === "All" || item.industry === industry)
  const [first, ...rest] = items
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Selected work" text={copyOf(nav.settings.homepage_copy, "projects_text")} crumbs={[{ label: "Home", to: "/" }, { label: "Portfolio" }]} />
      <section className="section-y">
        <div className="container-page">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <FilterBar label="Filter projects by industry" items={industries.map((item) => ({ key: item, label: item }))} value={industry} onChange={setIndustry} />
            <p className="font-mono text-xs text-muted">
              {items.length} {items.length === 1 ? "project" : "projects"}
            </p>
          </div>
          <Notice className="mt-6">{copyOf(nav.settings.homepage_copy, "projects_notice")}</Notice>
          {first ? (
            <ImageReveal key={first.id} className="mt-10">
              <ProjectCard item={first} featured />
            </ImageReveal>
          ) : (
            <p className="mt-10 text-muted">No projects match this filter.</p>
          )}
          {rest.length ? (
            <Stagger key={industry} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-8" amount={0.05}>
              {rest.map((item) => (
                <StaggerItem key={item.id}>
                  <ProjectCard item={item} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : null}
        </div>
      </section>
    </>
  )
}

export function ProjectDetailPage({ project, study }: { project: Project; study: CaseStudy | null }) {
  return <CaseStudyView project={project} study={study} />
}

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export function CaseStudiesPage({ studies }: { studies: CaseStudy[] }) {
  return (
    <>
      <PageHero eyebrow="Case studies" title="The shape of the work" text="Each study names the constraint, the response, and the result. Sample studies are labeled." crumbs={[{ label: "Home", to: "/" }, { label: "Case studies" }]} />
      <section className="section-y">
        <div className="container-page space-y-6">
          {studies.map((item, index) => (
            <Reveal key={item.id}>
              <Link to={`/case-studies/${item.slug}`} data-cursor="card" className={`group grid overflow-hidden rounded-xl2 border border-line bg-white lg:grid-cols-12 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative min-h-[220px] overflow-hidden xs:min-h-[240px] lg:col-span-6 lg:min-h-[380px]">
                  <Media src={item.images[0]} alt="" sizes="(max-width: 1024px) 100vw, 50vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-expo group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6 xl:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill>{item.industry}</Pill>
                      {item.year ? <span className="font-mono text-xs text-muted">{item.year}</span> : null}
                      {item.is_sample ? <SampleBadge>Sample</SampleBadge> : null}
                    </div>
                    <h2 className="display text-display-4 mt-5">{item.title}</h2>
                    <p className="text-lead mt-4 text-muted">{item.summary}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
                    <dl className="flex flex-wrap gap-6">
                      {item.results.slice(0, 2).map((result) => (
                        <div key={result.label}>
                          <dd className="display text-3xl leading-none">{result.value}</dd>
                          <dt className="mt-1.5 text-xs text-muted">{result.label}</dt>
                        </div>
                      ))}
                    </dl>
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-line transition-all duration-500 ease-expo group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export function CaseStudyDetailPage({ study, project }: { study: CaseStudy; project: Project | null }) {
  return <CaseStudyView project={project} study={study} />
}

const studySections = [
  { key: "overview", label: "Overview" },
  { key: "challenge", label: "Challenge" },
  { key: "solution", label: "Solution" },
  { key: "results", label: "Results" },
  { key: "gallery", label: "Screens" },
]

function CaseStudyView({ project, study }: { project: Project | null; study: CaseStudy | null }) {
  const title = study?.title || project?.title || ""
  const summary = study?.summary || project?.summary || ""
  const images = study?.images?.length ? study.images : project?.images || []
  const technologies = study?.technologies?.length ? study.technologies : project?.technologies || []
  const industry = study?.industry || project?.industry || ""
  const client = study?.client_label || project?.client_label || ""
  const year = study?.year || project?.year || ""
  const sample = Boolean(study?.is_sample || project?.is_sample)
  return (
    <>
      <PageHero
        eyebrow={industry}
        title={title}
        text={summary}
        image={images[0]}
        crumbs={[{ label: "Home", to: "/" }, { label: study ? "Case studies" : "Portfolio", to: study ? "/case-studies" : "/work" }, { label: title }]}
        meta={
          <>
            {sample ? <SampleBadge light>Sample case study</SampleBadge> : null}
            {client ? <Pill light>{client}</Pill> : null}
            {year ? <Pill light>{year}</Pill> : null}
            {technologies.slice(0, 4).map((tech) => (
              <Pill key={tech} light>
                {tech}
              </Pill>
            ))}
          </>
        }
      />

      <article className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32">
              <p className="mono-label text-muted">On this page</p>
              <ul className="mt-4 space-y-2 border-l border-line">
                {studySections
                  .filter((section) => (study ? true : section.key === "overview" || section.key === "gallery"))
                  .map((section) => (
                    <li key={section.key}>
                      <a href={`#${section.key}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition-colors hover:border-ink hover:text-ink">
                        {section.label}
                      </a>
                    </li>
                  ))}
              </ul>
              <dl className="mt-10 space-y-4 text-sm">
                {client ? (
                  <div>
                    <dt className="mono-label text-muted">Client</dt>
                    <dd className="mt-1">{client}</dd>
                  </div>
                ) : null}
                {industry ? (
                  <div>
                    <dt className="mono-label text-muted">Industry</dt>
                    <dd className="mt-1">{industry}</dd>
                  </div>
                ) : null}
                {technologies.length ? (
                  <div>
                    <dt className="mono-label text-muted">Stack</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {technologies.map((tech) => (
                        <Pill key={tech}>{tech}</Pill>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </aside>

          <div className="lg:col-span-9 xl:col-span-8">
            <Reveal>
              <section id="overview" className="scroll-mt-28">
                <p className="eyebrow">Overview</p>
                <p className="text-lead mt-5 text-ink-soft">{study?.overview || project?.description}</p>
                {study && project?.description && project.description !== study.overview ? <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.description}</p> : null}
              </section>
            </Reveal>

            {study ? (
              <>
                <div className="mt-14 grid gap-5 md:grid-cols-2">
                  <Reveal>
                    <section id="challenge" className="h-full scroll-mt-28 rounded-xl2 border border-line bg-white p-7 md:p-8">
                      <p className="font-mono text-xs text-gold">01</p>
                      <h2 className="display mt-3 text-2xl">Challenge</h2>
                      <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{study.challenge}</p>
                    </section>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <section id="solution" className="dark-band grain h-full scroll-mt-28 rounded-xl2 p-7 text-cream md:p-8">
                      <div className="relative z-[2]">
                        <p className="font-mono text-xs text-gold-2">02</p>
                        <h2 className="display mt-3 text-2xl">Solution</h2>
                        <p className="mt-4 text-[15px] leading-relaxed text-cream/80">{study.solution}</p>
                      </div>
                    </section>
                  </Reveal>
                </div>

                <section id="results" className="mt-14 scroll-mt-28">
                  <Reveal>
                    <p className="eyebrow">Results</p>
                    <Notice className="mt-4">Result figures are placeholders unless an administrator marks them otherwise.</Notice>
                  </Reveal>
                  <Stagger className="mt-6 grid gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-3">
                    {study.results.map((result) => (
                      <StaggerItem key={result.label} className="bg-cream p-6 md:p-7">
                        <p className="display text-[2.6rem] leading-none md:text-[3rem]">{result.value}</p>
                        <p className="mt-3 text-sm text-ink-soft">{result.label}</p>
                        {result.is_placeholder ? <p className="mono-label mt-2 text-gold">Placeholder</p> : null}
                      </StaggerItem>
                    ))}
                  </Stagger>
                </section>
              </>
            ) : null}

            {images.length ? (
              <section id="gallery" className="mt-14 scroll-mt-28">
                <Reveal>
                  <p className="eyebrow">Screens</p>
                </Reveal>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {images.map((image, index) => (
                    <ImageReveal key={image} delay={index * 0.06} className={index === 0 ? "md:col-span-2" : ""}>
                      <Media src={image} alt="" sizes="(max-width: 768px) 100vw, 60vw" className={`w-full object-cover ${index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`} />
                    </ImageReveal>
                  ))}
                </div>
              </section>
            ) : null}

            <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-line pt-8">
              <Button to="/contact" size="lg" arrow>
                Start a project
              </Button>
              <Button to={study ? "/case-studies" : "/work"} variant="line" size="lg">
                More work
              </Button>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */

export function ResourcesPage({ resources }: { resources: Resource[] }) {
  const [params, setParams] = useSearchParams()
  const category = params.get("category") || "all"
  const categories = ["all", ...new Set(resources.map((item) => item.category))]
  const items = resources.filter((item) => category === "all" || item.category === category)
  const [featured, ...rest] = items
  return (
    <>
      <PageHero eyebrow="Resources" title="Notes from the practice" text="Blog, technology insights, case studies, news, whitepapers, and tutorials." crumbs={[{ label: "Home", to: "/" }, { label: "Resources" }]} />
      <section className="section-y">
        <div className="container-page">
          <FilterBar label="Filter resources by category" items={categories.map((item) => ({ key: item, label: item === "all" ? "All" : categoryLabel(item) }))} value={category} onChange={(key) => setParams(key === "all" ? {} : { category: key })} />
          {featured ? (
            <ImageReveal key={featured.id} className="mt-10">
              <ResourceFeature item={featured} />
            </ImageReveal>
          ) : (
            <p className="mt-10 text-muted">Nothing is published in this category yet.</p>
          )}
          {rest.length ? (
            <Stagger key={category} className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3" amount={0.05}>
              {rest.map((item) => (
                <StaggerItem key={item.id}>
                  <ResourceCard item={item} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : null}
        </div>
      </section>
    </>
  )
}

export function ResourceDetailPage({ item }: { item: Resource }) {
  const nav = useNavigation()
  const related = nav.resources.filter((entry) => entry.slug !== item.slug).slice(0, 3)
  return (
    <>
      <PageHero
        eyebrow={categoryLabel(item.category)}
        title={item.title}
        text={item.excerpt}
        image={item.cover_url}
        crumbs={[{ label: "Home", to: "/" }, { label: "Resources", to: "/resources" }, { label: item.title }]}
        meta={
          <>
            {item.is_sample ? <SampleBadge light>Sample</SampleBadge> : null}
            <Pill light>{item.author}</Pill>
            <Pill light>
              <Clock size={12} className="mr-1.5" /> {item.read_time}
            </Pill>
          </>
        }
      />
      <article className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3 xl:col-span-7 xl:col-start-3">
            <Reveal className="prose-studio" >
              <div dangerouslySetInnerHTML={{ __html: renderMarkdown(item.content) }} />
            </Reveal>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p className="text-sm text-muted">
                Written by <span className="text-ink">{item.author}</span>
              </p>
              <Button to="/resources" variant="line">
                Back to resources
              </Button>
            </div>
          </div>
        </div>
        {related.length ? (
          <div className="container-page mt-20">
            <SectionHeading eyebrow="Keep reading" title="More from the library" action={<Button to="/resources" variant="line" arrow>All resources</Button>} />
            <Stagger className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <StaggerItem key={entry.id}>
                  <ResourceCard item={entry} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        ) : null}
      </article>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Leadership                                                          */
/* ------------------------------------------------------------------ */

export function LeadershipPage({ team }: { team: TeamMember[] }) {
  const nav = useNavigation()
  const departments = [...new Set(team.map((person) => person.department).filter(Boolean))]
  return (
    <>
      <PageHero eyebrow="Leadership" title={copyOf(nav.settings.homepage_copy, "team_title")} text={copyOf(nav.settings.homepage_copy, "team_text")} crumbs={[{ label: "Home", to: "/" }, { label: "Leadership" }]} meta={departments.map((department) => <Pill key={department} light>{department}</Pill>)} />
      <section className="dark-band grain section-y text-cream">
        <div className="container-page relative z-[2]">
          <Notice light>{copyOf(nav.settings.homepage_copy, "team_notice")}</Notice>
          <LeadershipGrid team={team} showJoin={false} />
          {team.length > 6 ? (
            <Stagger className="mt-5 grid gap-4 xs:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {team.slice(6).map((person) => (
                <StaggerItem key={person.id}>
                  <PersonCard person={person} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : null}
        </div>
      </section>
      <section className="section-y">
        <div className="container-page grid gap-8 rounded-xl2 border border-line bg-white p-8 md:grid-cols-12 md:items-center md:p-12">
          <div className="md:col-span-8">
            <p className="eyebrow">Working with us</p>
            <h2 className="display text-display-4 mt-4">Senior people stay on the account from the first call to the second year.</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Button to="/contact" size="lg" arrow>
              Talk to us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export function CareersPage({ jobs, slug }: { jobs: Job[]; slug?: string }) {
  const nav = useNavigation()
  const selected = jobs.find((job) => job.slug === slug) ?? jobs[0]
  const culture = nav.settings.gallery.slice(0, 3)
  return (
    <>
      <PageHero eyebrow="Careers" title={copyOf(nav.settings.homepage_copy, "careers_title")} text={nav.settings.careers_intro} image={nav.settings.gallery[2]?.url} crumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]} meta={<Pill light>{jobs.length} open {jobs.length === 1 ? "role" : "roles"}</Pill>}>
        <Button to="#roles" variant="light" size="lg" arrow>
          See open roles
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Why here</p>
              <h2 className="display text-display-3 mt-4">{copyOf(nav.settings.homepage_copy, "culture_title")}</h2>
              <p className="text-lead mt-5 text-muted">{copyOf(nav.settings.homepage_copy, "culture_text")}</p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {nav.settings.culture_points.map((point, index) => (
                <Reveal key={point.title} delay={index * 0.06} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="font-mono text-xs text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-semibold">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{point.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Stagger className="grid grid-cols-2 gap-3 lg:col-span-7 md:gap-4">
            {culture.map((image, index) => (
              <StaggerItem key={image.url} className={`overflow-hidden rounded-xl2 bg-ink-2 ${index === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}>
                <Media src={image.url} alt={image.caption} sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="roles" className="section-b scroll-mt-24">
        <div className="container-page">
          <SectionHeading eyebrow="Open roles" title="Where we are hiring" text="Sample openings are labeled. Applications are stored for the team to review." />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="space-y-3 lg:sticky lg:top-32">
                {jobs.map((job) => {
                  const active = selected?.id === job.id
                  return (
                    <Link key={job.id} to={`/careers/${job.slug}`} data-cursor="card" className={`group block rounded-xl2 border p-5 transition-all duration-300 md:p-6 ${active ? "border-ink bg-white shadow-soft" : "border-line bg-white/60 hover:border-ink/50 hover:bg-white"}`}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="mono-label text-muted">{job.department}</span>
                        {job.is_sample ? <SampleBadge>Sample opening</SampleBadge> : null}
                      </div>
                      <div className="mt-2 flex items-start justify-between gap-3">
                        <h3 className="text-xl font-semibold tracking-tight">{job.title}</h3>
                        <ArrowUpRight size={18} className={`shrink-0 transition-transform duration-500 ease-expo ${active ? "text-ink" : "text-muted group-hover:-translate-y-0.5 group-hover:translate-x-0.5"}`} />
                      </div>
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} /> {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase size={13} /> {job.employment_type}
                        </span>
                      </p>
                    </Link>
                  )
                })}
                {jobs.length === 0 ? <p className="text-muted">No open roles are published.</p> : null}
              </div>
            </div>
            {selected ? (
              <div className="lg:col-span-7">
                <Reveal key={selected.id} className="rounded-xl2 border border-line bg-white p-7 md:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill>{selected.department}</Pill>
                    <Pill>{selected.location}</Pill>
                    <Pill>{selected.employment_type}</Pill>
                  </div>
                  <h2 className="display text-display-4 mt-5">{selected.title}</h2>
                  <p className="text-lead mt-4 text-ink-soft">{selected.description}</p>
                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-muted">What we are looking for</h3>
                  <ul className="mt-4 space-y-3">
                    {selected.requirements.map((requirement) => (
                      <li key={requirement} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        {requirement}
                      </li>
                    ))}
                  </ul>
                  <ApplicationForm job={selected} />
                </Reveal>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  )
}

function ApplicationForm({ job }: { job: Job }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState("")
  const [fileName, setFileName] = useState("")
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.set("job_id", job.id)
    setStatus("sending")
    setError("")
    try {
      const result = await submitApplication(data)
      if (!result.ok) {
        setStatus("error")
        setError(result.error)
        return
      }
      setStatus("sent")
      setFileName("")
      form.reset()
    } catch {
      setStatus("error")
      setError("Application could not be sent. Please try again.")
    }
  }
  if (status === "sent") {
    return (
      <div className="mt-10 rounded-2xl bg-mist p-6 text-teal" role="status">
        <p className="font-semibold">Application received.</p>
        <p className="mt-1 text-sm">This does not confirm an open search if the role is still marked as a sample.</p>
      </div>
    )
  }
  const label = "mb-1.5 block text-[13px] font-medium text-ink-soft"
  return (
    <form onSubmit={onSubmit} className="mt-10 border-t border-line pt-8">
      <h3 className="display text-2xl">Apply for this role</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Name</span>
          <input className="field" name="name" required minLength={2} autoComplete="name" />
        </label>
        <label className="block">
          <span className={label}>Email</span>
          <input className="field" type="email" name="email" required autoComplete="email" />
        </label>
        <label className="block">
          <span className={label}>Phone</span>
          <input className="field" name="phone" autoComplete="tel" />
        </label>
        <label className="block">
          <span className={label}>Portfolio URL</span>
          <input className="field" name="portfolio_url" placeholder="https://" />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Why this role</span>
          <textarea className="field min-h-32 resize-y" name="cover_letter" required minLength={10} />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Résumé (PDF or image, optional)</span>
          <span className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-paper px-4 py-4 text-sm text-muted transition-colors hover:border-ink">
            <Upload size={16} />
            <span className="truncate">{fileName || "Choose a file"}</span>
            <input className="sr-only" type="file" name="resume" accept="application/pdf,image/png,image/jpeg,image/webp" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} />
          </span>
        </label>
      </div>
      <input className="hidden" name="fax_number" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error ? (
        <p className="mt-4 text-sm text-rust" role="alert">
          {error}
        </p>
      ) : null}
      <div className="mt-6">
        <Button type="submit" size="lg" arrow disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Submit application"}
        </Button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export function ContactPage() {
  const nav = useNavigation()
  const [params] = useSearchParams()
  const settings = nav.settings
  return (
    <>
      <PageHero eyebrow="Contact" title={copyOf(settings.homepage_copy, "contact_title")} text={copyOf(settings.homepage_copy, "contact_text")} crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]} compact />
      <section className="section-y bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <ul className="space-y-5">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-teal shadow-soft">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="mono-label text-muted">Office</p>
                  <p className="mt-1 text-[15px] leading-relaxed">{settings.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-teal shadow-soft">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="mono-label text-muted">Email</p>
                  <a href={`mailto:${settings.email}`} className="link-ul mt-1 inline-block text-[15px]">
                    {settings.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-teal shadow-soft">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="mono-label text-muted">Phone/WhatsApp</p>
                  <a href={whatsappUrl(settings.phone)} className="link-ul mt-1 inline-block text-[15px]" target="_blank" rel="noopener noreferrer">
                    {settings.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-teal shadow-soft">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="mono-label text-muted">Hours</p>
                  <p className="mt-1 text-[15px]">{settings.hours}</p>
                </div>
              </li>
            </ul>
            {settings.contact_is_placeholder ? <Notice className="mt-8">Contact details are placeholders until company settings are updated.</Notice> : null}
            <div className="mt-10 rounded-xl2 dark-band grain p-6 text-cream">
              <p className="eyebrow relative z-[2] text-gold-2">Response time</p>
              <p className="relative z-[2] mt-3 text-sm leading-relaxed text-cream/80">Every inquiry is read by a senior engineer. Expect a considered reply within two working days.</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.08}>
            <ContactForm services={nav.services} defaultService={params.get("service") || ""} />
          </Reveal>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Legal                                                               */
/* ------------------------------------------------------------------ */

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const nav = useNavigation()
  const title = kind === "privacy" ? "Privacy Policy" : "Terms & Conditions"
  const body = kind === "privacy" ? nav.settings.legal.privacy : nav.settings.legal.terms
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text="Draft text stored in company settings. Replace it after legal review." crumbs={[{ label: "Home", to: "/" }, { label: title }]} compact />
      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="mono-label text-muted">Legal</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link to="/privacy" className={`link-ul ${kind === "privacy" ? "text-ink" : "text-muted"}`}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className={`link-ul ${kind === "terms" ? "text-ink" : "text-muted"}`}>
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
          <article className="prose-studio lg:col-span-8 xl:col-span-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
        </div>
      </section>
    </>
  )
}
