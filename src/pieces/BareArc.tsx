import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function BareArc({
  label = "Loading…",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-barearc">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <i />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume BareArc" : "Pause BareArc"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-barearc{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#fafafb;color:#17181b;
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

& .visual{width:6.3em;aspect-ratio:1}
& i{position:absolute;inset:0;border-radius:50%;border:.55em solid #e2e4ea;border-top-color:#111319;animation:fgBare calc(.86s / var(--rate)) linear infinite}
& span{font-size:1em;color:#626871}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgBare{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-barearc *,.fg-barearc *::before,.fg-barearc *::after{animation:none!important;transition:none!important}}

.fg-barearc .art{
 & .loader>span{color:#393e46;font-size:1.19em;line-height:1.32;text-align:center;max-width:26em;text-wrap:balance}
 & button{min-width:28px;min-height:28px;opacity:1}
 & .visual{width:6.8em}
}
`}</style>
    </div>
  )
}
