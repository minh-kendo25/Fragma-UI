import { useState } from "react"
export default function QuietHours() {
  const rows = ["General", "Mentions", "Daily digest"],
    options = ["Live", "1 hour", "8 hours", "1 day"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-quiethours">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Do not disturb</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div key={ids.join()} className="visual" aria-hidden="true">
          <span />
        </div>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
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
      <style>{`.fg-quiethours{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#ffffff;background:radial-gradient(ellipse at 90% 10%,#86f8f059,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#122044;--accent:var(--fg-accent,#86f8f0);--tile:#ffffff19;--ink:#062f34;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;border:1px solid #ffffff55;border-radius:1.5em;padding:1em;background:#ffffff0d;box-shadow:inset 0 1px 1px #ffffff75,0 .7em 1em #10102030;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& select{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.1em;}
& button,& select{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& option{background:#122044;color:#ffffff}
& label{border-top:1px solid #8886;padding-top:.45em}& select{width:9em;color:var(--accent)}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
&{background:radial-gradient(ellipse at 75% 10%,#6f5399,transparent 60%),#121637}
& .visual{float:right;width:3em;height:3em;border-radius:50%;box-shadow:-.8em .4em #fff5c5;position:absolute;top:1.5em;right:2em}
& section{width:23em;position:relative;padding:1.2em;background:radial-gradient(#fff3 .6px,transparent 1px) 0 0/14px 14px}
& header{display:block}
& header small{display:block;color:var(--accent);margin-top:.35em}
& label{border:0}
& .visual{top:1em;right:1.6em;width:2.6em;height:2.6em}
& .visual{animation:QuietHoursFx0 calc(560ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes QuietHoursFx0{from{rotate:-85deg;translate:0 45%;opacity:.2}70%{rotate:12deg}}
.fg-quiethours section:not([data-motion]) :is(*),.fg-quiethours section:not([data-motion]) *::before,.fg-quiethours section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-quiethours *,.fg-quiethours *::before,.fg-quiethours *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
