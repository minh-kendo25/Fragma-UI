import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function RuneDial({
  label = "Deciphering",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-runedial">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="60" cy="60" r="58" opacity=".46" />
              <circle cx="60" cy="60" r="36" />
              <g className="seal">
                {Array.from({ length: 16 }, (_, i) => (
                  <path
                    key={i}
                    transform={"rotate(" + 22.5 * i + " 60 60)"}
                    d={
                      [
                        "M56 19V7L64 13L56 16",
                        "M55 9L60 18L65 9M60 18V6",
                        "M55 14L60 7L65 14L60 19Z",
                        "M55 18L65 8M55 8L65 18",
                      ][i % 4]
                    }
                  />
                ))}
              </g>
              <g className="gem" strokeWidth="2">
                <path d="M60 32L82 60L60 88L38 60Z M60 42L73 60L60 78L47 60Z" />
                <circle cx="60" cy="60" r="5" fill="#ffd081" />
              </g>
            </svg>
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume RuneDial" : "Pause RuneDial"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-runedial{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(circle,#49301d,#181210 76%);color:#ffe3a8;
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

& .visual{width:12em;aspect-ratio:1}
& svg{width:100%;filter:drop-shadow(0 0 .35em #ffad42a3)}
& g{transform-origin:60px 60px}
& .seal{animation:fgRune calc(6.4s / var(--rate)) steps(16) infinite}
& .gem{animation:fgRelic calc(2.4s / var(--rate)) ease-in-out infinite}
& span{font:.94em var(--fg-serif, Georgia,serif);text-transform:uppercase;letter-spacing:.22em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgRune{to{transform:rotate(1turn)}}@keyframes fgRelic{50%{transform:rotate(-90deg) scale(.7);opacity:.55}100%{transform:rotate(-180deg)}}
@media(prefers-reduced-motion:reduce){.fg-runedial *,.fg-runedial *::before,.fg-runedial *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
