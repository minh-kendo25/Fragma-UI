import { useState } from "react"
import { Check } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function CovePlan({ bend }: { bend?: number } = {}) {
  const [annual, set] = useState(true)
  return (
    <div className="fg-coveplan">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <div className="row">
            Studio
            <button type="button" aria-pressed={annual} onClick={() => set(!annual)}>
              Annual {annual && <Check />}
            </button>
          </div>
          <output key={+annual}>
            ${annual ? 8 : 10}
            <small> / mo</small>
          </output>
          {annual ? "$96 billed yearly" : "$10 billed monthly"}
        </section>
      </div>
      <style>{`
.fg-coveplan{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(#03386344,#01213599),url(/images/1507525428034-b723cf961d3e.webp) center/cover;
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
& section{width:18em;padding:1.65em;background:#021c3555;border-radius:2em}& .row{justify-content:space-between}& button{min-width:8em;height:3.3em;background:#fff2}& [aria-pressed=true]{background:#b7fff5;color:#184653}& output{font-size:4.9em;letter-spacing:-.08em;display:block;margin:.13em 0;animation:CovePlanMotion calc(380ms / var(--fg-rate,1))}& small{font-size:.22em;letter-spacing:0}
}
@keyframes CovePlanMotion{from{opacity:0;transform:translateY(.25em) scale(.86)}}
@media(prefers-reduced-motion:reduce){.fg-coveplan *,.fg-coveplan *::before,.fg-coveplan *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
