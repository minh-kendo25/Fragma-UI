import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function LinePass({
  label = "Just a moment",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-linepass">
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
            aria-label={stopped ? "Resume LinePass" : "Pause LinePass"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-linepass{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#f0f4fe;color:#1f3974;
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

& .visual{width:21em;height:.48em;border-radius:3em;background:#d1dcf4;overflow:hidden}
& i{position:absolute;left:0;top:0;width:46%;height:100%;border-radius:inherit;background:#3665ef;animation:fgPass calc(1.36s / var(--rate)) ease-in-out infinite}
& span{font-weight:530;font-size:1em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgPass{from{transform:translateX(-110%) scaleX(.45)}50%{transform:translateX(60%) scaleX(1.36)}to{transform:translateX(225%) scaleX(.38)}}
@media(prefers-reduced-motion:reduce){.fg-linepass *,.fg-linepass *::before,.fg-linepass *::after{animation:none!important;transition:none!important}}

.fg-linepass .art{
 & .loader>span{color:#162c6c;font-size:1.19em;line-height:1.32;text-align:center;max-width:26em;text-wrap:balance}
 & button{min-width:28px;min-height:28px;opacity:1}
 & .visual{height:.68em;background:#c7d5f6} @media(prefers-reduced-motion:reduce){& .visual i{left:27%;transform:none}}
}
`}</style>
    </div>
  )
}
