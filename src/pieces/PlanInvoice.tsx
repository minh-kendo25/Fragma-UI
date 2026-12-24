import { useState } from "react"
import { ReceiptText } from "lucide-react"
export default function PlanInvoice() {
  const [n, set] = useState(3)
  const [off, apply] = useState(false)
  return (
    <div className="fg-planinvoice">
      <div className="sample-body">
        <section>
          <div data-top="" className="row">
            <ReceiptText />
            Studio · Monthly
          </div>
          <label className="spread">
            $12 / seat
            <select aria-label="Seats" value={n} onChange={(e) => set(+e.target.value)}>
              {[1, 2, 3, 4, 5].map((v) => (
                <option key={v} value={v}>
                  {v} × $12
                </option>
              ))}
            </select>
          </label>
          <label className="row">
            <input type="checkbox" checked={off} onChange={() => apply(!off)} />
            Apply 20% off
          </label>
          <output className="spread">
            Due today <b>${(12 * n * (off ? 0.8 : 1)).toFixed(2)}</b>
          </output>
        </section>
      </div>
      <style>{`
.fg-planinvoice{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#eeeaf9;color:#252138;--tone:var(--fg-accent,#6144c1);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{background:white;width:18em;border-radius:1.15em;box-shadow:0 1em 2em #41207120;overflow:hidden}& [data-top]{padding:1em;background:var(--tone);color:white;font-weight:700}& label{margin:.8em 1.25em;min-height:2em;cursor:pointer}& select{border:1px solid #d5ccea;background:white;padding:.35em;border-radius:.4em}& input{width:1.3em;height:1.3em}& output{margin:0 1.25em;padding:1em 0;border-top:1px dashed #aea5c8}& b{font-size:1.65em;color:var(--tone)}
}
@media(prefers-reduced-motion:reduce){.fg-planinvoice *,.fg-planinvoice *::before,.fg-planinvoice *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
