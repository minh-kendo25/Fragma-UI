import { translator, type Language } from "./siteText"
import { Languages } from "lucide-react"
import { demoLanguages, type DemoLocale } from "./demoLanguages"

const codes = { en: "EN", vi: "VI", ja: "JA", ko: "KO", "zh-Hans": "简", "zh-Hant": "繁" }

export function DemoPicker({
  value,
  change,
  lang,
  card,
  automatic,
  resume,
}: {
  value: DemoLocale
  change: (next: DemoLocale) => void
  lang: Language
  card?: string
  automatic?: boolean
  resume?: () => void
}) {
  const t = translator(lang)
  const label = t("Demo language")
  const autoLabel = t("Auto · 3 seconds")
  return (
    <label
      className={card ? "demoBadge" : "demoPicker"}
      title={label + " · " + demoLanguages[value] + (automatic ? " · " + autoLabel : "")}
    >
      <Languages aria-hidden="true" size={card ? 14 : 16} />
      {card && (
        <span aria-hidden="true" lang={value}>
          {codes[value]}
        </span>
      )}
      <select
        value={automatic ? "auto" : value}
        aria-description={automatic ? demoLanguages[value] : undefined}
        aria-label={card ? label + " · " + card : label}
        onChange={(event) => {
          const next = event.currentTarget.value
          if (next === "auto") resume?.()
          else change(next as DemoLocale)
        }}
      >
        {resume && <option value="auto">{autoLabel}</option>}
        {Object.entries(demoLanguages).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
}
