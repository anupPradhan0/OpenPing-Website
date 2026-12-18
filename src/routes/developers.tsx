import { createFileRoute } from "@tanstack/react-router"

import { LOGIN_URL, seo } from "@/lib/seo"
import { SiteLayout, sitePrimary } from "@/components/site"
import { Glyph, ICON, type IconName } from "@/components/site-cards"

export const Route = createFileRoute("/developers")({
  ssr: true,
  head: () =>
    seo({
      path: "/developers",
      title: "Connect WhatsApp to OpenPing · Setup guide",
      description:
        "Connect your WhatsApp Business number, configure Meta webhooks, and sync approved templates in OpenPing.",
    }),
  component: Developers,
})

const STEPS: { icon: IconName; title: string; note: string }[] = [
  { icon: "users", title: "Sign in", note: "Open your OpenPing workspace. If your provider manages WhatsApp for you, they connect your number." },
  { icon: "key", title: "Add your number", note: "If you manage the connection, enter your Meta credentials in onboarding or WhatsApp accounts." },
  { icon: "globe", title: "Set up the webhook", note: "Copy the callback URL and verify token OpenPing gives you into your Meta app’s webhook settings." },
  { icon: "templates", title: "Sync templates", note: "Open Templates and choose Sync with Meta to import templates from your connected account." },
]

const CREDENTIALS = [
  ["System user access token", "Use the WhatsApp permissions shown below."],
  ["WhatsApp Business Account ID", "Find it in the WhatsApp API Setup screen in Meta."],
  ["Phone number ID", "Use the ID for the number you want to connect."],
  ["App secret", "Find it in your Meta app’s basic settings."],
]

const PERMISSIONS = [
  ["whatsapp_business_management", "Manage WhatsApp Business Account resources such as message templates."],
  ["whatsapp_business_messaging", "Send WhatsApp messages through the Cloud API."],
]

const TOOLS: { icon: IconName; name: string; job: string }[] = [
  { icon: "campaigns", name: "Campaigns", job: "Send approved templates and track delivery" },
  { icon: "inbox", name: "Shared inbox", job: "Follow conversations and status updates" },
  { icon: "templates", name: "Templates", job: "Create, submit and sync templates" },
  { icon: "flow", name: "Automation", job: "Respond when messages match a keyword" },
]

const WEBHOOK_FIELDS = [
  "messages",
  "user_preferences",
  "message_template_status_update",
  "message_template_quality_update",
  "message_template_components_update",
  "template_category_update",
]

const card = "rounded-[24px] border border-[var(--op-line)] bg-[var(--op-card)] p-5 sm:p-6"
const h2 = "op-display m-0 text-[24px] leading-tight font-semibold tracking-[-0.02em]"

