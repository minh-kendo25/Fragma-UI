import { useState } from "react"
import { Minus, Plus } from "lucide-react"
export default function TypeScale() {
  const [n, set] = useState(100)
  return (
    <div className="fg-typescale">
      <div className="sample-body">
        <section>
          <small>READER　 /　 TEXT SIZE</small>
          <div style={{ fontSize: n + "%" }}>
            <span>Sunday</span>
          </div>
          <div data-foot="" className="spread">
            <button aria-label="Smaller" disabled={n <= 80} onClick={() => set(n - 10)}>
              <Minus />
            </button>
            <button aria-label="Reset font size" onClick={() => set(100)}>
              {n}% · Reset
            </button>
            <button aria-label="Larger" disabled={n >= 140} onClick={() => set(n + 10)}>
              <Plus />
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-typescale{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#f8f3e8;color:#38231a;--tone:var(--fg-accent,#8c4728);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{text-align:center;width:20em}& small{color:var(--tone);font-weight:800}& section>div{display:grid;place-items:center;height:min(34cqh,6em);transition:font-size .18s;font-family:var(--fg-serif,Georgia)}& section>div span{font-size:3.2em;letter-spacing:-.06em}& [data-foot]{border-block:1px solid #38231a55;padding:.55em 0}& button:hover{background:#38231a12}
}
@media(prefers-reduced-motion:reduce){.fg-typescale *,.fg-typescale *::before,.fg-typescale *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
