import { useState } from "react"
export default function RoomGrid() {
  const rows = ["Lake", "Sun", "Hill"],
    cols = ["9 AM", "10 AM", "11 AM"]
  const [flags, set] = useState([true, true, false, false, true, false, false, true, true])
  return (
    <div className="fg-roomgrid">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Meeting rooms</strong>
          <output>{flags.filter(Boolean).length} / 9</output>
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
      <style>{`.fg-roomgrid{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151a37;background:#fafbff;--accent:var(--fg-accent,#3649da);--tile:#e9ecff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.48em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .matrix{display:grid;grid-template-columns:1.55fr repeat(3,1fr);gap:.42em;align-items:center;text-align:center}& .matrix div{display:contents}& .matrix b{text-align:left;font-weight:550} & button{padding:.25em}
& button{border-radius:.28em}& button[aria-pressed=true]{box-shadow:inset 0 -.19em #0002}
&{background:#273fbc;color:white;--tile:#ffffff18}
& .matrix{gap:.3em;padding:.5em;border:1px solid #fff6}
& .matrix button{height:2.6em;border:1px solid #fff7;border-radius:0}
& .matrix button[aria-pressed=true]{background:#bffb97;color:#11293c;border-radius:0 1.2em 0 0}
& .matrix b{font-family:monospace}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}

& button[aria-pressed=true]{animation:RoomGridFx0 calc(380ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:left}
}
@keyframes RoomGridFx0{from{transform:perspective(9em) rotateY(86deg)}65%{transform:perspective(9em) rotateY(-10deg)}}
.fg-roomgrid section:not([data-motion]) :is(*),.fg-roomgrid section:not([data-motion]) *::before,.fg-roomgrid section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-roomgrid *,.fg-roomgrid *::before,.fg-roomgrid *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
