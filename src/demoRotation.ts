import { scrollDelay } from "./previewPool"
import { useEffect, useSyncExternalStore } from "react"
import { demoLanguages, shuffleDemos, type DemoLocale } from "./demoLanguages"

export const initialDemos = shuffleDemos()

type Choice = { lang: DemoLocale; auto: boolean }
const choices = new Map<string, Choice>()
for (const [id, lang] of Object.entries(initialDemos)) {
  if (lang) choices.set(id, { lang, auto: true })
}

// Only the localized previews and their badges need to subscribe to the clock.
const listeners = new Set<() => void>()
function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}
const ignore = () => () => {}
export function useDemo(id?: string) {
  return useSyncExternalStore(id && choices.has(id) ? subscribe : ignore, () =>
    id ? choices.get(id) : undefined,
  )
}

export function chooseDemo(id: string, value: DemoLocale | "auto") {
  const current = choices.get(id)
  if (!current) return
  choices.set(id, { lang: value === "auto" ? current.lang : value, auto: value === "auto" })
  listeners.forEach((notify) => notify())
}

const languages = Object.keys(demoLanguages) as DemoLocale[]
function rotate() {
  if (document.hidden || document.querySelector("dialog[open]")) return
  const focused = document.activeElement
  const typing = focused?.matches("input, textarea, [contenteditable]") && focused.closest(".demo")
  const editing = typing ? typing.closest<HTMLElement>("[data-piece]")?.dataset.piece : undefined
  if (typing && !editing) return // Standalone piece page.
  const next = shuffleDemos()
  for (const [id, current] of choices) {
    if (!current.auto || id === editing) continue
    let lang = next[id]!
    if (lang === current.lang) {
      const others = languages.filter((locale) => locale !== current.lang)
      lang = others[Math.floor(Math.random() * others.length)]
    }
    choices.set(id, { lang, auto: true })
  }
  listeners.forEach((notify) => notify())
}

export function useDemoRotation(paused: boolean) {
  useEffect(() => {
    if (paused) return
    // Keep wheel events cheap. Only defer a language tick that would otherwise
    // change text, rasterize canvases and lift the lettering during a scroll.
    let pending = 0
    function tick() {
      const remaining = scrollDelay()
      if (remaining > 0) {
        pending = window.setTimeout(tick, remaining)
        return
      }
      rotate()
      pending = window.setTimeout(tick, 3000)
    }
    pending = window.setTimeout(tick, 3000)
    return () => {
      window.clearTimeout(pending)
    }
  }, [paused])
}
