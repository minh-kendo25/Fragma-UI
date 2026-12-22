import { useState } from "react"
import { Play, Pause } from "lucide-react"

const defaultLabels = { text: "Mixing colors", pause: "Pause", resume: "Resume" }

export default function JellyBeads({
  labels = defaultLabels,
  label = labels.text,
  paused = false,
  controls = true,
}: { labels?: typeof defaultLabels; label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-jellybeads">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <div className="group">
              {["#fa555b", "#f0a243", "#b463ff"].map((color, i) => (
                <i key={i} style={{ color, transform: "rotate(" + i * 120 + "deg)" }}>
                  <b />
                </i>
              ))}
            </div>
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={(stopped ? labels.resume : labels.pause) + " JellyBeads"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-jellybeads{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(circle,#552447,#170e24);color:#ffe8eb;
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
& .group{position:absolute;inset:0;animation:fgJam calc(2.65s / var(--rate)) linear infinite}
& i{display:flex;justify-content:center;align-items:flex-start;position:absolute;inset:0;mix-blend-mode:screen}
& b{width:4.2em;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 30% 24%,white 1%,transparent 14%),radial-gradient(circle at 60% 75%,#ffffff77,transparent 54%),currentColor;box-shadow:inset -.28em -.4em .65em #0004,inset .1em .15em .25em #fffb;animation:fgSquash calc(1.325s / var(--rate)) ease-in-out infinite alternate}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgJam{to{transform:rotate(1turn)}}@keyframes fgSquash{to{transform:translateY(2.05em) scale(1.24,.86)}}
@media(prefers-reduced-motion:reduce){.fg-jellybeads *,.fg-jellybeads *::before,.fg-jellybeads *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
