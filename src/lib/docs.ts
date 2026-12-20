import type { IconName } from "@/components/site-cards"

import { seo } from "./seo"

// Every page under /docs, in reading order. The sidebar, the sitemap and the prerender list read this.
// `ee` marks a page about something only the Enterprise Edition has.
export type DocPage = { slug: string; nav: string; title: string; text: string; ee?: boolean }

export const DOCS: { group: string; icon: IconName; pages: DocPage[] }[] = [
  {
    group: "Start here",
    icon: "bolt",
    pages: [
      { slug: "first-campaign", nav: "Your first campaign", title: "Your first campaign, from zero", text: "The whole way in seven steps. Start here if you are new." },
      { slug: "connect-whatsapp", nav: "Connect WhatsApp", title: "Connect your WhatsApp number", text: "Link your own WhatsApp Business number, so messages go out from your business." },
      { slug: "overview", nav: "Overview page", title: "The Overview page", text: "Your first page after sign-in: what was sent, what is next, and who waits for an answer." },
      { slug: "editions", nav: "Compare editions", title: "Open source or Enterprise Edition?", text: "What both editions have, and what only the Enterprise Edition has." },
      { slug: "self-host", nav: "Install it yourself", title: "Install the open-source edition", text: "Run OpenPing on your own computer or server." },
    ],
  },
  {
    group: "Campaigns",
    icon: "campaigns",
    pages: [
      { slug: "what-is-a-campaign", nav: "What is a campaign", title: "What is a WhatsApp campaign?", text: "One message, sent to many people on WhatsApp, with a report of who got it and who read it." },
      { slug: "send-a-campaign", nav: "Send a campaign", title: "Send a campaign", text: "Choose the people, pick a template, test it, and send now or later." },
      { slug: "campaign-report", nav: "Read the report", title: "Read the campaign report", text: "See who got the message, who read it, who did not, and why." },
      { slug: "sending-limits", nav: "Sending limits", title: "Sending limits and failed messages", text: "How many people you can message in a day, and why some messages do not arrive." },
      { slug: "retarget", nav: "Retarget failed people", title: "Retarget failed people", text: "Send a campaign again, only to the people it did not reach.", ee: true },
    ],
  },
  {
    group: "Contacts and CRM",
    icon: "contacts",
    pages: [
      { slug: "contacts", nav: "Contacts", title: "Contacts", text: "Everyone you can message, in one list." },
      { slug: "import-contacts", nav: "Import contacts", title: "Import contacts from Excel or CSV", text: "Bring a whole list into OpenPing in one go." },
      { slug: "opt-outs", nav: "Opt-outs", title: "Opt-outs and consent", text: "How people stop your campaigns, and how OpenPing respects it." },
      { slug: "contact-fields", nav: "Contact fields", title: "Contact fields", text: "Keep your own details on every contact, such as plan, city or birthday.", ee: true },
      { slug: "pipelines", nav: "CRM pipelines", title: "CRM pipelines", text: "Follow each lead from first hello to a result, on a board.", ee: true },
    ],
  },
  {
    group: "Templates",
    icon: "templates",
    pages: [
      { slug: "templates", nav: "Templates", title: "Message templates", text: "Messages that Meta has approved, so you can send them at any time." },
      { slug: "create-a-template", nav: "Create a template", title: "Create a template", text: "Write a message and send it to Meta for approval." },
    ],
  },
  {
    group: "Inbox",
    icon: "inbox",
    pages: [
      { slug: "inbox", nav: "Inbox", title: "The shared inbox", text: "Read and answer every WhatsApp chat in one place." },
    ],
  },
  {
    group: "Automation",
    icon: "flow",
    pages: [
      { slug: "automation", nav: "Build a flow", title: "Build your first automation", text: "A flow answers people for you when they write a certain word." },
      { slug: "automation-triggers", nav: "What starts a flow", title: "What starts a flow", text: "Choose the words or the event that make a flow run." },
      { slug: "automation-steps", nav: "All the steps", title: "All the automation steps", text: "What each step sends, and when you can use it." },
      { slug: "automation-replies", nav: "Answers, pauses, names", title: "Wait for answers and use them", text: "Send people down different paths, wait, and use their name or answer." },
      { slug: "campaign-replies", nav: "Campaign replies to leads", title: "Turn campaign replies into leads", text: "Answer everyone who replies to a campaign, and put them on your sales board.", ee: true },
    ],
  },
  {
    group: "Account",
    icon: "settings",
    pages: [
      { slug: "settings", nav: "Settings", title: "Settings", text: "Your profile, your password, your business details and your connection." },
    ],
  },
  {
    group: "Developers",
    icon: "code",
    pages: [
      { slug: "api", nav: "API and SDKs", title: "Use OpenPing from your own code", text: "Make a token, save two values, and pick your language." },
      { slug: "integrate", nav: "Add it to your app", title: "Add OpenPing to your app", text: "How your app and OpenPing work together, what to save, and what you cannot do yet." },
      { slug: "sdk-python", nav: "Python", title: "Python SDK", text: "Install it, send a message, run a campaign and answer chats from Python." },
      { slug: "sdk-typescript", nav: "TypeScript", title: "TypeScript and JavaScript SDK", text: "Install it, send a message, run a campaign and answer chats from Node.js." },
      { slug: "sdk-go", nav: "Go", title: "Go SDK", text: "Install it, send a message, run a campaign and answer chats from Go." },
      { slug: "sdk-php", nav: "PHP", title: "PHP SDK", text: "Install it, send a message, run a campaign and answer chats from PHP." },
      { slug: "sdk-rust", nav: "Rust", title: "Rust SDK", text: "Install it, send a message, run a campaign and answer chats from Rust." },
      { slug: "api-fields", nav: "Every field", title: "API fields", text: "What to send, what you get back, and the limits for files and lists." },
      { slug: "api-reference", nav: "Every method", title: "API reference", text: "Every method in the SDKs, with its path, the states and the errors." },
    ],
  },
  {
    group: "Teams and billing",
    icon: "users",
    pages: [
      { slug: "team", nav: "Team and roles", title: "Team and roles", text: "Add people, and choose what each of them can see and do.", ee: true },
      { slug: "whatsapp-accounts", nav: "WhatsApp accounts", title: "Use more than one WhatsApp number", text: "Connect all your numbers, and see if each one works.", ee: true },
      { slug: "billing", nav: "Billing", title: "Billing", text: "See what your WhatsApp messages cost, by type.", ee: true },
    ],
  },
  {
    group: "Resellers",
    icon: "layers",
    pages: [
      { slug: "resellers", nav: "Manage clients", title: "Resellers: manage your clients", text: "Give each client their own workspace, and follow how they are doing.", ee: true },
      { slug: "white-label", nav: "Your own brand", title: "Your own brand and domain", text: "Your clients see your name and logo, on your web address.", ee: true },
    ],
  },
  {
    group: "Help",
    icon: "search",
    pages: [
      { slug: "fix-a-problem", nav: "Fix a problem", title: "Fix a problem", text: "Something does not work? Find it here, and see what to do." },
      { slug: "words", nav: "What words mean", title: "What the words mean", text: "Template, webhook, token and other words, in plain English." },
    ],
  },
]

export const docPages = () => DOCS.flatMap((g) => g.pages)

// Head tags for one docs page.
export function docHead(slug: string) {
  const page = docPages().find((p) => p.slug === slug)!
  return seo({ path: `/docs/${slug}`, title: `${page.title} | OpenPing docs`, description: page.text })
}
