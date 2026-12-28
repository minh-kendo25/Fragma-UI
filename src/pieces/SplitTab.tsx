import { useState } from "react"
import { Users } from "lucide-react"
export default function SplitTab() {
  const [n, set] = useState(3)
  const [tip, change] = useState(10)
  return (
    <div className="fg-splittab">
      <div className="sample-body">
        <section>
          <div className="spread">
            <small>BILL　$96</small>
            <label className="row">
              <Users />
              <select aria-label="Party size" value={n} onChange={(e) => set(+e.target.value)}>
                {[2, 3, 4, 5, 6].map((v) => (
                  <option key={v} value={v}>
                    {v} people
                  </option>
                ))}
              </select>
            </label>
          </div>
          <output>
            <span key={n + "-" + tip}>
              ${((96 * (1 + tip / 100)) / n).toFixed(2)}
              <small> each</small>
            </span>
          </output>
          <div className="spread">
            Tip{" "}
            {[0, 10, 15, 20].map((v) => (
              <button key={v} aria-pressed={v === tip} onClick={() => change(v)}>
                {v}%
              </button>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-splittab{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#17251e;color:#e6ffdc;--tone:var(--fg-accent,#b7fa86);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{font-family:monospace;width:20em}& select{padding:.45em;border:1px solid #ffffff50;border-radius:.5em;background:#17251e}& output{display:block;font-size:3.5em;letter-spacing:-.07em;color:var(--tone);margin:.35em 0;border-bottom:1px dashed #fff7}& output small{font-size:.28em}& button{background:#ffffff20}& [aria-pressed=true]{background:var(--tone);color:#17251e}
}
.fg-splittab output>span {display:inline-block;animation:SplitTabValue calc(260ms / var(--fg-rate,1)) cubic-bezier(.16,.84,.35,1)}
@keyframes SplitTabValue {from{opacity:.35;transform:perspective(200px) translateY(.18em) rotateX(-35deg)}}

@media(prefers-reduced-motion:reduce){.fg-splittab *,.fg-splittab *::before,.fg-splittab *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
