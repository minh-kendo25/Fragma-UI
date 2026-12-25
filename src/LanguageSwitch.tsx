import { useEffect, useRef, useState, type KeyboardEvent, type CSSProperties } from "react"
import { Languages, Check } from "lucide-react"
import { demoLanguages } from "./demoLanguages"
import { translator, type Language } from "./siteText"
import "./language.css"

const labels = {
  en: ["EN", "ENG"],
  vi: ["VI", "VIE"],
  ja: ["JA", "日本語"],
  ko: ["KO", "한국어"],
  "zh-Hans": ["简", "简体中文"],
  "zh-Hant": ["繁", "繁體中文"],
} as const
const locales = Object.keys(labels) as Language[]

export function LanguageSwitch({
  lang,
  change,
}: {
  lang: Language
  change: (language: Language) => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, show] = useState(false)
  const [target, fly] = useState<Language | null>(null)
  const label = translator(lang)("Site language")
  function focusItem(index: number) {
    const items = root.current?.querySelectorAll<HTMLButtonElement>("[data-site-lang]")
    items?.[(index + locales.length) % locales.length]?.focus()
  }
  useEffect(() => {
    if (!open) return
    focusItem(locales.indexOf(lang))
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) show(false)
    }
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [open, lang])

  useEffect(() => {
    if (!target) return
    // Change the underlying page while the backdrop is fully opaque.
    const swap = window.setTimeout(() => change(target), 460)
    const end = window.setTimeout(() => fly(null), 940)
    return () => {
      clearTimeout(swap)
      clearTimeout(end)
    }
  }, [target, change])

  function select(next: Language) {
    show(false)
    trigger.current?.focus()
    if (next === lang) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) change(next)
    else fly(next)
  }
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (target) return
    if (e.key === "Escape" && open) {
      e.preventDefault()
      show(false)
      trigger.current?.focus()
      return
    }
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return
    e.preventDefault()
    if (!open) return show(true)
    const index = locales.indexOf((e.target as HTMLElement).dataset.siteLang as Language)
    focusItem(
      e.key === "Home" ? 0 : e.key === "End" ? -1 : index + (e.key === "ArrowDown" ? 1 : -1),
    )
  }
  return (
    <>
      <div
        ref={root}
        className="locale"
        onKeyDown={onKey}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) show(false)
        }}
      >
        <button
          ref={trigger}
          className="localeTrigger"
          aria-label={label + " · " + demoLanguages[lang]}
          title={label}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-disabled={!!target}
          onClick={() => {
            if (!target) show(!open)
          }}
        >
          <Languages />
          {labels[lang][0]}
        </button>
        {open && (
          <div className="localeMenu" role="menu" aria-label={label}>
            {locales.map((code) => (
              <button
                key={code}
                data-site-lang={code}
                role="menuitemradio"
                tabIndex={-1}
                aria-checked={code === lang}
                lang={code}
                onClick={() => select(code)}
              >
                <small aria-hidden="true">{labels[code][0]}</small>
                {demoLanguages[code]}
                {code === lang && <Check aria-hidden="true" />}
              </button>
            ))}
          </div>
        )}
      </div>
      {target && <LocaleFlight target={target} />}
    </>
  )
}

export function LocaleFlight({ target }: { target?: Language }) {
  const word = target ? labels[target][1] : "Developer"
  return (
    <div className="localeFlight" aria-hidden="true" lang={target ?? "en"}>
      <div className="localeRays" />
      <div className="localeOrbit" />
      <div
        className="localeWord"
        data-developer={!target}
        data-latin={!target || target === "en" || target === "vi"}
        data-long={word.length > 3}
      >
        {!target && (
          <span style={{ "--i": 0 } as CSSProperties}>
            <img src="/mark.svg" alt="" />
          </span>
        )}
        {Array.from(word, (letter, i) => (
          <span key={i} style={{ "--i": target ? i : (i + 1) / 3 } as CSSProperties}>
            {letter}
          </span>
        ))}
      </div>
    </div>
  )
}
