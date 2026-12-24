import { useState } from "react"
import { Sun, Contrast, Droplets, Eye, RotateCcw } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function IrisRail({ bend }: { bend?: number } = {}) {
  const [values, update] = useState([107, 130, 110]),
    [index, pick] = useState(1),
    [raw, compare] = useState(false)
  const names = ["Exposure", "Saturation", "Contrast"]

  return (
    <div className="fg-irisrail">
      <img
        alt="Lake in the mountains"
        style={{
          filter: raw
            ? "none"
            : "brightness(" +
              values[0] +
              "%) saturate(" +
              values[1] +
              "%) contrast(" +
              values[2] +
              "%)",
        }}
        src="/images/1470770841072-f978cf4d019e.webp"
      />
      <nav
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return
          const items = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
          )
          const i = items.indexOf(e.target as HTMLButtonElement)
          if (i < 0) return
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? items.length - 1
                : e.key === "ArrowDown"
                  ? (i + 1) % items.length
                  : e.key === "ArrowUp"
                    ? (i + items.length - 1) % items.length
                    : -1
          if (next < 0) return
          e.preventDefault()
          items[next].focus()
        }}
        aria-label="Photo tools"
      >
        <Optic power={bend} tint="#0e151b77" blur={4} />
        {[Sun, Droplets, Contrast].map((Icon, i) => (
          <button
            type="button"
            aria-label={names[i]}
            key={i}
            aria-pressed={index === i}
            onClick={() => {
              pick(i)
              compare(false)
            }}
          >
            <Icon size={19} />
          </button>
        ))}
      </nav>
      <aside>
        <Optic power={bend} tint="#10131991" />
        <button
          type="button"
          aria-pressed={raw}
          aria-label="Original image"
          onClick={() => compare(!raw)}
        >
          <Eye size={18} />
        </button>
        <button
          type="button"
          aria-label="Reset adjustments"
          onClick={() => {
            update([100, 100, 100])
            compare(false)
          }}
        >
          <RotateCcw size={17} />
        </button>
      </aside>
      <label>
        <Optic power={bend} tint="#101319ab" blur={8} />
        <span>{raw ? "Original" : names[index] + "  " + values[index] + "%"}</span>
        <input
          type="range"
          aria-label="Adjustment"
          min={0}
          max={200}
          value={values[index]}
          onChange={(e) => {
            update(values.map((v, i) => (i === index ? Number(e.target.value) : v)))
            compare(false)
          }}
        />
      </label>

      <style>{`
.fg-irisrail{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 var(--fg-sans, "Inter Variable",system-ui,sans-serif);color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#22343a;
& img{position:absolute;width:100%;height:100%;object-fit:cover;transition:filter calc(.21s / var(--fg-rate,1))}
& nav,& aside,& label{position:absolute;isolation:isolate;display:flex;padding:5px;border-radius:40px}
& nav{left:6%;flex-direction:column;gap:5px}
& button{width:40px;height:40px;border-radius:50%;transition:background .3s}
& button[aria-pressed=true]{color:#12241a;background:#e4ffb8}
& aside{right:14%;top:14%;padding:2px}
& label{bottom:14%;right:12%;width:min(57cqw,350px);border-radius:20px;padding:9px 14px;gap:3px;flex-direction:column}
& span{font-size:12px;font-variant-numeric:tabular-nums}
& input{accent-color:#e4ffbc;cursor:pointer;width:100%;margin:0;height:23px}
}

@media(prefers-reduced-motion:reduce){.fg-irisrail *,.fg-irisrail *::before,.fg-irisrail *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

.fg-irisrail nav button[aria-pressed=true]{box-shadow:0 0 0 2px #172b21}
.fg-irisrail nav button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`}</style>
    </div>
  )
}
