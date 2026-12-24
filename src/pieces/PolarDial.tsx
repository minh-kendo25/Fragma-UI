import { useState } from "react"
import { Globe2 } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function PolarDial({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(1),
    cities = ["Tokyo", "London", "Paris"],
    hours = [17, 8, 9]
  return (
    <div className="fg-polardial">
      <div className="world">
        <div className="row">
          <div className="pane">
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            <i style={{ rotate: hours[n] * 30 + "deg" }} />
            <b />
          </div>
          <div>
            <small>JAN 01　/　UTC 08</small>
            <strong>{String(hours[n]).padStart(2, "0")}:00</strong>
            <button type="button" onClick={() => set((n + 1) % 3)}>
              <Globe2 />
              {cities[n]}
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-polardial{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 29% 59%,#358ec9,#0b2356 47%,#040b1e 73%);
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
& .row{gap:1.6em}& .pane{width:13em;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:repeating-conic-gradient(#fff 0 1deg,transparent 1deg 30deg);background-clip:padding-box}& .pane:after{content:"";position:absolute;inset:.8em;background:#0c2c53b0;border-radius:50%}& .pane:before{content:"";position:absolute;inset:.4em;border-radius:50%;background:repeating-conic-gradient(#fff 0 1deg,transparent 1deg 30deg);mask:radial-gradient(closest-side,transparent 85%,black 86%);z-index:1}& i,b{position:absolute;bottom:50%;width:.26em;height:3.4em;background:#76fdea;transform-origin:bottom;border-radius:5px;z-index:1;transition:rotate calc(650ms / var(--fg-rate,1)) cubic-bezier(.22,1.36,.5,1)}& b{height:4.6em;background:white;width:.15em}& strong{display:block;font-size:3.4em;letter-spacing:-.08em}& button{padding:.8em 1.25em;background:#ffffff24}
}
@media(prefers-reduced-motion:reduce){.fg-polardial *,.fg-polardial *::before,.fg-polardial *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
