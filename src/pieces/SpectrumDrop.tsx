import { useState } from "react"
import { Pipette, Check } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function SpectrumDrop({ bend }: { bend?: number } = {}) {
  const inks = ["#fa517d", "#ffb54b", "#41dfb9", "#6370ff"],
    [n, set] = useState(0)
  return (
    <div className="fg-spectrumdrop">
      <div className="world">
        <div className="ink" key={n} style={{ backgroundColor: inks[n] }} />
        <div className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <div className="row">
            <Pipette />
            {inks[n].toUpperCase()}
          </div>
          <div className="row">
            {inks.map((c, i) => (
              <button
                type="button"
                key={c}
                aria-label={c}
                style={{ background: c }}
                aria-pressed={n === i}
                onClick={() => set(i)}
              >
                {n === i && <Check />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`
.fg-spectrumdrop{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:#26172b;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& .ink{position:absolute;inset:0;background-image:repeating-linear-gradient(130deg,#fff3,transparent 16%,#0002 34%);animation:SpectrumDropMotion calc(510ms / var(--fg-rate,1)) ease-out}& .pane{padding:1.4em;border-radius:2em}& .row:first-of-type{font:600 1.24em monospace;margin-bottom:1em}& button{width:3.65em;height:3.65em;color:#201128;border:1px solid #fffb}& [aria-pressed=true]{box-shadow:0 0 0 .18em white}
}
@keyframes SpectrumDropMotion{from{clip-path:circle(0)}to{clip-path:circle(75%)}}
@media(prefers-reduced-motion:reduce){.fg-spectrumdrop *,.fg-spectrumdrop *::before,.fg-spectrumdrop *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
