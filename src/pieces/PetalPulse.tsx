import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function PetalPulse({
  label = "Preparing your space",
  paused = false,
}: { label?: string; paused?: boolean } = {}) {
  const [hold, setHold] = useState(false)
  return (
    <div className="fg-petalpulse">
      <div className="art">
        <div className="flower" aria-hidden="true" data-hold={hold || paused}>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{ transform: "rotate(" + i * 30 + "deg)" }}>
              <i style={{ animationDelay: "calc(" + (-2.4 + i * 0.2) + "s / var(--rate))" }} />
            </div>
          ))}
        </div>
        <span role="status">{label}</span>
        {!paused && (
          <button
            type="button"
            aria-label={hold ? "Resume petals" : "Pause petals"}
            onClick={() => setHold(!hold)}
          >
            {hold ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-petalpulse{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 80% 10%,#fff7ce,transparent 65%),#ffe0c3;color:#731d13;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .art{align-content:center;gap:2.2em}
& .flower{width:11em;aspect-ratio:1;position:relative}
& .flower div{position:absolute;inset:0}
& .flower i{display:block;width:22%;height:44%;margin:0 auto;border-radius:65% 65% 48% 48%;box-shadow:inset .09em .12em .26em #ffffff73,0 .08em .2em #7f130730;background:linear-gradient(#ff7635,#e82916);transform-origin:50% 110%;animation:petalBreathe calc(2.4s / var(--rate)) ease-in-out infinite}
& .flower div:nth-child(3n) i{background:linear-gradient(#ffac32,#f35410)}
& .flower[data-hold=true] i{animation-play-state:paused}
& .flower:after{content:"";position:absolute;inset:36%;border-radius:50%;background:radial-gradient(circle at 40% 26%,#ffef9f,#ffbb2e 50%,#ff891c);box-shadow:0 .2em .3em #92250940}
& span{font:italic 600 1.42em var(--fg-serif, Georgia,serif);letter-spacing:-.035em}
& button{position:absolute;top:1.1em;right:1.1em;width:2.55em;aspect-ratio:1;border-radius:50%;border:1px solid #731d1344;background:#fff5}
& button:hover{background:#fffb}
}
@keyframes petalBreathe{0%,65%,100%{transform:scale(.81) rotate(10deg)}28%{transform:scale(1.15) rotate(-9deg)}}
@media(prefers-reduced-motion:reduce){.fg-petalpulse *,.fg-petalpulse *::before,.fg-petalpulse *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
