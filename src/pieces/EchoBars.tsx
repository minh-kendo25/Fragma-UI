import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function EchoBars({
  label = "Tuning in",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-echobars">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            {Array.from({ length: 29 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: 1 + Math.abs(Math.sin(i * 0.63)) * 4 + "em",
                  animationDelay: "calc(" + -i * 0.07 + "s / var(--rate))",
                }}
              />
            ))}
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume EchoBars" : "Pause EchoBars"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-echobars{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(125deg,#0a3438,#02191b);color:#91edce;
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

& .visual{display:flex;align-items:center;gap:.26em;height:5em}
& i{width:.35em;background:linear-gradient(#ffecba,#88ffe4,#28a8ad);border-radius:.5em;transform-origin:center;animation:fgEcho calc(2s / var(--rate)) ease-in-out infinite}
& span{font-size:1em;letter-spacing:.025em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgEcho{0%,80%,100%{transform:scaleY(.14);opacity:.52}36%{transform:scaleY(1);opacity:1}}
@media(prefers-reduced-motion:reduce){.fg-echobars *,.fg-echobars *::before,.fg-echobars *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
