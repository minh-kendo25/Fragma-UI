import { useState } from "react"
export default function MergeGate() {
  const rows = ["Unit tests passed", "Two approvals", "Conflicts resolved"]
  const [done, set] = useState<number[]>([0, 2])
  return (
    <div className="fg-mergegate">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Pull request #82</strong>
          <output>
            {done.length === rows.length ? "Ready · " : ""}
            {done.length} / {rows.length}
          </output>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              d="M22 10V90M74 22Q74 61 22 68"
              strokeDasharray="100"
              style={{
                strokeDashoffset: (3 - done.length) * 19,
                transition: "stroke-dashoffset .3s",
              }}
            />
            {[
              [22, 10],
              [74, 22],
              [22, 88],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="11"
                stroke="currentColor"
                strokeWidth="4"
                fill={done.includes(i) ? "currentColor" : "var(--ink)"}
              />
            ))}
            <path
              key={done.join()}
              d="M74 22Q74 61 22 68L22 88"
              fill="none"
              stroke="white"
              strokeWidth="4"
              pathLength="100"
              strokeDasharray="15 100"
              opacity="0"
            />
          </svg>
        </div>
        <div className="meter">
          <i style={{ width: (100 * done.length) / rows.length + "%" }} />
        </div>
        <div className="stack">
          {rows.map((x, i) => (
            <label key={x}>
              <input
                type="checkbox"
                checked={done.includes(i)}
                onChange={(e) => set(e.target.checked ? [...done, i] : done.filter((y) => y !== i))}
              />
              <span>{x}</span>
            </label>
          ))}
        </div>
      </section>
      <style>{`.fg-mergegate{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.55em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& label{display:flex;align-items:center;gap:.55em;cursor:pointer}& input{accent-color:var(--accent);width:1.3em;margin:0}& input:checked+span{text-decoration:line-through;opacity:.64}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& section{position:relative;width:24em;padding-right:8em}
& .visual{position:absolute;width:7em;right:0;top:50%;transform:translateY(-50%);color:var(--accent)}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& .visual{padding:.55em}
& .meter{height:.24em}
& header strong{font:700 1.23em monospace}

& .visual path:last-child{animation:MergeGateFx0 calc(610ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes MergeGateFx0{0%{stroke-dashoffset:16;opacity:0}25%,75%{opacity:1}100%{stroke-dashoffset:-100;opacity:0}}
.fg-mergegate section:not([data-motion]) :is(*),.fg-mergegate section:not([data-motion]) *::before,.fg-mergegate section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-mergegate *,.fg-mergegate *::before,.fg-mergegate *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
