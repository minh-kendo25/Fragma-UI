import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function IrisDrive({
  label = "Rendering preview",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-irisdrive">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <div className="dial">
              {Array.from({ length: 32 }, (_, i) => (
                <i key={i} style={{ transform: "rotate(" + i * 11.25 + "deg)" }} />
              ))}
            </div>
            <div className="iris">
              {Array.from({ length: 8 }, (_, i) => (
                <b key={i} style={{ rotate: i * 45 + "deg" }} />
              ))}
            </div>
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume IrisDrive" : "Pause IrisDrive"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-irisdrive{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(135deg,#151515,#30302d 54%,#11110f);color:#eee8da;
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

& .visual{width:13.6em;aspect-ratio:1;background:#121211;border-radius:50%;box-shadow:0 .55em 1.4em #0009,inset 0 .1em .15em #aaa89e,inset 0 -.14em .14em black}
& .dial{position:absolute;inset:.62em;animation:irisTicks calc(4s / var(--rate)) steps(32) infinite}
& .dial i{position:absolute;inset:0}
& .dial i:before{content:"";display:block;width:.13em;height:.43em;background:#a5a59b;margin:auto}
& .dial i:nth-child(4n):before{height:.8em;background:#ff6f36;width:.21em}
& .iris{width:10em;aspect-ratio:1;position:relative;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 42% 39%,#ffeb92 0%,#ff7335 25%,#ff3600 60%);animation:irisReel calc(5.4s / var(--rate)) linear infinite}
& b{position:absolute;inset:0;clip-path:polygon(0 0,91% 0,48% 56%,0 39%);background:linear-gradient(127deg,#8d8d84 0%,#464846 33%,#212121 52%,#070705 63%);animation:irisBlades calc(1.8s / var(--rate)) ease-in-out infinite;transform:translateY(-19%)}
& span{font:600 .94em/1.4 var(--fg-mono, Consolas,monospace);letter-spacing:.13em;text-transform:uppercase}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused}
}
@keyframes irisTicks{to{transform:rotate(-1turn)}}
@keyframes irisReel{to{transform:rotate(1turn)}}
@keyframes irisBlades{0%,100%{transform:translateY(-19%)}50%{transform:translateY(-4%)}}
@media(prefers-reduced-motion:reduce){.fg-irisdrive *,.fg-irisdrive *::before,.fg-irisdrive *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
