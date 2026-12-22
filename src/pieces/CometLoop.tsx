import { useState } from "react"
import { Play, Pause, Cloud } from "lucide-react"

export default function CometLoop({
  label = "Syncing files",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-cometloop">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <div className="trail" />
            <div className="core">
              <Cloud />
            </div>
            <div className="satellite" />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume CometLoop" : "Pause CometLoop"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-cometloop{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at center,#172e6d 0%,#0b1332 49%,#050719 88%);color:#dbfaff;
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

& .visual{width:12em;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 .1em #8ee7ff36,0 0 2.7em #4675e92e}
& .trail,& .satellite{position:absolute;inset:0;border-radius:50%;animation:cometSweep calc(1.55s / var(--rate)) linear infinite}
& .trail:before{content:"";position:absolute;inset:-.12em;background:conic-gradient(transparent 15%,#3751fc55 42%,#2786ff 73%,#26ffff 93%,white);mask:radial-gradient(closest-side,transparent 94%,black 96% 99%,transparent);border-radius:50%}
& .trail:after{content:"";position:absolute;top:-.38em;left:calc(50% - .38em);width:.76em;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 .48em .2em cyan,0 0 1.8em .32em #2895ff}
& .satellite{inset:1.05em;border:1px solid #a3d9ff26;border-left-color:#bdadff;border-bottom-color:#7a79ff7a;animation-duration:calc(2.25s / var(--rate));animation-direction:reverse}
& .core{display:grid;place-items:center;width:7.65em;aspect-ratio:1;border-radius:50%;box-shadow:inset .08em .12em .15em #bdf8ff8f,inset -.1em -.14em .16em #8971ffa1,inset 0 0 1.6em #4789ff88;background:linear-gradient(155deg,#73f9ff61,#4d77ee0d 60%,#bd6dff54)}
& .core svg.lucide{width:3.8em;height:3.8em;fill:#95e4ff30;stroke-width:1.45;filter:drop-shadow(0 .15em .55em #3fc6ff)}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused}
}
@keyframes cometSweep{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-cometloop *,.fg-cometloop *::before,.fg-cometloop *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
