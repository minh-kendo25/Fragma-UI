import { useState } from "react"
export default function ShiftRoster() {
  const rows = ["Mai Nguyen", "Joe Hale", "Alex Kim"],
    options = ["Morning", "Evening", "Night", "Off"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-shiftroster">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Shift planner</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
              <span
                key={ids[i]}
                className="sky"
                style={{
                  background: [
                    "radial-gradient(circle,#ffdf78 32%,#70cfee 34%)",
                    "linear-gradient(#7951af,#ff8659 60%,#341f4b 61%)",
                    "radial-gradient(circle at 65% 28%,#28326e 32%,transparent 34%),radial-gradient(circle,#fff 40%,#28326e 42%)",
                    "#666",
                  ][ids[i]],
                }}
              />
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
      <style>{`.fg-shiftroster{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& select{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.55em;}
& button,& select{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& option{background:#151619;color:#fafaf9}
& label{border-top:1px solid #8886;padding-top:.45em}& select{width:9em;color:var(--accent)}
& label.row{padding:.32em .45em;border:none;background:var(--tile);border-radius:.6em;justify-content:start}
& select{margin-left:auto;width:8em}
& .sky{width:2.5em;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1px #fff3}
& label.row{border-left:2px solid var(--accent)}

& .sky{animation:ShiftRosterFx0 calc(470ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:center}
}
@keyframes ShiftRosterFx0{from{rotate:-150deg;scale:.5;opacity:.2}}
.fg-shiftroster section:not([data-motion]) :is(*),.fg-shiftroster section:not([data-motion]) *::before,.fg-shiftroster section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-shiftroster *,.fg-shiftroster *::before,.fg-shiftroster *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
