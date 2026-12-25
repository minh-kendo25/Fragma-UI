import { useState } from "react"
export default function FirstDay() {
  const rows = ["Issue laptop", "Invite to team", "Schedule intro", "Meet mentor"]
  const [done, set] = useState<number[]>([0])
  return (
    <div className="fg-firstday">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Welcome, Nia</strong>
          <output>
            {done.length} / {rows.length}
          </output>
        </header>
        <div className="visual" aria-hidden="true">
          <span
            aria-hidden="true"
            style={{
              background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][1],
            }}
            key={done.length}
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
          <b>TEAM / 01</b>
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
      <style>{`.fg-firstday{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#ffffff;background:radial-gradient(ellipse at 90% 10%,#86f8f059,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#122044;--accent:var(--fg-accent,#86f8f0);--tile:#ffffff19;--ink:#062f34;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;border:1px solid #ffffff55;border-radius:1.5em;padding:1em;background:#ffffff0d;box-shadow:inset 0 1px 1px #ffffff75,0 .7em 1em #10102030;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.1em;}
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
& .portrait{display:inline-flex;overflow:hidden;border-radius:50%;width:2.4em;aspect-ratio:1;flex:none}
& .portrait svg{width:100%}
& section{padding-left:7.8em;padding-right:1em}
& .visual{left:.6em;width:6.6em;text-align:center}
& .portrait{width:5.6em;border:3px solid white}
& .visual b{display:block;letter-spacing:.09em;margin-top:.8em;font-size:.8em}
& header strong{font-size:1.22em}

& label span{position:relative}
& input:checked+span{text-decoration:none}
& input:checked+span:after{content:"";position:absolute;top:52%;height:2px;background:var(--accent);left:0;right:0;transform-origin:left;rotate:-2deg}
& input:checked+span:after{animation:FirstDayFx0 calc(320ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .portrait{animation:FirstDayFx53 calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes FirstDayFx0{from{scale:0 1}to{scale:1 1}}
@keyframes FirstDayFx53{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
.fg-firstday section:not([data-motion]) :is(*),.fg-firstday section:not([data-motion]) *::before,.fg-firstday section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-firstday *,.fg-firstday *::before,.fg-firstday *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
