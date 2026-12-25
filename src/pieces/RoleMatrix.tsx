import { useState } from "react"
export default function RoleMatrix() {
  const rows = ["Owner", "Editor", "Guest"],
    cols = ["Add", "Edit", "Export"]
  const [flags, set] = useState([true, true, false, false, true, false, false, true, true])
  return (
    <div className="fg-rolematrix">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Permissions</strong>
          <output key={flags.join()}>{flags.filter(Boolean).length} / 9</output>
        </header>
        <div className="matrix">
          <span />
          {cols.map((x) => (
            <small key={x}>{x}</small>
          ))}
          {rows.map((x, i) => (
            <div key={x}>
              <b>{x}</b>
              {cols.map((y, j) => {
                let k = i * 3 + j
                return (
                  <button
                    type="button"
                    key={y}
                    aria-label={x + " " + y}
                    aria-pressed={flags[k]}
                    onClick={() => set(flags.map((a, l) => (l === k ? !a : a)))}
                  >
                    {flags[k] ? "✓" : "–"}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-rolematrix{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151515;background:#eaecee;--accent:var(--fg-accent,#141414);--tile:#ffffff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.2em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .matrix{display:grid;grid-template-columns:1.55fr repeat(3,1fr);gap:.42em;align-items:center;text-align:center}& .matrix div{display:contents}& .matrix b{text-align:left;font-weight:550} & button{padding:.25em}
& .matrix button{border-radius:2em;width:3.4em;justify-self:center;font-size:1em;text-align:right;padding:.25em .55em;background:#bfc5c9;color:transparent;position:relative}
& .matrix button:before{position:absolute;content:"";left:.27em;width:1.55em;height:1.55em;top:.28em;background:white;border-radius:50%;box-shadow:0 2px 3px #0003;transition:transform .18s}
& .matrix button[aria-pressed=true]{color:transparent;background:#156353}
& button[aria-pressed=true]:before{transform:translateX(1.31em)}
& button:focus-visible{outline-color:#e06928}
& header small,& header output{background:var(--accent);color:var(--ink);border-radius:2em;padding:.35em .8em;font-weight:750}
& .matrix button:focus-visible{outline:2px solid #fe7228;outline-offset:1px}
& .matrix button:before{transition:transform .34s cubic-bezier(.32,1.75,.46,1)}
& .matrix button{transition:background .24s}
& output{animation:RoleMatrixFx0 calc(290ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes RoleMatrixFx0{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
.fg-rolematrix section:not([data-motion]) :is(*),.fg-rolematrix section:not([data-motion]) *::before,.fg-rolematrix section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-rolematrix *,.fg-rolematrix *::before,.fg-rolematrix *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
