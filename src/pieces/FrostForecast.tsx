import { useState } from "react"
import { CloudSun, MapPin } from "lucide-react"

const defaultLabels = { city: "Kyoto", sky: "Partly cloudy", units: "Switch temperature unit" }

export default function FrostForecast({
  labels = defaultLabels,
}: { labels?: typeof defaultLabels } = {}) {
  const [fahrenheit, toggle] = useState(false)
  return (
    <div className="fg-frostforecast">
      <button aria-label={labels.units} onClick={() => toggle(!fahrenheit)}>
        <span>
          <MapPin size={15} /> {labels.city}
        </span>
        <CloudSun size={45} strokeWidth={1.35} />
        <strong>{fahrenheit ? "75°F" : "24°C"}</strong>
        <small>{labels.sky}</small>
      </button>
      <style>{`
.fg-frostforecast {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { color:white; background:linear-gradient(120deg,#ffffff36,#ffffff0d); border:1px solid #ffffff69; border-radius:26px; box-shadow:0 10px 34px #45193630; backdrop-filter:blur(18px); padding:22px; width:215px; display:grid; grid-template-columns:1fr auto; align-items:center; text-align:left; text-shadow:0 1px 5px #30163255 }
  & span { display:flex; align-items:center; gap:5px; grid-column:1/-1; margin-bottom:8px }
  & strong { grid-area:2/1; font-size:48px; font-weight:450; letter-spacing:-3px }
  & small { grid-column:1/-1; font-size:13px }
  & button:hover svg { transform:scale(1.1) }
  & svg { transition:calc(.3s / var(--fg-rate,1)) }
}
@media(prefers-reduced-motion:reduce){ .fg-frostforecast * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
