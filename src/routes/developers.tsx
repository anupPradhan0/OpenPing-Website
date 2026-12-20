import { Link, createFileRoute } from "@tanstack/react-router"

import { docPath } from "@/components/docs"
import { SiteLayout, siteOutline, sitePrimary } from "@/components/site"
import { Glyph, ICON, type IconName } from "@/components/site-cards"
import { REPO_URL, SITE_URL, seo } from "@/lib/seo"

const TITLE = "Open-source AiSensy and Wati alternative | OpenPing"
const DESCRIPTION =
  "OpenPing is a free, open-source alternative to AiSensy, Wati and Interakt. Run WhatsApp campaigns, inbox and automation on your own server with Docker."

// Shown on the page and given to search engines, so both always say the same.
const FAQ: [string, string][] = [
  [
    "Is OpenPing a free alternative to AiSensy?",
    "Yes. The open-source edition has no subscription and no fee per message from us. You pay for your own server, and you pay Meta for WhatsApp messages.",
  ],
  [
    "Do I still pay Meta for messages?",
    "Yes. Meta charges for WhatsApp Business messages on every platform. With OpenPing you use your own Meta account, so you pay Meta directly.",
  ],
  [
    "Does it use the official WhatsApp API?",
    "Yes. OpenPing uses Meta’s official WhatsApp Business Cloud API. It does not control WhatsApp Web, and you do not scan a QR code.",
  ],
  [
    "Can I change the code and use it for my business?",
    "Yes. The code has the Apache 2.0 license. You can use it, change it and host it for commercial work.",
  ],
  [
    "Can I try it without a WhatsApp number?",
    "You can start it and create your account. To send messages, you must connect a WhatsApp Business number from Meta.",
  ],
  [
    "What is not in the open-source edition?",
    "It has one owner and one WhatsApp number. Teams with roles, many numbers, CRM pipelines, billing and reseller tools are in the Enterprise Edition.",
  ],
]

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "OpenPing",
      url: `${SITE_URL}/developers`,
      description: DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Linux, macOS, Windows (Docker)",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "OpenPing",
      codeRepository: REPO_URL,
      programmingLanguage: ["Python", "TypeScript"],
      license: "https://www.apache.org/licenses/LICENSE-2.0",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
}

