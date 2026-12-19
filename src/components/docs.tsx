import { Link, useLocation } from "@tanstack/react-router"

import { DOCS, docPages } from "@/lib/docs"

// Building blocks for the pages under /docs. Text styles live under .op-docs in styles.css.

export const docPath = (slug: string) => `/docs/${slug}`

export function EnterpriseBadge() {
  return <span className="inline-flex rounded-full bg-[var(--op-peach-2)] px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap text-[var(--op-rust)]">Enterprise Edition only</span>
}

export function DocsNav() {
  const { pathname } = useLocation()
  const nav = (
    <nav aria-label="Documentation" className="flex flex-col gap-5 text-[14px]">
      {DOCS.map((g) => (
        <div key={g.group} className="flex flex-col gap-0.5">
          <span className="px-3 pb-1 text-[12px] font-semibold text-[var(--op-muted)]">{g.group}</span>
          {g.pages.map((p) => (
            <Link key={p.slug} to={docPath(p.slug)} className="flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-[var(--op-ink-2)] no-underline hover:bg-[var(--op-card)]" activeProps={{ className: "bg-[var(--op-card)] font-semibold text-[var(--op-ink)]" }}>
              {p.nav}
              {p.ee && <span title="Enterprise Edition only" className="rounded-full bg-[var(--op-peach-2)] px-1.5 text-[10px] font-semibold text-[var(--op-rust)]">EE</span>}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
  return (
    <>
      {/* The key closes the phone menu after each page change. */}
      <details key={pathname} className="rounded-3xl bg-[var(--op-panel)] px-4 py-3 lg:hidden">
        <summary className="cursor-pointer px-3 py-1 text-[15px] font-semibold">All docs pages</summary>
        <div className="pt-4 pb-2">{nav}</div>
      </details>
      <aside className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-[248px] flex-none overflow-y-auto rounded-3xl bg-[var(--op-panel)] px-3 py-5 lg:block">{nav}</aside>
    </>
  )
}

export function Doc({ slug, children }: { slug: string; children: React.ReactNode }) {
  const pages = docPages()
  const i = pages.findIndex((p) => p.slug === slug)
  const page = pages[i]
  const next = pages[i + 1]
  const prev = pages[i - 1]
  const step = "flex flex-1 flex-col rounded-2xl border border-[var(--op-line)] px-4 py-3 text-[var(--op-ink)] no-underline hover:bg-[var(--op-panel)]"
  return (
    <article className="min-w-0 flex-1 rounded-3xl border border-[var(--op-line)] bg-[var(--op-card)] px-5 py-8 sm:px-10 sm:py-10">
      <div className="mx-auto max-w-3xl">
        {page.ee && <EnterpriseBadge />}
        <h1 className="op-display m-0 mt-2 text-[32px] leading-[1.1] font-bold tracking-[-0.03em] text-balance sm:text-[40px]">{page.title}</h1>
        <p className="m-0 mt-3 text-[17px] leading-relaxed text-[var(--op-muted)]">{page.text}</p>
        <div className="op-docs">{children}</div>
        <nav aria-label="Next and previous page" className="mt-12 flex flex-col gap-3 sm:flex-row">
          {prev && <Link to={docPath(prev.slug)} className={step}><span className="text-[12px] text-[var(--op-muted)]">Previous</span><span className="font-semibold">{prev.nav}</span></Link>}
          {next && <Link to={docPath(next.slug)} className={`${step} sm:items-end`}><span className="text-[12px] text-[var(--op-muted)]">Next</span><span className="font-semibold">{next.nav}</span></Link>}
        </nav>
      </div>
    </article>
  )
}

/** A section heading people can link to. `ee` marks a section the open-source edition doesn't have. */
export function H({ children, ee }: { children: string; ee?: boolean }) {
  return (
    <h2 id={children.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>
      {children} {ee && <EnterpriseBadge />}
    </h2>
  )
}

/** A screenshot from public/docs. Click to see it full size. */
export function Shot({ name, alt }: { name: string; alt: string }) {
  const src = `/docs/${name}.webp`
  return (
    <figure>
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} width={1600} height={1000} loading="lazy" />
      </a>
      <figcaption>{alt}</figcaption>
    </figure>
  )
}

export function Note({ children }: { children: React.ReactNode }) {
  return <div role="note" className="op-docs-note">{children}</div>
}

/** A link to another docs page. */
export function D({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link to={docPath(to)}>{children}</Link>
}
