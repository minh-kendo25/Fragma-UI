import { useState } from "react"
import { Trash2, Undo2, FileText } from "lucide-react"
export default function BinUndo() {
  const [gone, set] = useState(false)
  return (
    <div className="fg-binundo">
      <div className="sample-body">
        <section>
          <small>DRAFTS　/　{gone ? "00" : "01"}</small>
          <div className="spread" aria-live="polite">
            {gone ? (
              <span>Draft moved to trash</span>
            ) : (
              <span className="row">
                <FileText />
                Launch notes.md
              </span>
            )}
            <button onClick={() => set(!gone)} aria-label={gone ? "Undo" : "Delete draft"}>
              {gone ? (
                <>
                  <Undo2 />
                  Undo
                </>
              ) : (
                <Trash2 />
              )}
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-binundo{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#e8e8ee;color:#171721;--tone:var(--fg-accent,#f86049);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:21em}& small{font-weight:750}& .spread{margin-top:.7em;background:white;padding:1em;border-radius:1.25em;box-shadow:0 .8em 2em #24233318;transition:background-color .2s}& .spread:has(span:not(.row)){background:#191921;color:white}& button{background:#ffe4df;color:#a42919}& button:has(.lucide-undo-2){background:var(--tone);color:#180702}& span{animation:BinUndoIn calc(320ms / var(--fg-rate,1)) ease-out}
}
@keyframes BinUndoIn{from{opacity:0;transform:translateY(.6em)}}
@media(prefers-reduced-motion:reduce){.fg-binundo *,.fg-binundo *::before,.fg-binundo *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
