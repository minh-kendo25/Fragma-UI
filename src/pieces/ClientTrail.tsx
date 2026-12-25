import { useState } from "react"
export default function ClientTrail() {
  const [n, set] = useState(0)
  const rows = ["Apr 04 · Asked for trial", "Apr 06 · Quote sent", "Apr 11 · Pilot agreed"]

  return (
    <div className="fg-clienttrail">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Luna Studio</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 220 42" fill="currentColor">
            <path d="M35 21H185" stroke="currentColor" strokeDasharray="2 3" />
            {[35, 110, 185].map((x) => (
              <circle key={x} cx={x} cy="21" r="5" />
            ))}
            <circle
              cx={35 + n * 75}
              cy="21"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            Call
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Email
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Visit
          </button>
        </div>

        <div key={n} className="tile" role="status">
          <b key={n}>{["04", "06", "11"][n]}</b>
          <span>{rows[n]}</span>
        </div>
      </section>
      <style>{`.fg-clienttrail{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}
& .tile{display:flex;align-items:center;gap:.8em;margin-top:.8em;padding:1em}& .tile span{min-width:0;overflow-wrap:anywhere}& .tile b{display:grid;place-items:center;background:var(--accent);color:var(--ink);flex:0 0 2.4em;width:2.4em;aspect-ratio:1;line-height:1;border-radius:50%;font-size:1.4em;animation:ClientTrailPop calc(240ms / var(--fg-rate,1)) ease-out}@keyframes ClientTrailPop{from{transform:scale(.72)}}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{height:4em;color:var(--accent)}
& .visual circle{transition:cx .32s}
& .tile{border-radius:0;border-bottom:2px solid currentColor}

& .tile{animation:ClientTrailFx0 calc(350ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .tile b{animation:ClientTrailFx71 calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes ClientTrailFx0{from{opacity:.2;transform:translateY(-40%)}}
@keyframes ClientTrailFx71{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
.fg-clienttrail section:not([data-motion]) :is(*),.fg-clienttrail section:not([data-motion]) *::before,.fg-clienttrail section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-clienttrail *,.fg-clienttrail *::before,.fg-clienttrail *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
