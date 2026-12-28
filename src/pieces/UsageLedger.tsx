import { useState } from "react"
import { Activity } from "lucide-react"
export default function UsageLedger() {
  const [week, toggle] = useState(true)
  const [n, set] = useState(4)
  const values = week ? [34, 63, 41, 78, 95, 73, 55] : [184, 234, 182, 375, 261, 315, 430]
  const peak = Math.max(...values)
  const dates = week
    ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    : ["January", "February", "March", "April", "May", "June", "July"]
  return (
    <div className="fg-usageledger">
      <div className="sample-body">
        <section>
          <div className="spread">
            <span className="row">
              <Activity />
              Visits
            </span>
            <button type="button" onClick={() => toggle((current) => !current)}>
              {week ? "Week" : "Month"} ↔
            </button>
          </div>
          <output>
            <span key={dates[n]}>
              {values[n]} <small>· {dates[n]}</small>
            </span>
          </output>
          <div className="bars">
            {values.map((v, i) => (
              <button
                type="button"
                key={i}
                aria-label={dates[i] + " " + v + " visits"}
                aria-pressed={n === i}
                onClick={() => set(i)}
              >
                <span className="track">
                  <i style={{ height: (100 * v) / peak + "%" }} />
                </span>
                <small>{dates[i].slice(0, 3)}</small>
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
& section{width:20em}
& .spread button{background:#ffffff19;border-radius:2em}
& output{display:flex;align-items:baseline;gap:.22em;margin:0 0 .2em;font-size:2.3em;font-weight:700;font-variant-numeric:tabular-nums}
& output small{font-size:.42em;font-weight:500;color:#c2d6ce;letter-spacing:0}
& .bars{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.35em}
& .bars button{flex-direction:column;gap:.42em;padding:0;border-radius:.6em}
& .bars small{font-size:.78em;letter-spacing:0;color:#c2d6ce}
& .track{display:flex;align-items:flex-end;width:90%;height:5.6em;overflow:hidden;background:#ffffff16;border-radius:.8em}
& .track i{width:100%;background:#467065;border-radius:.8em .8em 0 0;transition:height calc(320ms / var(--fg-rate,1)) ease-out}
& [aria-pressed=true] i{background:var(--tone)}
& [aria-pressed=true] small{color:var(--tone);font-weight:750}
}
.fg-usageledger output>span {display:flex;gap:inherit;align-items:inherit;animation:UsageLedgerValue calc(260ms / var(--fg-rate,1)) cubic-bezier(.16,.84,.35,1)}
@keyframes UsageLedgerValue {from{opacity:.35;transform:perspective(200px) translateY(.18em) rotateX(-35deg)}}
.fg-usageledger .bars [aria-pressed=true] .track i{animation:UsageLedgerBar calc(300ms / var(--fg-rate,1)) ease-out;transform-origin:bottom}
@keyframes UsageLedgerBar {35%{scale:1 .88}70%{scale:1 1.02}}
@media(prefers-reduced-motion:reduce){.fg-usageledger *,.fg-usageledger *::before,.fg-usageledger *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
