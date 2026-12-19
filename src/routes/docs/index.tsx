import { Link, createFileRoute } from "@tanstack/react-router"

import { EnterpriseBadge, docPath } from "@/components/docs"
import { SearchButton } from "@/components/docs-search"
import { Glyph, ICON } from "@/components/site-cards"
import { DOCS } from "@/lib/docs"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/docs/")({
  ssr: true,
  head: () =>
    seo({
      path: "/docs",
      title: "OpenPing documentation",
      description: "Step-by-step guides with pictures for OpenPing: WhatsApp campaigns, contacts, templates, the shared inbox and automation.",
    }),
  component: DocsHome,
})

const FIRST = [
  { slug: "connect-whatsapp", title: "Connect WhatsApp", text: "Link your business number." },
  { slug: "import-contacts", title: "Add your contacts", text: "Use an Excel file." },
  { slug: "create-a-template", title: "Write a message", text: "Meta approves it first." },
  { slug: "send-a-campaign", title: "Send it", text: "Test it, then send." },
]

const card = "rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)] p-5 sm:p-7"
const h2 = "op-display m-0 text-[24px] leading-tight font-bold tracking-[-0.025em] sm:text-[30px]"

function DocsHome() {
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-3">
      <header className="op-ember rounded-[24px] p-6 sm:p-12">
        <h1 className="op-display m-0 max-w-2xl text-[38px] leading-[1.04] font-bold tracking-[-0.035em] text-balance sm:text-[56px]">How can we help?</h1>
        <p className="m-0 mt-4 max-w-xl text-[17px] leading-relaxed text-[#EDE4DE]">Every guide goes step by step and shows you where to click.</p>
        <SearchButton big className="mt-7 max-w-xl" />
      </header>

      <section className={card}>
        <h2 className={h2}>New here? Do these four things</h2>
        <ol className="m-0 mt-5 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-4">
          {FIRST.map((s, i) => (
            <li key={s.slug}>
              <Link to={docPath(s.slug)} className="flex h-full flex-col gap-1 rounded-[20px] bg-[var(--op-panel)] p-5 text-[var(--op-ink)] no-underline hover:bg-[var(--op-peach-2)]">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#C2410C] font-semibold text-white">{i + 1}</span>
                <span className="mt-4 text-[17px] font-semibold">{s.title}</span>
                <span className="text-[14px] text-[var(--op-muted)]">{s.text}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-5 text-[15px]"><Link to={docPath("first-campaign")} className="font-semibold text-[var(--op-rust)]">See the whole way on one page →</Link></p>
      </section>

      <div className="gap-3 sm:columns-2">
        {DOCS.map((g) => (
          <section key={g.group} className={`mb-3 break-inside-avoid ${card}`}>
            <h2 className="op-display m-0 flex items-center gap-3 text-[20px] font-semibold tracking-[-0.02em]"><Glyph d={ICON[g.icon]} /> {g.group}</h2>
            <ul className="m-0 mt-4 flex list-none flex-col p-0">
              {g.pages.map((p) => (
                <li key={p.slug} className="border-t border-[var(--op-line)]">
                  <Link to={docPath(p.slug)} className="flex flex-wrap items-center justify-between gap-2 py-3 text-[15px] font-semibold text-[var(--op-ink)] no-underline hover:text-[var(--op-rust)]">
                    {p.nav}
                    {p.ee ? <EnterpriseBadge /> : <span aria-hidden="true" className="text-[var(--op-rust)]">→</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="m-0 rounded-[24px] bg-[var(--op-panel)] p-6 text-[14px] leading-relaxed text-[var(--op-muted)]">
        Guides marked <EnterpriseBadge /> are about things the free open-source edition does not have. The pictures show the Enterprise Edition, with made-up people and numbers.
      </p>
    </article>
  )
}
