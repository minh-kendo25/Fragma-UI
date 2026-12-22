import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function IonTracks({
  label = "Calibrating",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-iontracks">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            {[0, 60, 120].map((deg, i) => (
              <i key={deg} style={{ transform: "rotate(" + deg + "deg) scaleY(.42)" }}>
                <b style={{ animationDelay: -i * 0.51 + "s" }} />
              </i>
            ))}
            <em />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume IonTracks" : "Pause IonTracks"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-iontracks{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(circle at 50% 42%,#203168,#050a1b 70%);color:#bfeeff;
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
& i{position:absolute;inset:0;border-radius:50%;border:.12em solid #8ecfffaa}
& b{position:absolute;inset:0;animation:fgIon calc(2.2s / var(--rate)) linear infinite}
& b:before,& em{content:"";position:absolute;width:.94em;aspect-ratio:1;background:#e6ffff;border-radius:50%;box-shadow:0 0 .87em .18em #50ddff}
& b:before{left:46%;top:-.45em}
& em{width:1.8em;box-shadow:0 0 1.35em .3em #499aff}
& span{font:500 .92em var(--fg-mono, monospace);letter-spacing:.08em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgIon{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-iontracks *,.fg-iontracks *::before,.fg-iontracks *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
