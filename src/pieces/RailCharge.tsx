import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function RailCharge({
  label = "Connecting",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-railcharge">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <b
                key={i}
                style={{ animationDelay: "calc(" + (i - 24) * 0.075 + "s / var(--rate))" }}
              />
            ))}
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume RailCharge" : "Pause RailCharge"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-railcharge{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(#ffffff08 1px,transparent 1px) center/1.9em 1.9em,linear-gradient(90deg,#ffffff08 1px,transparent 1px) center/1.9em 1.9em,#0a1918;color:#ceff84;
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

& .visual{grid-template-columns:repeat(24,1fr);gap:.19em;width:24em;height:5.3em}
& .visual b{width:100%;height:100%;border-radius:.13em;background:linear-gradient(#eeff92,#8ffc8f 57%,#29bbaa);animation:railSurge calc(1.8s / var(--rate)) ease-in-out infinite;transform:scaleY(.22);opacity:.47}
& .visual b:nth-child(4n){transform:scaleY(.63);opacity:1}
& .visual b:nth-child(4n+1){transform:scaleY(.4)}
& span{font:600 1em/1.5 var(--fg-mono, Consolas,monospace);letter-spacing:.18em;text-transform:uppercase}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused}
}
@keyframes railSurge{0%,100%{transform:scaleY(.22);opacity:.28}60%{transform:scaleY(.24);opacity:.42}77%{transform:scaleY(1);opacity:1}88%{transform:scaleY(.4);opacity:.68}}
@media(prefers-reduced-motion:reduce){.fg-railcharge *,.fg-railcharge *::before,.fg-railcharge *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
