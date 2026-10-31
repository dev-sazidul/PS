import { Link } from "react-router-dom"

export function PageHero({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <section className="dark-band text-cream">
      <div className="container-page pb-16 pt-32 md:pb-20 md:pt-40">
        {eyebrow ? <p className="eyebrow text-gold-2">{eyebrow}</p> : null}
        <h1 className="display mt-4 max-w-4xl text-5xl text-cream md:text-7xl">{title}</h1>
        {text ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">{text}</p> : null}
      </div>
    </section>
  )
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {index > 0 ? <span className="px-2 text-line">/</span> : null}
          {item.to ? (
            <Link to={item.to} className="hover:text-ink">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
