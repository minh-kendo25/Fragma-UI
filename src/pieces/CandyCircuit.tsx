import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function CandyCircuit({
  label = "Wrapping gifts",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-candycircuit">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none" strokeWidth="14">
              <circle cx="60" cy="60" r="48" stroke="#f6dfbe" />
              <g transform="rotate(-90 60 60)">
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  pathLength="100"
                  stroke="white"
                  strokeDasharray="75 25"
                  strokeLinecap="round"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  pathLength="100"
                  stroke="#e13743"
                  strokeDasharray="4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 3 25"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="#ff9b87"
                  strokeWidth="3"
                  opacity=".42"
                  pathLength="100"
                  strokeDasharray="75 25"
                />
              </g>
            </svg>
            <i />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume CandyCircuit" : "Pause CandyCircuit"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-candycircuit{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#fff4df;color:#a52132;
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

& .visual{width:11em;aspect-ratio:1}
& .visual svg{width:100%;height:100%;animation:fgCandy calc(1.65s / var(--rate)) linear infinite;filter:drop-shadow(0 .23em 0 #cf4b3f24)}
& i{position:absolute;background:#149169;width:3em;height:3em;clip-path:polygon(50% 0,63% 36%,100% 50%,63% 64%,50% 100%,37% 64%,0 50%,37% 36%);animation:fgMint calc(1.65s / var(--rate)) ease-in-out infinite}
& span{font-weight:820}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgCandy{to{transform:rotate(1turn)}}@keyframes fgMint{50%{transform:scale(.62)}}
@media(prefers-reduced-motion:reduce){.fg-candycircuit *,.fg-candycircuit *::before,.fg-candycircuit *::after{animation:none!important;transition:none!important}}

.fg-candycircuit .art{
 & .loader>span{color:#9b1733;font-size:1.19em;line-height:1.32;text-align:center;max-width:26em;text-wrap:balance}
 & button{min-width:28px;min-height:28px;opacity:1}
 & .visual i{background:#06734c;width:3.4em;height:3.4em}
}
`}</style>
    </div>
  )
}
