import { Link, createFileRoute } from "@tanstack/react-router"

import { EnterpriseBadge, docPath } from "@/components/docs"
import { DOCS } from "@/lib/docs"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/docs/")({
  ssr: true,
  head: () =>
    seo({
      path: "/docs",
      title: "OpenPing documentation",
      description: "Step-by-step guides for OpenPing: WhatsApp campaigns, contacts, templates, the shared inbox and automation.",
    }),
  component: DocsHome,
})

function DocsHome() {
  return (
    <article className="min-w-0 flex-1 rounded-3xl border border-[var(--op-line)] bg-[var(--op-card)] px-5 py-8 sm:px-10 sm:py-10">
      <h1 className="op-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[40px]">Documentation</h1>
      <p className="m-0 mt-3 max-w-2xl text-[17px] leading-relaxed text-[var(--op-muted)]">
        How to use OpenPing, one page for each task. Every page shows the screen, what each part is for, and what to click.
      </p>
      <p className="m-0 mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--op-ink-2)]">
        OpenPing has two editions: the free open-source edition and the Enterprise Edition. Anything marked <EnterpriseBadge /> is not in the open-source edition. The screenshots come from the Enterprise Edition and use made-up people.
      </p>
      {DOCS.map((g) => (
        <section key={g.group} className="mt-9">
          <h2 className="op-display m-0 text-[20px] font-semibold">{g.group}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {g.pages.map((p) => (
              <Link key={p.slug} to={docPath(p.slug)} className="flex flex-col items-start gap-1.5 rounded-2xl border border-[var(--op-line)] px-4 py-3.5 text-[var(--op-ink)] no-underline hover:bg-[var(--op-panel)]">
                <span className="font-semibold">{p.title}</span>
                <span className="text-[14px] leading-relaxed text-[var(--op-muted)]">{p.text}</span>
                {p.ee && <EnterpriseBadge />}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
