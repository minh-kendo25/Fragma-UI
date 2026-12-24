import { useState } from "react"
import { TrendingUp } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function BloomStats({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(4),
    values = [34, 21, 56, 47, 67, 39, 51]
  return (
    <div className="fg-bloomstats">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <div className="row">
            <TrendingUp />
            Listening<output>{values[n]} min</output>
          </div>
          <div className="bars">
            {values.map((v, i) => (
              <button
                type="button"
                aria-pressed={n === i}
                aria-label={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i] + " " + v + " min"}
                key={i}
                onClick={() => set(i)}
              >
                <i style={{ height: v + "%" }} />
                {"MTWTFSS"[i]}
              </button>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-bloomstats{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 80% 30%,#93b964,transparent 45%),linear-gradient(125deg,#092f33,#247d72);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& section{padding:1.5em;border-radius:2em;background:#08231e52}& output{margin-left:auto;font-size:1.5em}& .bars{display:flex}& button{height:10em;width:2.9em;flex-direction:column;justify-content:end}& i{width:1.5em;border-radius:2em;background:#fff6;box-shadow:inset 1px 1px 2px #fffa;transform-origin:bottom;transition:scale calc(430ms / var(--fg-rate,1)) cubic-bezier(.3,1.6,.6,1),background calc(290ms / var(--fg-rate,1))}& [aria-pressed=true] i{background:#caff80;scale:1.2 1.14}
}
@media(prefers-reduced-motion:reduce){.fg-bloomstats *,.fg-bloomstats *::before,.fg-bloomstats *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
