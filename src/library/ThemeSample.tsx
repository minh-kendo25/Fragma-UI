import { useState } from "react"
export function ThemeSample() {
  const [week, set] = useState(0)
  const values = week ? [74, 66, 82, 45, 62, 79, 69] : [35, 54, 45, 78, 66, 95, 72]
  return (
    <div className="fr-report">
      <div>
        <strong>Overview</strong>
        <button type="button" onClick={() => set(1 - week)}>
          {week ? "← 01 – 07" : "08 – 14 →"}
        </button>
      </div>
      <small>Site visits</small>
      <b>{week ? "24,836" : "18,204"}</b>
      <div aria-hidden="true">
        {values.map((n, i) => (
          <i
            key={i}
            style={{
              height: n + "%",
              background: n === Math.max(...values) ? "var(--fr-accent)" : undefined,
            }}
          />
        ))}
      </div>
    </div>
  )
}
