import { useState } from "react"
import { Sun, CloudRain, Cloud } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function NimbusDay({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(0),
    Icon = [Sun, CloudRain, Cloud][n]
  return (
    <div className="fg-nimbusday">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <small>CHAMONIX　/　FR</small>
          <div className="row" key={n}>
            {[16, 9, 12][n]}°<Icon />
          </div>
          {["Today", "Fri", "Sat"].map((x, i) => (
            <button type="button" aria-pressed={i === n} key={x} onClick={() => set(i)}>
              {x}
            </button>
          ))}
        </section>
      </div>
      <style>{`
.fg-nimbusday{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(110deg,#20476e88,transparent),url(/images/1464822759023-fed622ff2c3b.webp) center/cover;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& small{font-size:.78em;letter-spacing:.09em;font-weight:650}
& section{padding:1.65em;border-radius:2.4em;background:#13284040}& .row{font-size:5.3em;justify-content:space-between;letter-spacing:-.07em;margin:.14em 0;animation:NimbusDayMotion calc(430ms / var(--fg-rate,1))}& .row svg.lucide{width:.86em;height:.86em;stroke-width:1.1}& button{width:5em;height:3em}& [aria-pressed=true]{background:#fff;color:#162746}
}
@keyframes NimbusDayMotion{from{opacity:.1;translate:0 -.32em}}
@media(prefers-reduced-motion:reduce){.fg-nimbusday *,.fg-nimbusday *::before,.fg-nimbusday *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
