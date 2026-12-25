import { useState } from "react"
export default function UnreadSweep() {
  const rows = ["Design mention", "Build succeeded", "Payment arrived"]
  const [ids, mark] = useState<number[]>([])
  const [hidden, save] = useState<number[]>([])
  return (
    <div className="fg-unreadsweep">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Unread</strong>
          <small key={hidden.length}>{ids.length} selected</small>
        </header>
        <div className="stack">
          {rows.map((x, i) =>
            hidden.includes(i) ? null : (
              <label key={x}>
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
              Read ({ids.length})
            </button>
          </div>
        </div>
      </section>
      <style>{`.fg-unreadsweep{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.22em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& label{display:flex;gap:.55em;align-items:center}& input{margin:0;width:1.25em;accent-color:var(--accent)}
& label{border:1px solid #dcdcd0;border-radius:.6em;background:white;box-shadow:0 .12em #0001;padding:.2em .6em}
& label:before{content:"";width:.7em;height:.7em;background:var(--accent);border-radius:50%}
& label:has(:checked){background:#c4f2da}
& label input{order:2;margin-left:auto}
& header small,& header output{background:var(--accent);color:var(--ink);border-radius:2em;padding:.35em .8em;font-weight:750}

& header small{animation:UnreadSweepFx0 calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& label:has(:checked):before{animation:UnreadSweepFx83 calc(290ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards}
& label:has(:checked):before{opacity:0}
& label{transition:background .3s}
}
@keyframes UnreadSweepFx0{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
@keyframes UnreadSweepFx83{from{opacity:1}to{scale:2;opacity:0}}
.fg-unreadsweep section:not([data-motion]) :is(*),.fg-unreadsweep section:not([data-motion]) *::before,.fg-unreadsweep section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-unreadsweep *,.fg-unreadsweep *::before,.fg-unreadsweep *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
