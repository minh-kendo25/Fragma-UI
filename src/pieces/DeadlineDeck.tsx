import { useState } from "react"
export default function DeadlineDeck() {
  const rows = ["Review brief", "Pay invoice", "Book studio"],
    options = ["Today", "Tomorrow", "Friday"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-deadlinedeck">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Due dates</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
              <b key={ids[i]} className="date">
                {["NOW", "+1", "FRI"][ids[i]]}
              </b>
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
      <style>{`.fg-deadlinedeck{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& select{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button,& select{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& option{background:#fff6e4;color:#291711}
& label{border-top:1px solid #8886;padding-top:.45em}& select{width:9em;color:var(--accent)}
& label.row{padding:.32em .45em;border:none;background:var(--tile);border-radius:.6em;justify-content:start}
& select{margin-left:auto;width:8em}
& label.row{background:#fff9;padding:.32em .45em}
& .date{background:#c93a22;color:white;padding:.45em;font-weight:750;border-radius:.3em;font-size:.84em}
& select{width:7.6em}
& .date{font:700 .84em monospace;background:#fff;border-top:.5em solid #c53420;color:#351814;box-shadow:0 2px #59381244;padding:.3em .5em}
& .date{animation:DeadlineDeckFx0 calc(470ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:top}
}
@keyframes DeadlineDeckFx0{from{transform:perspective(28em) rotateX(-82deg);opacity:.35}70%{transform:perspective(28em) rotateX(7deg)}}
.fg-deadlinedeck section:not([data-motion]) :is(*),.fg-deadlinedeck section:not([data-motion]) *::before,.fg-deadlinedeck section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-deadlinedeck *,.fg-deadlinedeck *::before,.fg-deadlinedeck *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
