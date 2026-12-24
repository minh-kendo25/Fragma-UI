import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function HollyChase({
  label = "Please wait",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-hollychase">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            {["#fa535b", "#ffd679", "#8af6b1"].map((color, k) => (
              <i
                key={color}
                style={{
                  color,
                  animationDelay: -k * 0.26 + "s",
                  transform: "rotate(" + k * 120 + "deg)",
                }}
              />
            ))}
            <b />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume HollyChase" : "Pause HollyChase"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-hollychase{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 44%,#18594c,#032e2c 76%);color:#ecffe6;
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

& .visual{width:9.5em;aspect-ratio:1;border:1px solid #c6f9d735;border-radius:50%}
& .visual i{position:absolute;inset:-.05em;display:flex;justify-content:center;animation:fgChase calc(2.1s / var(--rate)) cubic-bezier(.46,.12,.54,.88) infinite}
& i:after{content:"";width:1.45em;height:1.45em;margin-top:-.725em;border-radius:50%;background:radial-gradient(circle at 32% 25%,white 2%,currentColor 31%,#0004 119%),currentColor;box-shadow:0 0 1.6em -.15em currentColor}
& b{width:.75em;height:.75em;border-radius:50%;background:#f8eed7;box-shadow:0 0 1.1em .16em #ffd58b8a}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgChase{from{transform:rotate(0)}to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-hollychase *,.fg-hollychase *::before,.fg-hollychase *::after{animation:none!important;transition:none!important}}

.fg-hollychase .art{
 & .loader>span{color:#f0ffda;font-size:1.19em;line-height:1.32;text-align:center;max-width:26em;text-wrap:balance}
 & button{min-width:28px;min-height:28px;opacity:1}
 & .visual{border:.17em dotted #bdf4ce88} & .visual b{box-shadow:0 0 1em #f7d469}
}
`}</style>
    </div>
  )
}
