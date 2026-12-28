import { useState } from "react"
import { ListChecks } from "lucide-react"
export default function ProofQueue() {
  const [done, set] = useState([true, false, false])
  const [left, filter] = useState(false)
  const count = done.filter(Boolean).length
  return (
    <div className="fg-proofqueue">
      <div className="sample-body">
        <section>
          <div data-top="" className="spread">
            <b className="row">
              <ListChecks />
              Publish
            </b>
            <button aria-pressed={left} onClick={() => filter(!left)}>
              {left ? "Show all" : "Pending only"}
            </button>
          </div>
          <progress value={count} max={3} aria-label="Tasks complete" />
          {["Proofread story", "Add alt text", "Check mobile layout"].map((s, i) =>
            left && done[i] ? null : (
              <label className="row" key={s}>
                <input
                  type="checkbox"
                  checked={done[i]}
                  onChange={() => set(done.map((v, j) => (j === i ? !v : v)))}
                />
                {s}
              </label>
            ),
          )}
          <output>
            <span key={count}>{count === 3 ? "Ready to publish" : count + " of 3 done"}</span>
          </output>
        </section>
      </div>
      <style>{`
.fg-proofqueue{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#f3effa;color:#272138;--tone:var(--fg-accent,#6246bf);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{background:white;padding:1.2em;width:20em;box-shadow:-.5em .5em var(--tone);border:1px solid;border-radius:.25em}& b{font:bold 1.32em var(--fg-serif,Georgia)}& button{background:#f3effa;font-size:.85em;color:var(--tone)}& label{min-height:2.35em;cursor:pointer}& input{width:1.3em;height:1.3em}& label:has(:checked){text-decoration:line-through;color:#696573}& progress{accent-color:var(--tone);width:100%;height:.6em}& output{display:block;color:var(--tone);margin-top:.45em}
}
.fg-proofqueue output>span {display:inline-block;animation:ProofQueueValue calc(260ms / var(--fg-rate,1)) cubic-bezier(.16,.84,.35,1)}
@keyframes ProofQueueValue {from{opacity:.35;transform:perspective(200px) translateY(.18em) rotateX(-35deg)}}
.fg-proofqueue input:checked {animation:ProofQueueTick calc(320ms / var(--fg-rate,1)) ease-out}
@keyframes ProofQueueTick {40%{scale:1.18;rotate:-8deg}}
@media(prefers-reduced-motion:reduce){.fg-proofqueue *,.fg-proofqueue *::before,.fg-proofqueue *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
