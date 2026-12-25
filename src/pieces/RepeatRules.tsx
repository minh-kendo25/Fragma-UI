import { useState } from "react"
export default function RepeatRules() {
  const rows = ["Stretch", "Plan meals", "Pay rent"],
    options = ["Daily", "Weekly", "Monthly", "Never"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-repeatrules">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Reminders</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
              <span key={ids[i]} className="repeat" aria-hidden="true">
                ⟳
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
      <style>{`.fg-repeatrules{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#ffffff;background:radial-gradient(ellipse at 90% 10%,#86f8f059,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#122044;--accent:var(--fg-accent,#86f8f0);--tile:#ffffff19;--ink:#062f34;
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
& label.row{padding:.32em .45em;border:none;background:var(--tile);border-radius:.6em;justify-content:start}
& select{margin-left:auto;width:8em}
& label.row{border-radius:3em;position:relative}
& .repeat{font-size:1.7em;color:var(--accent);transition:transform .4s}
& label:focus-within .repeat{transform:rotate(180deg)}

& .repeat{animation:RepeatRulesFx0 calc(470ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:center}
}
@keyframes RepeatRulesFx0{from{rotate:-290deg}to{rotate:0deg}}
.fg-repeatrules section:not([data-motion]) :is(*),.fg-repeatrules section:not([data-motion]) *::before,.fg-repeatrules section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-repeatrules *,.fg-repeatrules *::before,.fg-repeatrules *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
