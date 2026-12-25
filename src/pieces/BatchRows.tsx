import { useState } from "react"
export default function BatchRows() {
  const rows = ["A01 · Clay", "A02 · Dune", "A03 · Kind"]
  const [ids, mark] = useState<number[]>([])
  const [hidden, save] = useState<number[]>([])
  return (
    <div className="fg-batchrows">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Accounts</strong>
          <small key={hidden.length}>{ids.length} selected</small>
        </header>
        <div className="stack">
          {rows.map((x, i) =>
            hidden.includes(i) ? null : (
              <label key={x}>
                <span
                  aria-hidden="true"
                  style={{
                    background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][i],
                  }}
                  className="portrait"
                >
                  <svg viewBox="0 0 100 100" fill="currentColor">
                    <circle cx="50" cy="49" r="26" fill="#ffe3c3" />
                    <path
                      d="M9 100Q20 68 50 69Q80 68 92 100M22 49Q14 9 49 11T78 51L60 30Q46 46 22 49"
                      fill="#26213b"
                    />
                    <path
                      stroke="#241e36"
                      fill="none"
                      strokeWidth="4"
                      d="M43 48v5m16-5v5M45 60q5 5 10 0"
                    />
                  </svg>
                </span>
                <input
                  type="checkbox"
                  checked={ids.includes(i)}
                  onChange={(e) =>
                    mark(e.target.checked ? [...ids, i] : ids.filter((v) => v !== i))
                  }
                />
                {x}
              </label>
            ),
          )}
          <div className="row">
            <button
              type="button"
              onClick={() => {
                save([])
                mark([])
              }}
            >
              Reset
            </button>
            <button
              type="button"
              className="on"
              disabled={!ids.length}
              onClick={() => {
                save([...hidden, ...ids])
                mark([])
              }}
            >
              Archive ({ids.length})
            </button>
          </div>
        </div>
      </section>
      <style>{`.fg-batchrows{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& label{display:flex;gap:.55em;align-items:center}& input{margin:0;width:1.25em;accent-color:var(--accent)}
& section{background:#fffdf3;color:#241e19;box-shadow:0 .45em 1em #0003;padding:1em;border-radius:.2em}
& header{border-bottom:1px dashed;padding-bottom:.55em}
& .portrait{display:inline-flex;overflow:hidden;border-radius:50%;width:2.4em;aspect-ratio:1;flex:none}
& .portrait svg{width:100%}
& label{gap:.75em;border-bottom:1px dotted #7666;padding:.15em}
& label:has(:checked){background:#ffd58d}
& .portrait{width:1.85em}
& section{padding:.72em}
& header small{animation:BatchRowsFx0 calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& label{transition:translate .22s}
& label:has(:checked){translate:.4em 0}
& label:has(:checked) .portrait{animation:BatchRowsFx81 calc(360ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes BatchRowsFx0{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
@keyframes BatchRowsFx81{from{rotate:-120deg;scale:.2}}
.fg-batchrows section:not([data-motion]) :is(*),.fg-batchrows section:not([data-motion]) *::before,.fg-batchrows section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-batchrows *,.fg-batchrows *::before,.fg-batchrows *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