function ConnectionChecklist() {
  return (
    <div className="op-ember flex flex-col overflow-hidden rounded-[24px] lg:col-span-6">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
        <span className="size-3 rounded-full bg-[#FF7A6E]" />
        <span className="size-3 rounded-full bg-[#F5C454]" />
        <span className="size-3 rounded-full bg-[#4ADE80]" />
        <span className="ml-2 font-mono text-[12px] text-[#D6CCC6]">Meta connection checklist</span>
      </div>
      <dl className="m-0 flex-1 px-5 py-5 font-mono text-[13px] leading-[1.9] text-[#F5F0EC] sm:text-[14px]">
        {CREDENTIALS.map(([label, hint]) => (
          <div key={label} className="mb-3 last:mb-0">
            <dt className="text-[#FFB27A]">{label}</dt>
            <dd className="m-0">{hint}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Box({ icon, name, sub, tone = "white" }: { icon: IconName; name: string; sub: string; tone?: "white" | "flame" | "dark" }) {
  const bg = tone === "flame" ? "op-flame text-white" : tone === "dark" ? "bg-[var(--op-solid)] text-white" : "bg-[var(--op-panel)] text-[var(--op-ink)]"
  return (
    <div className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 ${bg}`}>
      <Glyph d={ICON[icon]} tone={tone === "white" ? "peach" : "white"} size={34} />
      <span className="min-w-0">
        <span className="block text-[14px] font-semibold">{name}</span>
        <span className={`block text-[12px] ${tone === "white" ? "text-[var(--op-muted)]" : "text-white/75"}`}>{sub}</span>
      </span>
    </div>
  )
}

function Down() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  )
}

function Developers() {
  return (
    <SiteLayout>
      <section className="grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 rounded-[24px] bg-[var(--op-panel)] p-6 sm:p-10 lg:col-span-6">
          <span className="w-fit rounded-2xl bg-[var(--op-card)] px-3 py-1.5 text-[12px] font-semibold text-[var(--op-ink-3)] shadow-[0_0_0_1px_var(--op-line)] sm:rounded-full">WhatsApp setup</span>
          <div>
            <h1 className="op-display m-0 text-[40px] leading-[1.04] font-bold tracking-[-0.035em] text-balance min-[400px]:text-[46px] sm:text-[58px]">
              Connect your <span className="text-[#C2410C]">WhatsApp Business number.</span>
            </h1>
            <p className="m-0 mt-5 max-w-lg text-[17px] leading-relaxed text-[var(--op-ink-3)]">
              Connect a number through Meta’s Cloud API to send campaigns, track delivery and receive customer messages in OpenPing.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[12px] font-semibold">
            <span className="rounded-full bg-[var(--op-card)] px-3 py-1.5 shadow-[0_0_0_1px_var(--op-line)]">WhatsApp Business Account</span>
            <span className="rounded-full bg-[var(--op-card)] px-3 py-1.5 shadow-[0_0_0_1px_var(--op-line)]">Meta Cloud API</span>
          </div>
        </div>
        <ConnectionChecklist />
      </section>

      <section aria-label="Setup steps" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <div key={s.title} className={`${card} flex min-w-0 flex-col gap-3`}>
            <span className="flex items-center justify-between">
              <Glyph d={ICON[s.icon]} size={38} />
              <span className={`op-display flex size-9 items-center justify-center rounded-full text-[15px] font-semibold text-white ${i === 3 ? "bg-[#C2410C]" : "bg-[var(--op-solid)]"}`}>{i + 1}</span>
            </span>
            <h2 className="m-0 text-[17px] font-semibold">{s.title}</h2>
            <p className="m-0 text-[14px] leading-relaxed text-[var(--op-muted)]">{s.note}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-3 lg:grid-cols-12">
        <div className={`${card} flex flex-col gap-5 lg:col-span-7`}>
          <div>
            <h2 className={h2}>From Meta to OpenPing</h2>
            <p className="m-0 mt-1.5 text-[14px] text-[var(--op-muted)]">Your connected number brings these tools into your workspace.</p>
          </div>
          <div className="grid gap-2">
            <div className="grid gap-2 sm:grid-cols-2">
              <Box icon="globe" name="Meta Cloud API" sub="Sends messages, posts webhooks" tone="dark" />
              <Box icon="phone" name="WhatsApp Business number" sub="The number your customers see" />
            </div>
            <Down />
            <Box icon="code" name="OpenPing workspace" sub="Switch between numbers you can access" tone="flame" />
            <Down />
            <div className="grid gap-2 sm:grid-cols-2">
              {TOOLS.map((s) => <Box key={s.name} icon={s.icon} name={s.name} sub={s.job} />)}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-5">
          <div className={`${card} flex flex-col gap-3`}>
            <h2 className={h2}>Access token permissions</h2>
            <ul className="m-0 flex list-none flex-col p-0">
              {PERMISSIONS.map(([k, v]) => (
                <li key={k} className="flex items-center justify-between gap-3 border-b border-[var(--op-chip)] py-2.5 text-[14px] last:border-b-0">
                  <span className="font-semibold">{k}</span>
                  <code className="rounded-lg bg-[var(--op-peach-2)] px-2 py-1 font-mono text-[12px] text-[var(--op-rust)]">{v}</code>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${card} flex flex-1 flex-col gap-3`}>
            <span className="flex items-center gap-3">
              <Glyph d={ICON.shield} size={38} />
              <h2 className={h2}>Receiving messages</h2>
            </span>
            <p className="m-0 text-[14px] leading-relaxed text-[var(--op-muted)]">
              In your Meta app’s WhatsApp configuration, use the callback URL and verify token shown in OpenPing.
              Subscribe to these webhook fields for incoming messages, delivery updates, opt-outs and template changes.
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {WEBHOOK_FIELDS.map((f) => (
                <li key={f} className="rounded-lg bg-[var(--op-peach-2)] px-2 py-1 font-mono text-[11px] text-[var(--op-rust)]">{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-3 lg:grid-cols-12">
        <div className={`${card} flex flex-col gap-4 lg:col-span-7`}>
          <span className="flex items-center gap-3">
            <Glyph d={ICON.settings} size={38} />
            <h2 className={h2}>Check your connection</h2>
          </span>
          <dl className="m-0 grid gap-2 sm:grid-cols-2">
            {[
              ["WhatsApp accounts", "Check that the number you want to use is connected."],
              ["Number picker", "Select the number you want to work with."],
              ["Templates", "Sync and check the review status of your templates."],
              ["Inbox", "Check that an incoming test message appears."],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-[var(--op-panel)] p-3.5">
                <dt className="text-[12px] font-semibold text-[var(--op-ink)]">{k}</dt>
                <dd className="m-0 mt-1 text-[13px] text-[var(--op-muted)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-3 lg:col-span-5">
          {[
            { icon: "users" as IconName, title: "Team permissions", text: "Workspace admins can use custom roles to control tool access and limit which WhatsApp numbers team members can use." },
            { icon: "globe" as IconName, title: "Provider-managed numbers", text: "For provider-managed workspaces, your reseller connects the number. You can view the connection in your workspace." },
          ].map((x) => (
            <div key={x.title} className="op-ember flex flex-col gap-3 rounded-[24px] p-5 sm:p-6">
              <span className="flex items-center justify-between">
                <Glyph d={ICON[x.icon]} tone="dark" size={38} />
              </span>
              <h2 className="op-display m-0 text-[22px] font-semibold tracking-[-0.02em]">{x.title}</h2>
              <p className="m-0 text-[14px] leading-relaxed text-[#D6CCC6]">{x.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-stretch gap-5 rounded-[24px] bg-[var(--op-panel)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="op-display m-0 text-[26px] leading-tight font-bold tracking-[-0.02em]">Ready to open your workspace?</h2>
          <p className="m-0 mt-1.5 text-[14px] text-[var(--op-muted)]">Sign in to see your WhatsApp connection and workspace tools.</p>
        </div>
        <a href={LOGIN_URL} className={`${sitePrimary} flex-none`}>Sign in</a>
      </section>
    </SiteLayout>
  )
}
