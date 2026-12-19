import { docPages } from "./docs"
import { SHOTS } from "./shots"

// What docs search looks through: one entry for each section, read from the page files themselves,
// so it can't go out of date. Loaded only when someone searches.

export type Entry = { slug: string; page: string; section: string; text: string; ee: boolean }

const FILES = import.meta.glob<string>("../routes/docs/*.tsx", { query: "?raw", import: "default", eager: true })

const plain = (jsx: string) =>
  jsx
    .replace(/<Shot name="([^"]+)" \/>/g, (_, n: string) => ` ${SHOTS[n].alt} ${SHOTS[n].marks.map((m) => `${m[4] ?? ""} ${m[5] ?? ""}`).join(" ")} `)
    .replace(/<Step title="([^"]+)">/g, " $1. ")
    .replace(/<\/?(strong|code|a|D)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\{["`]|["`]\}/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()

export const ENTRIES: Entry[] = docPages().flatMap((p) => {
  const body = FILES[`../routes/docs/${p.slug}.tsx`].split(`<Doc slug="${p.slug}">`)[1].split("</Doc>")[0]
  const [intro, ...sections] = body.split('<Section title="')
  const at = { slug: p.slug, page: p.title, ee: !!p.ee }
  return [
    { ...at, section: "", text: `${p.text} ${plain(intro)}` },
    ...sections.map((s) => ({ ...at, section: s.slice(0, s.indexOf('"')), text: plain(s.slice(s.indexOf(">") + 1)) })),
  ]
})

// Other words people use for the same thing.
const SAME: Record<string, string> = {
  broadcast: "campaign", bulk: "campaign", blast: "campaign", bot: "automation", chatbot: "automation", autoreply: "automation",
  invoice: "billing", cost: "price", unsubscribe: "opt", block: "opt", employee: "team", staff: "team", lead: "pipeline",
  csv: "file", spreadsheet: "excel", login: "sign", error: "problem", broken: "problem", reply: "answer",
}

export function search(query: string): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const score = (e: Entry) => {
    // A heading that is exactly what they typed comes first.
    let total = (e.section || e.page).toLowerCase() === query.trim().toLowerCase() ? 100 : 0
    for (const w of words) {
      const hit = (s: string) => s.toLowerCase().includes(w) || (!!SAME[w] && s.toLowerCase().includes(SAME[w]))
      const points = (hit(e.page) ? 6 : 0) + (hit(e.section) ? 8 : 0) + (hit(e.text) ? 2 : 0)
      if (!points) return 0
      total += points
    }
    return total
  }
  return ENTRIES.map((e) => [score(e), e] as const).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, 12).map(([, e]) => e)
}
