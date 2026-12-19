import { Link, useLocation } from "@tanstack/react-router"
import { Children, isValidElement, useRef, type ReactNode } from "react"

import { SearchButton } from "@/components/docs-search"
import { Glyph, ICON } from "@/components/site-cards"
import { DOCS, docPages } from "@/lib/docs"
import { SHOTS } from "@/lib/shots"

// Building blocks for the pages under /docs. Text styles live under .op-docs in styles.css.

export const docPath = (slug: string) => `/docs/${slug}`
export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

const panel = "rounded-[24px] bg-[var(--op-panel)]"
const card = "rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)]"

export function EnterpriseBadge() {
  return <span className="inline-flex rounded-full bg-[var(--op-solid)] px-2.5 py-0.5 align-middle text-[12px] font-semibold tracking-normal whitespace-nowrap text-[#FFB27A]">Enterprise Edition only</span>
}

export function DocsNav() {
  const { pathname } = useLocation()
  const nav = (
    <nav aria-label="Documentation" className="flex flex-col gap-5 text-[14px]">
      {DOCS.map((g) => (
        <div key={g.group} className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2 px-2 pb-1.5 font-semibold">
            <Glyph d={ICON[g.icon]} size={26} />
            {g.group}
          </span>
          {g.pages.map((p) => (
            <Link key={p.slug} to={docPath(p.slug)} className="ml-[21px] flex items-center justify-between gap-2 border-l-2 border-[var(--op-line)] py-1.5 pr-2 pl-4 text-[var(--op-ink-3)] no-underline hover:text-[var(--op-ink)]" activeProps={{ className: "!border-[#C2410C] font-semibold !text-[var(--op-rust)]" }}>
              {p.nav}
              {p.ee && <span title="Enterprise Edition only" className="rounded-full bg-[var(--op-solid)] px-1.5 text-[10px] font-semibold text-[#FFB27A]">EE</span>}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
  return (
    <>
      <div className={`flex flex-col gap-3 p-3 lg:hidden ${panel}`}>
        <SearchButton />
        {/* The key closes the menu after each page change. */}
        <details key={pathname}>
          <summary className="cursor-pointer px-2 py-1.5 text-[15px] font-semibold">All guides</summary>
          <div className="pt-4 pb-2">{nav}</div>
        </details>
      </div>
      <aside className={`sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-[256px] flex-none flex-col gap-5 overflow-hidden p-3 lg:flex ${panel}`}>
        <SearchButton />
        <div className="min-h-0 overflow-y-auto pb-3">{nav}</div>
      </aside>
    </>
  )
}

export function Doc({ slug, children }: { slug: string; children: ReactNode }) {
  const pages = docPages()
  const i = pages.findIndex((p) => p.slug === slug)
  const page = pages[i]
  const next = pages[i + 1]
  const prev = pages[i - 1]
  const group = DOCS.find((g) => g.pages.includes(page))!
  const sections = Children.toArray(children).flatMap((c) => (isValidElement<{ title?: string }>(c) && c.type === Section ? [c.props.title!] : []))
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-3">
      <header className={`p-6 sm:p-10 ${panel}`}>
        <p className="m-0 flex flex-wrap items-center gap-2 text-[13px] font-semibold">
          <Link to="/docs" className="text-[var(--op-muted)] no-underline hover:underline">Docs</Link>
          <span aria-hidden="true" className="text-[var(--op-muted)]">/</span>
          <span className="text-[#C2410C]">{group.group}</span>
          {page.ee && <EnterpriseBadge />}
        </p>
        <h1 className="op-display m-0 mt-4 text-[36px] leading-[1.06] font-bold tracking-[-0.035em] text-balance sm:text-[50px]">{page.title}</h1>
        <p className="m-0 mt-4 max-w-2xl text-[17px] leading-relaxed text-[var(--op-ink-3)]">{page.text}</p>
        {sections.length > 1 && (
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-[13px] font-semibold">
            {sections.map((s) => (
              <a key={s} href={`#${anchor(s)}`} className="rounded-full bg-[var(--op-card)] px-3 py-1.5 text-[var(--op-ink-3)] no-underline shadow-[0_0_0_1px_var(--op-line)] hover:text-[var(--op-rust)]">{s}</a>
            ))}
          </nav>
        )}
      </header>
      {children}
      <nav aria-label="Next and previous page" className="grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link to={docPath(prev.slug)} className={`flex flex-col justify-between gap-5 p-5 text-[var(--op-ink)] no-underline hover:border-[var(--op-line-3)] sm:p-6 ${card}`}>
            <span className="text-[13px] font-semibold text-[var(--op-muted)]">← Previous</span>
            <span className="op-display text-[20px] font-semibold tracking-[-0.02em]">{prev.title}</span>
          </Link>
        ) : <span className="hidden sm:block" />}
        {next && (
          <Link to={docPath(next.slug)} className="op-flame flex flex-col justify-between gap-5 rounded-[24px] p-5 text-white no-underline sm:p-6">
            <span className="text-[13px] font-semibold text-[var(--op-peach)]">Next →</span>
            <span className="op-display text-[20px] font-semibold tracking-[-0.02em]">{next.title}</span>
          </Link>
        )}
      </nav>
      <div className={`flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between ${panel}`}>
        <p className="m-0 text-[15px] text-[var(--op-ink-3)]"><strong className="text-[var(--op-ink)]">Did this not answer your question?</strong> Search all the guides, or see <Link to={docPath("fix-a-problem")} className="font-semibold text-[var(--op-rust)]">Fix a problem</Link>.</p>
        <SearchButton className="sm:w-60" />
      </div>
    </article>
  )
}

/** One topic on a page. `ee` marks a topic the open-source edition doesn't have. */
export function Section({ title, ee, children }: { title: string; ee?: boolean; children: ReactNode }) {
  return (
    <section id={anchor(title)} className={`scroll-mt-24 p-5 sm:p-10 ${card}`}>
      <h2 className="op-display m-0 text-[24px] leading-tight font-bold tracking-[-0.025em] sm:text-[30px]">{title} {ee && <EnterpriseBadge />}</h2>
      <div className="op-docs">{children}</div>
    </section>
  )
}

/** The page in a few lines, for people who don't read further. */
export function InShort({ children }: { children: ReactNode }) {
  return (
    <section aria-label="In short" className="op-ember rounded-[24px] p-6 sm:px-10 sm:py-8">
      <p className="op-display m-0 text-[20px] font-semibold text-[#FFB27A]">In short</p>
      <div className="op-docs op-docs-dark">{children}</div>
    </section>
  )
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="op-steps">{children}</ol>
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      {children}
    </li>
  )
}

const CALLOUTS = {
  tip: { label: "Good to know", icon: ICON.bolt },
  warn: { label: "Careful", icon: ICON.stop },
  done: { label: "It worked if", icon: ICON.check },
}

export function Callout({ kind, children }: { kind: keyof typeof CALLOUTS; children: ReactNode }) {
  const { label, icon } = CALLOUTS[kind]
  return (
    <div role="note" className={`op-callout op-callout-${kind}`}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      <div><strong>{label}</strong> {children}</div>
    </div>
  )
}

function Picture({ name }: { name: string }) {
  const { w, h, alt, say, marks } = SHOTS[name]
  const only = marks.length === 1
  return (
    <span className="op-shot">
      <img src={`/docs/${name}.webp`} alt={alt} width={w} height={h} loading="lazy" />
      {marks.map(([x, y, mw, mh], i) => {
        const below = y + mh < 72
        // The hint sits under (or over) the ring and is kept inside the picture near its edges.
        const side = x + mw / 2 > 75 ? "right" : x + mw / 2 < 25 ? "left" : "mid"
        return (
          <span key={i} aria-hidden="true" className={`op-mark ${only ? "op-mark-only" : ""}`} style={{ left: `${x}%`, top: `${y}%`, width: `${mw}%`, height: `${mh}%` }}>
            {only ? (
              <span className={`op-hint op-hint-${below ? "below" : "above"} op-hint-${side}`}>
                <svg width="22" height="26" viewBox="0 0 22 26" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 24V3M3 11l8-8 8 8" /></svg>
                <span>{say ?? "Click here"}</span>
              </span>
            ) : <span className="op-num">{i + 1}</span>}
          </span>
        )
      })}
    </span>
  )
}

/** A screenshot from lib/shots.ts, with the parts to click ringed. Click it to see it larger. */
export function Shot({ name }: { name: string }) {
  const big = useRef<HTMLDialogElement>(null)
  const { alt, marks } = SHOTS[name]
  const legend = marks.filter((m) => m[4])
  return (
    <figure>
      <button type="button" className="op-shot-open" aria-label={`See this picture larger: ${alt}`} onClick={() => big.current?.showModal()}><Picture name={name} /></button>
      <dialog ref={big} className="op-shot-big" aria-label={alt} onClick={() => big.current?.close()}>
        <button type="button">Close</button>
        <Picture name={name} />
      </dialog>
      <figcaption>{alt}</figcaption>
      {legend.length > 0 && marks.length > 1 && (
        <ol className="op-legend">
          {marks.map((m, i) => <li key={i}><span className="op-num">{i + 1}</span><span><strong>{m[4]}</strong>{m[5] && <> {m[5]}</>}</span></li>)}
        </ol>
      )}
    </figure>
  )
}

/** A link to another docs page. */
export function D({ to, hash, children }: { to: string; hash?: string; children: ReactNode }) {
  return <Link to={docPath(to)} hash={hash}>{children}</Link>
}
