import { useState } from "react"
import { Play, Pause } from "lucide-react"

const defaultLabels = { text: "Generating artwork", pause: "Pause", resume: "Resume" }

export default function SilkStream({
  labels = defaultLabels,
  label = labels.text,
  paused = false,
  controls = true,
}: { labels?: typeof defaultLabels; label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-silkstream">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={(stopped ? labels.resume : labels.pause) + " SilkStream"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-silkstream{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 14% 90%,#ffd5e7,transparent 67%),radial-gradient(ellipse at 88% 15%,#badbff,transparent 55%),#f0eaff;color:#362064;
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

& .visual{width:24em;height:1em;overflow:hidden;background:#fff9;box-shadow:inset 0 .09em .25em #39257635,0 .07em 0 #fff;border-radius:1em}
& .visual i{position:absolute;inset:0 0 0 -48%;width:48%;border-radius:inherit;background:linear-gradient(90deg,#4ed2ff00,#674af6 48%,#cb89fe 86%,#fffcfd);transform:translateX(140%);animation:silkGlide calc(2.7s / var(--rate)) cubic-bezier(.47,0,.53,1) infinite}
& .visual i:nth-child(2){animation-delay:calc(-1.35s / var(--rate));background:linear-gradient(90deg,transparent,#fb61aa,#9746d5);transform:translateX(76%)}
& .visual i:nth-child(3){height:45%;top:9%;animation-delay:calc(-.15s / var(--rate));background:linear-gradient(90deg,transparent,#fffa,transparent)}
& .visual i:last-child{top:55%;height:40%;animation-delay:calc(-1.2s / var(--rate));background:linear-gradient(90deg,transparent,#fff7,transparent)}
& .loader:before{content:"";width:3.3em;height:3.3em;background:linear-gradient(143deg,#468dff,#824efe,#f347a7);clip-path:polygon(50% 0,60% 32%,68% 40%,100% 50%,68% 60%,60% 68%,50% 100%,40% 68%,32% 60%,0 50%,32% 40%,40% 32%)}
& span{font-size:1.35em;letter-spacing:-.045em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused}
}
@keyframes silkGlide{from{transform:translateX(0)}to{transform:translateX(310%)}}
@media(prefers-reduced-motion:reduce){.fg-silkstream *,.fg-silkstream *::before,.fg-silkstream *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
