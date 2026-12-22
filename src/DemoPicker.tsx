import { Languages } from "lucide-react"
import { demoLanguages, type DemoLocale } from "./demoLanguages"

const codes = { en: "EN", vi: "VI", ja: "JA", ko: "KO", "zh-Hans": "简", "zh-Hant": "繁" }

export function DemoPicker({
  value,
  change,
  vi,
  card,
}: {
  value: DemoLocale
  change: (next: DemoLocale) => void
  vi: boolean
  card?: string
}) {
  const label = vi ? "Ngôn ngữ mẫu" : "Demo language"
  return (
    <label
      className={card ? "demoBadge" : "demoPicker"}
      title={label + " · " + demoLanguages[value]}
    >
      <Languages aria-hidden="true" size={card ? 14 : 16} />
      {card && (
        <span aria-hidden="true" lang={value}>
          {codes[value]}
        </span>
      )}
      <select
        value={value}
        aria-label={card ? label + " · " + card : label}
        onChange={(event) => change(event.currentTarget.value as DemoLocale)}
      >
        {Object.entries(demoLanguages).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
}