export const Route = createFileRoute("/developers")({
  ssr: true,
  head: () => ({
    ...seo({ path: "/developers", title: TITLE, description: DESCRIPTION }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
  }),
  component: Developers,
})

const STEPS: { title: string; text: string; code: string }[] = [
  {
    title: "Get the code",
    text: "You need Git and Docker with Compose. Nothing else.",
    code: `git clone https://github.com/openping-in/OpenPing.git
cd OpenPing`,
  },
  {
    title: "Make your settings file",
    text: "This copies the example settings and puts in a random secret.",
    code: `cp api/.env.example api/.env
SECRET=$(openssl rand -hex 32)
sed -i.bak "s/change-me.*/$SECRET/" api/.env`,
  },
  {
    title: "Install the web app’s packages",
    text: "This runs inside Docker, so you do not install Node.js yourself.",
    code: `docker compose run --rm --no-deps -e CI=true \\
  frontend pnpm install --frozen-lockfile`,
  },
  {
    title: "Start OpenPing",
    text: "The first start downloads and builds everything. Later starts are quick.",
    code: "docker compose up -d --build",
  },
  {
    title: "Open it and create your account",
    text: "Go to localhost:3000. The first account becomes the owner, and sign-up closes after it.",
    code: "http://localhost:3000",
  },
  {
    title: "Run the start command once more",
    text: "Only after the first start. The worker that sends campaigns can stop if it starts before the database is ready. This starts it again.",
    code: "docker compose up -d",
  },
]

const COMMANDS = [
  ["docker compose ps", "See what is running"],
  ["docker compose logs -f api", "Follow the API log"],
  ["docker compose stop", "Stop it and keep your data"],
  ["git pull", "Get the newest code. Then do steps 3 and 4 again"],
]

const ADDRESSES = [
  ["localhost:3000", "The app"],
  ["localhost:8000/health", "Shows if the API is up"],
  ["localhost:8233", "Temporal: campaign and automation runs"],
  ["localhost:15672", "RabbitMQ (openping / openping)"],
]

const COMPARE = [
  ["Source code", "Open, Apache 2.0", "Not public"],
  ["Where it runs", "Your computer or server", "The vendor’s servers"],
  ["Platform fee", "None", "Usually a monthly plan"],
  ["Your contacts and chats", "In your own database", "In the vendor’s database"],
  ["Change how it works", "Edit the code", "Ask the vendor"],
  ["WhatsApp connection", "Official Cloud API", "Official API"],
  ["Servers, updates and backups", "You look after them", "The vendor does it"],
]

const FEATURES: { icon: IconName; title: string; text: string; doc: string }[] = [
  { icon: "campaigns", title: "Campaigns", text: "Send approved templates to an Excel or CSV list, now or later, with a report for each person.", doc: "send-a-campaign" },
  { icon: "inbox", title: "Inbox", text: "Read and answer WhatsApp chats live, with the 24-hour reply window shown.", doc: "inbox" },
  { icon: "flow", title: "Automation", text: "Build keyword flows with buttons, questions, media and templates.", doc: "automation" },
  { icon: "templates", title: "Templates", text: "Write templates, send them to Meta and keep their status in sync.", doc: "templates" },
  { icon: "contacts", title: "Contacts", text: "Import big lists, remove doubles and respect STOP replies.", doc: "contacts" },
  { icon: "code", title: "API and SDKs", text: "Work with contacts, campaigns and chats from Python, TypeScript, Go, PHP or Rust.", doc: "api" },
]

const STACK = ["Python", "FastAPI", "PostgreSQL", "RabbitMQ", "ClickHouse", "Redis", "Temporal", "React", "TypeScript", "Tailwind CSS"]

const card = "rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)] p-5 sm:p-6"
const h2 = "op-display m-0 text-[26px] leading-tight font-bold tracking-[-0.02em] sm:text-[34px]"
const lead = "m-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--op-muted)]"
const textLink = "font-semibold text-[var(--op-rust)] underline underline-offset-[3px]"
const chip = "rounded-full bg-[var(--op-card)] px-3 py-1.5 shadow-[0_0_0_1px_var(--op-line)]"

function Code({ children }: { children: string }) {
  return <pre tabIndex={0} className="m-0 overflow-x-auto rounded-2xl bg-[#1C1714] px-4 py-3.5 font-mono text-[13px] leading-[1.7] text-[#F5F0EC]"><code>{children}</code></pre>
}

function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl className="m-0 mt-3 flex flex-col">
      {rows.map(([k, v]) => (
        <div key={k} className="flex flex-col gap-0.5 border-b border-[var(--op-chip)] py-2.5 last:border-b-0">
          <dt className="font-mono text-[13px] break-words text-[var(--op-ink)]">{k}</dt>
          <dd className="m-0 text-[13px] text-[var(--op-muted)]">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Developers() {
  return (
    <SiteLayout>
      <section className="grid gap-3 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col justify-between gap-8 rounded-[24px] bg-[var(--op-panel)] p-6 sm:p-10 lg:col-span-7">
          <div className="flex flex-wrap gap-2 text-[12px] font-semibold text-[var(--op-ink-3)]">
            <span className={chip}>Apache 2.0</span>
            <span className={chip}>Self-hosted</span>
            <span className={chip}>Official WhatsApp Cloud API</span>
          </div>
          <div>
            <h1 className="op-display m-0 text-[36px] leading-[1.06] font-bold tracking-[-0.035em] text-balance min-[400px]:text-[42px] sm:text-[54px]">
              The open-source alternative to <span className="text-[#C2410C]">AiSensy, Wati and Interakt.</span>
            </h1>
            <p className="m-0 mt-5 max-w-lg text-[17px] leading-relaxed text-[var(--op-ink-3)]">
              Run WhatsApp campaigns, an inbox and automation on your own server. The code is free, and your data stays with you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className={sitePrimary}>View on GitHub</a>
            <a href="#run-locally" className={siteOutline}>Run it locally</a>
          </div>
        </div>
        <figure className="m-0 flex min-w-0 flex-col justify-center gap-3 rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)] p-4 sm:p-5 lg:col-span-5">
          <img src="/docs/campaigns-list.webp" alt="The OpenPing Campaigns page with totals, statuses and delivery results" width={1600} height={1000} className="h-auto w-full rounded-2xl border border-[var(--op-line)]" />
          <figcaption className="text-[13px] text-[var(--op-muted)]">WhatsApp campaigns in OpenPing. Every person has a delivery result.</figcaption>
        </figure>
      </section>

      <section id="run-locally" className="scroll-mt-24 rounded-[24px] bg-[var(--op-panel)] p-6 sm:p-10">
        <h2 className={h2}>Run OpenPing locally with Docker</h2>
        <p className={lead}>Six short steps, from nothing to a working app. On Windows, use a WSL 2 terminal.</p>
        <ol className="m-0 mt-6 grid list-none gap-3 p-0 lg:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`${card} flex min-w-0 flex-col gap-3`}>
              <div className="flex items-center gap-3">
                <span className="op-display flex size-8 flex-none items-center justify-center rounded-full bg-[#C2410C] text-[14px] font-semibold text-white">{i + 1}</span>
                <h3 className="m-0 text-[17px] font-semibold">{s.title}</h3>
              </div>
              <p className="m-0 text-[14px] leading-relaxed text-[var(--op-muted)]">{s.text}</p>
              <Code>{s.code}</Code>
            </li>
          ))}
        </ol>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          <div className={`${card} min-w-0`}>
            <h3 className="m-0 text-[17px] font-semibold">What to do next</h3>
            <p className="m-0 mt-2 text-[14px] leading-relaxed text-[var(--op-ink-3)]">
              <Link to={docPath("connect-whatsapp")} className={textLink}>Connect your WhatsApp number</Link>. Meta can send replies and delivery updates only to a public https address, so use a tunnel or a server for that part.
            </p>
            <p className="m-0 mt-3 text-[14px] leading-relaxed text-[var(--op-ink-3)]">
              To answer chats from the Inbox, set <code className="font-mono text-[13px]">INBOX_REPLIES_ENABLED=true</code> in <code className="font-mono text-[13px]">api/.env</code> and run <code className="font-mono text-[13px]">docker compose up -d</code>.
            </p>
          </div>
          <div className={`${card} min-w-0`}>
            <h3 className="m-0 text-[17px] font-semibold">Addresses on your computer</h3>
            <Rows rows={ADDRESSES} />
          </div>
          <div className={`${card} min-w-0`}>
            <h3 className="m-0 text-[17px] font-semibold">Useful commands</h3>
            <Rows rows={COMMANDS} />
          </div>
        </div>
        <p className="m-0 mt-4 text-[14px] leading-relaxed text-[var(--op-muted)]">
          This setup is for trying and developing. Before you put it on the internet, change the example passwords and add https. More in the <Link to={docPath("self-host")} className={textLink}>install guide</Link>.
        </p>
      </section>

      <section id="compare" className="scroll-mt-24 rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)] p-6 sm:p-10">
        <h2 className={h2}>OpenPing compared with hosted WhatsApp platforms</h2>
        <p className={lead}>AiSensy, Wati, Interakt, Gallabox and DoubleTick are services you rent. OpenPing is software you can own.</p>
        <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="text-[13px] text-[var(--op-muted)]">
                <th scope="col" className="py-3 pr-4 font-semibold"><span className="sr-only">What</span></th>
                <th scope="col" className="rounded-t-2xl bg-[var(--op-peach-2)] px-4 py-3 font-semibold text-[var(--op-rust)]">OpenPing open source</th>
                <th scope="col" className="px-4 py-3 font-semibold">Hosted platforms</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([what, us, them]) => (
                <tr key={what} className="border-t border-[var(--op-line)]">
                  <th scope="row" className="py-3 pr-4 font-semibold">{what}</th>
                  <td className="bg-[var(--op-peach-2)] px-4 py-3">{us}</td>
                  <td className="px-4 py-3 text-[var(--op-muted)]">{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 max-w-3xl text-[14px] leading-relaxed text-[var(--op-muted)]">
          A hosted service is the better choice if you do not want to run a server. Plans differ, so check each vendor’s site. The product names belong to their owners, and OpenPing is not connected with them.
        </p>
      </section>

      <section className="rounded-[24px] bg-[var(--op-panel)] p-6 sm:p-10">
        <h2 className={h2}>What you get for free</h2>
        <p className={lead}>All of this is in the open-source repository. See <Link to={docPath("editions")} className={textLink}>what the Enterprise Edition adds</Link>.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.title} to={docPath(f.doc)} className={`${card} flex flex-col gap-3 text-[var(--op-ink)] no-underline hover:border-[var(--op-line-3)]`}>
              <Glyph d={ICON[f.icon]} size={38} />
              <h3 className="m-0 text-[17px] font-semibold">{f.title}</h3>
              <p className="m-0 text-[14px] leading-relaxed text-[var(--op-muted)]">{f.text}</p>
            </Link>
          ))}
        </div>
        <h3 className="m-0 mt-8 text-[15px] font-semibold">Built with</h3>
        <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 text-[13px] font-semibold text-[var(--op-ink-3)]">
          {STACK.map((s) => <li key={s} className={chip}>{s}</li>)}
        </ul>
      </section>

      <section className="rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)] p-6 sm:p-10">
        <h2 className={h2}>Common questions</h2>
        <dl className="m-0 mt-6 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <dt className="text-[16px] font-semibold">{q}</dt>
              <dd className="m-0 mt-1.5 text-[15px] leading-relaxed text-[var(--op-muted)]">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="op-ember flex flex-col items-stretch gap-6 rounded-[24px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <h2 className={h2}>Help build it</h2>
          <p className="m-0 mt-2 max-w-xl text-[15px] leading-relaxed text-[#D6CCC6]">Star the repository, report a bug, or send a pull request. Small fixes are welcome too.</p>
        </div>
        <div className="flex flex-none flex-col gap-3 sm:flex-row">
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--op-card)] px-6 text-[15px] font-semibold text-[var(--op-ink)] no-underline">Open GitHub</a>
          <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-[15px] font-semibold text-white no-underline">How to contribute</a>
        </div>
      </section>
    </SiteLayout>
  )
}
