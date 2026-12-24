import { useState } from "react"
import { Minus, Plus, Coffee } from "lucide-react"
export default function BagCounter() {
  const [n, set] = useState(2)
  return (
    <div className="fg-bagcounter">
      <div className="sample-body">
        <section className="row">
          <div>
            <Coffee />
            MOKA<small>250 G</small>
          </div>
          <aside>
            <small>HOUSE BLEND</small>
            <output key={n}>${n * 14}.00</output>
            <div className="spread">
              <button aria-label="Remove one" disabled={n === 1} onClick={() => set(n - 1)}>
                <Minus />
              </button>
              {n}
              <button aria-label="Add one" disabled={n === 8} onClick={() => set(n + 1)}>
                <Plus />
              </button>
            </div>
          </aside>
        </section>
      </div>
      <style>{`
.fg-bagcounter{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#f7e7cc;color:#322114;--tone:var(--fg-accent,#fe7539);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{gap:2.1em!important}& section>div{display:grid;place-items:center;background:linear-gradient(90deg,#0002,transparent 17%,transparent 82%,#0002),var(--tone);height:9em;width:6em;transform:rotate(-8deg);box-shadow:.3em .7em 0 #53270924;border-block:.45em double;font:900 1.25em Georgia}& section svg.lucide-coffee{font-size:2em}& output{display:block;font:bold 2.4em Georgia;margin:.25em 0;animation:BagCounterIn .22s ease-out}& button{background:#322114;color:white;border-radius:50%;padding:.58em}
}
@keyframes BagCounterIn{from{transform:translateY(.15em);opacity:.5}}
@media(prefers-reduced-motion:reduce){.fg-bagcounter *,.fg-bagcounter *::before,.fg-bagcounter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
