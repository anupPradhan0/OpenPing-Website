import { useNavigate } from "@tanstack/react-router"
import { useEffect, useRef, useState } from "react"

import { EnterpriseBadge, anchor, docPath } from "@/components/docs"
import { ICON } from "@/components/site-cards"
import type { Entry } from "@/lib/docs-index"

const ID = "docs-search"
const open = () => (document.getElementById(ID) as HTMLDialogElement | null)?.showModal()
const TRY = ["send a campaign", "import Excel", "template rejected", "reply to a customer", "daily limit"]

function Lens() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none"><path d={ICON.search} /></svg>
}

export function SearchButton({ className = "", big = false }: { className?: string; big?: boolean }) {
  return (
    <button type="button" onClick={open} className={`flex w-full cursor-pointer items-center gap-2.5 rounded-full border-0 bg-[var(--op-card)] text-left text-[var(--op-muted)] shadow-[0_0_0_1px_var(--op-line-3)] hover:text-[var(--op-ink)] ${big ? "min-h-14 px-5 text-[16px]" : "min-h-11 px-4 text-[14px]"} ${className}`}>
      <Lens />
      <span className="flex-1">{big ? "What do you want to do?" : "Search the docs"}</span>
      <kbd className="hidden rounded-md bg-[var(--op-chip)] px-1.5 py-0.5 font-mono text-[11px] sm:block">Ctrl K</kbd>
    </button>
  )
}

// A short piece of the text around the first match, with the matches marked.
function Snippet({ text, words }: { text: string; words: string[] }) {
  const low = text.toLowerCase()
  const at = Math.max(0, ...words.map((w) => low.indexOf(w)).filter((i) => i >= 0).slice(0, 1))
  const from = at < 50 ? 0 : text.indexOf(" ", at - 50) + 1
  const cut = `${from ? "…" : ""}${text.slice(from, from + 130)}${text.length > from + 130 ? "…" : ""}`
  const safe = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  // split() with a group puts every match at an odd position.
  return <>{cut.split(new RegExp(`(${safe.join("|")})`, "gi")).map((s, i) => (i % 2 ? <mark key={i} className="rounded bg-[var(--op-peach)] px-0.5 text-[#7C2D12]">{s}</mark> : s))}</>
}

export function DocsSearch() {
  const dialog = useRef<HTMLDialogElement>(null)
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [on, setOn] = useState(0)
  const [find, setFind] = useState<((q: string) => Entry[]) | null>(null)
  const results = find ? find(query) : []
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (!dialog.current?.open) open()
      }
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  }, [])

  function go(e: Entry) {
    dialog.current?.close()
    void navigate({ to: docPath(e.slug), hash: e.section ? anchor(e.section) : "" })
  }
  function type(q: string) {
    setQuery(q)
    setOn(0)
  }

  return (
    <dialog id={ID} ref={dialog} aria-label="Search the docs" onClick={(e) => e.target === dialog.current && dialog.current.close()} className="op-search">
      <div className="flex max-h-[min(640px,80dvh)] flex-col">
        <div className="flex items-center gap-3 border-b border-[var(--op-line)] px-5 text-[var(--op-muted)]">
          <Lens />
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="docs-results"
            aria-activedescendant={results[on] ? `docs-result-${on}` : undefined}
            aria-label="Search the docs"
            placeholder="Type a word, for example: template"
            value={query}
            onFocus={() => { if (!find) void import("@/lib/docs-index").then((m) => setFind(() => m.search)) }}
            onChange={(e) => type(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault()
                const to = Math.min(Math.max(on + (e.key === "ArrowDown" ? 1 : -1), 0), Math.max(results.length - 1, 0))
                setOn(to)
                document.getElementById(`docs-result-${to}`)?.scrollIntoView({ block: "nearest" })
              }
              if (e.key === "Enter" && results[on]) go(results[on])
            }}
            className="min-h-15 min-w-0 flex-1 border-0 bg-transparent text-[16px] text-[var(--op-ink)] outline-none placeholder:text-[var(--op-muted)]"
          />
          <button type="button" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-full border-0 bg-[var(--op-chip)] px-3 py-1.5 text-[12px] font-semibold text-[var(--op-ink)]">Close</button>
        </div>
        {!words.length ? (
          <div className="p-5">
            <p className="m-0 text-[13px] font-semibold text-[var(--op-muted)]">Try one of these</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TRY.map((t) => <button key={t} type="button" onClick={() => type(t)} className="cursor-pointer rounded-full border-0 bg-[var(--op-peach-2)] px-3 py-1.5 text-[14px] font-semibold text-[var(--op-rust)]">{t}</button>)}
            </div>
          </div>
        ) : find && !results.length ? (
          <p role="status" className="m-0 p-5 text-[15px] text-[var(--op-ink-3)]">Nothing found for “{query}”. Try one simple word, such as <strong>contacts</strong> or <strong>template</strong>.</p>
        ) : (
          <ul id="docs-results" role="listbox" aria-label="Results" className="m-0 flex list-none flex-col gap-1 overflow-y-auto p-2">
            {results.map((r, i) => (
              <li key={`${r.slug}-${r.section}`} id={`docs-result-${i}`} role="option" aria-selected={i === on} onMouseMove={() => setOn(i)} onClick={() => go(r)} className={`cursor-pointer rounded-2xl px-4 py-3 ${i === on ? "bg-[var(--op-peach-2)]" : ""}`}>
                <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold">{r.section || r.page} {r.ee && <EnterpriseBadge />}</span>
                {r.section && <span className="block text-[13px] text-[var(--op-rust)]">{r.page}</span>}
                <span className="mt-0.5 block text-[14px] leading-relaxed text-[var(--op-muted)]"><Snippet text={r.text} words={words} /></span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  )
}
