import { useState } from "react"
export default function TriggerMap() {
  const rows = ["New order", "Refund", "Trial ends"],
    options = ["Notify", "Archive", "Send email", "Skip"]
  const [ids, change] = useState([0, 1, 2])
  return (
    <div className="fg-triggermap">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>When → Then</strong>
          <small role="status">
            {ids.filter((x) => x === 0).length} · {options[0]}
          </small>
        </header>
        <div className="stack">
          {rows.map((x, i) => (
            <label className="row" key={x}>
              {x}
              <span key={ids[i]} className="wire" aria-hidden="true" />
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
      <style>{`.fg-triggermap{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffaff;background:radial-gradient(ellipse at 90% 10%,#ffd4fc59,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#2e1557;--accent:var(--fg-accent,#ffd4fc);--tile:#ffffff1f;--ink:#371749;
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
& option{background:#2e1557;color:#fffaff}
& label{border-top:1px solid #8886;padding-top:.45em}& select{width:9em;color:var(--accent)}
& label.row{display:grid;grid-template-columns:1fr 3em 1fr;border:0;padding:.4em;background:#16082c77;border-radius:.6em}
& select{width:100%;border:1px solid #fff4}
& .wire{height:.18em;background:currentColor;position:relative;color:var(--accent)}
& .wire:after{content:"";position:absolute;width:.6em;height:.6em;background:currentColor;border-radius:50%;top:-.21em;left:0;transition:left .3s}
& label:focus-within .wire:after{left:85%}
& label.row{grid-template-columns:1fr 2em 8.9em}
& select{padding-left:.55em}
& .wire{background:linear-gradient(90deg,#ac88f6,#ffddff);height:2px}
& .wire:before{content:"";position:absolute;top:-.2em;left:0;width:40%;height:.5em;border-radius:2em;background:white;box-shadow:0 0 .65em #ffa4ff;opacity:0}
& .wire:before{animation:TriggerMapFx0 calc(520ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes TriggerMapFx0{0%{opacity:0;translate:0 0}30%,74%{opacity:1}100%{opacity:0;translate:180% 0}}
.fg-triggermap section:not([data-motion]) :is(*),.fg-triggermap section:not([data-motion]) *::before,.fg-triggermap section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-triggermap *,.fg-triggermap *::before,.fg-triggermap *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
