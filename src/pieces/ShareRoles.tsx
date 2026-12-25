import { useState } from "react"
export default function ShareRoles() {
  const rows = ["Noa", "Kim", "Eden"],
    options = ["Viewer", "Editor", "Blocked"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-shareroles">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Brief.pdf</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
              <span
                aria-hidden="true"
                style={{
                  background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][i],
                }}
                key={ids[i]}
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
              {x}
              <select
                aria-label={x}
                value={ids[i]}
                onChange={(e) => change(ids.map((a, j) => (i === j ? Number(e.target.value) : a)))}
              >
                {options.map((o, k) => (
                  <option key={o} value={k}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </section>
      <style>{`.fg-shareroles{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#401a4f;background:#ffe1ec;--accent:var(--fg-accent,#62248e);--tile:#fff6fa;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& select{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.4em;}
& button,& select{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& option{background:#ffe1ec;color:#401a4f}
& label{border-top:1px solid #8886;padding-top:.45em}& select{width:9em;color:var(--accent)}
& .portrait{display:inline-flex;overflow:hidden;border-radius:50%;width:2.4em;aspect-ratio:1;flex:none}
& .portrait svg{width:100%}
& label.row{padding:.32em .45em;border:none;background:var(--tile);border-radius:.6em;justify-content:start}
& select{margin-left:auto;width:8em}
& label.row{background:#fff8}
& header strong:before{content:"PDF";color:white;background:#b32739;border-radius:.3em;margin-right:.6em;padding:.4em;font:700 .65em monospace}

& .portrait{animation:ShareRolesFx0 calc(470ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:center}
}
@keyframes ShareRolesFx0{from{transform:perspective(10em) rotateY(-100deg)}}
.fg-shareroles section:not([data-motion]) :is(*),.fg-shareroles section:not([data-motion]) *::before,.fg-shareroles section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-shareroles *,.fg-shareroles *::before,.fg-shareroles *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
