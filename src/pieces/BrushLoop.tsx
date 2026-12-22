import { useState } from "react"
import { Play, Pause } from "lucide-react"

const defaultLabels = { text: "Preparing", pause: "Pause", resume: "Resume" }

export default function BrushLoop({
  labels = defaultLabels,
  label = labels.text,
  paused = false,
  controls = true,
}: { labels?: typeof defaultLabels; label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-brushloop">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <svg viewBox="0 0 100 100" fill="none" strokeLinecap="round">
              <circle cx="50" cy="50" r="41" stroke="#ffb47b" strokeWidth="6" />
              <circle
                className="brush"
                cx="50"
                cy="50"
                r="41"
                stroke="#da390d"
                strokeWidth="8"
                strokeDasharray="138 258"
              />
              <circle
                className="brush"
                cx="50"
                cy="50"
                r="31"
                stroke="#972414"
                strokeWidth="2"
                strokeDasharray="64 195"
              />
            </svg>
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={(stopped ? labels.resume : labels.pause) + " BrushLoop"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-brushloop{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#ffe7cc;color:#832009;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .loader{display:grid;justify-items:center;gap:1.75em}
& .visual{position:relative;display:grid;place-items:center}
& span{font-size:1.1em;font-weight:620}
& button{position:absolute;top:1.1em;right:1.1em;width:2.7em;height:2.7em;border-radius:50%;border:1px solid currentColor;opacity:.8}
& button:hover,& button:focus-visible{opacity:1}

& .visual{width:10em;aspect-ratio:1}
& svg{width:100%;animation:fgBrush calc(2.2s / var(--rate)) linear infinite}
& .brush{animation:fgStroke calc(1.6s / var(--rate)) ease-in-out infinite}
& .brush:last-child{animation-direction:reverse}
& span{font:italic bold 1.36em var(--fg-serif, Georgia,serif)}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgBrush{to{transform:rotate(1turn)}}@keyframes fgStroke{0%{stroke-dasharray:4 258;stroke-dashoffset:0}50%{stroke-dasharray:155 258;stroke-dashoffset:-43}100%{stroke-dasharray:4 258;stroke-dashoffset:-258}}
@media(prefers-reduced-motion:reduce){.fg-brushloop *,.fg-brushloop *::before,.fg-brushloop *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
