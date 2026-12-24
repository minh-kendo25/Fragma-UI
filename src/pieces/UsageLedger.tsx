import { useState } from "react"
import { Activity } from "lucide-react"
export default function UsageLedger() {
  const [week, toggle] = useState(true)
  const [n, set] = useState(4)
  const values = week ? [34, 63, 41, 78, 95, 73, 55] : [184, 234, 182, 375, 261, 315, 430]
  const dates = week
    ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]
  return (
    <div className="fg-usageledger">
      <div className="sample-body">
        <section>
          <div className="spread">
            <span className="row">
              <Activity />
              Visits
            </span>
            <button onClick={() => toggle(!week)}>{week ? "Week" : "Month"} ↔</button>
          </div>
          <output>
            {values[n]} <small>/ {dates[n]}</small>
          </output>
          <div data-foot="" className="spread">
            {values.map((v, i) => (
              <button
                key={i}
                aria-label={dates[i] + " " + v + " visits"}
                aria-pressed={n === i}
                onClick={() => set(i)}
              >
                <i style={{ height: (5.6 * v) / Math.max(...values) + "em" }} />
                <small>{dates[i]}</small>
              </button>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-usageledger{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#122521;color:#f6fff7;--tone:var(--fg-accent,#a3ef73);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:20em}& section>div button{background:#ffffff19;border-radius:2em}& output{font-size:2.3em;font-weight:700}& output small{font-size:.42em;font-weight:400}& [data-foot] button{flex-direction:column;justify-content:end;flex:1;padding:0;height:7.5em}& i{background:#467065;width:90%;border-radius:.7em .7em .2em .2em;transition:height calc(320ms / var(--fg-rate,1)) ease-out}& [aria-pressed=true] i{background:var(--tone)}
}
@media(prefers-reduced-motion:reduce){.fg-usageledger *,.fg-usageledger *::before,.fg-usageledger *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
