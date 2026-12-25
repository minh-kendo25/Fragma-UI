import { useState } from "react"
export default function MeetingRSVP() {
  const rows = ["10:00 Demo", "12:30 Lunch", "15:00 Sync"],
    options = ["Going", "Maybe", "Decline"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-meetingrsvp">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Invitations</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
              {x}
              <span key={ids[i]} aria-hidden="true" className="glyph">
                {["✓", "?", "×"][ids[i]]}
              </span>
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
      <style>{`.fg-meetingrsvp{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151515;background:#eaecee;--accent:var(--fg-accent,#141414);--tile:#ffffff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& select{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.2em;}
& button,& select{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& option{background:#eaecee;color:#151515}
& label{border-top:1px solid #8886;padding-top:.45em}& select{width:9em;color:var(--accent)}
& label.row{padding:.5em .6em;background:white;border:0;border-radius:.45em;border-left:.45em solid #1b8771;font-weight:700}
& label:has(select option:nth-child(2):checked){border-color:#f19830}
& label:has(select option:nth-child(3):checked){border-color:#da4052}
& select{border-radius:1em;background:#edf0f3}
& header strong{font-size:1.8em;letter-spacing:-.06em}

& .glyph{margin-left:auto;font-weight:800;color:currentColor;font-size:1.22em}
& select{margin-left:0;width:7.6em}
& .glyph{animation:MeetingRSVPFx0 calc(380ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes MeetingRSVPFx0{from{scale:1.65;opacity:0}48%{scale:.89;opacity:1}72%{scale:1.08}}
.fg-meetingrsvp section:not([data-motion]) :is(*),.fg-meetingrsvp section:not([data-motion]) *::before,.fg-meetingrsvp section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-meetingrsvp *,.fg-meetingrsvp *::before,.fg-meetingrsvp *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
