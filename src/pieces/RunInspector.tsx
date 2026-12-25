import { useState } from "react"
export default function RunInspector() {
  const [n, set] = useState(0)
  const rows = ["200 OK · 92 rows", "Line 17 · Missing ID", "Paused · Fix parser"]

  return (
    <div className="fg-runinspector">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Run #502</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            Fetch
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Parse
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Store
          </button>
        </div>
        <div className="steps">
          {rows.map((x, i) => (
            <i key={x} className={i <= n ? "on" : ""} />
          ))}
        </div>
        <div key={n} className="tile" role="status">
          <strong>{rows[n].split(" · ")[0]}</strong>
          <span>{rows[n].split(" · ")[1]}</span>
        </div>
      </section>
      <style>{`.fg-runinspector{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151515;background:#eaecee;--accent:var(--fg-accent,#141414);--tile:#ffffff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.2em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}& .steps{display:flex;gap:.3em;margin:.8em 0}& .steps i{height:.34em;border-radius:1em;flex:1;background:var(--tile)}& .steps i.on{background:var(--accent)}
& .tile{display:flex;align-items:center;justify-content:space-between}& .tile strong{font-size:2em;color:var(--accent)}
& section{background:#152129;color:#dbf8eb;border-radius:.55em;font-family:monospace;padding:1em;box-shadow:0 .55em 1.4em #10203040;--accent:#b8fb78;--ink:#102022;--tile:#ffffff19}
& header:before{content:"";width:.7em;height:.7em;background:#ff755a;border-radius:50%;box-shadow:1.1em 0 #ffcf5e,2.2em 0 #76e7a6;margin-right:2em}
& .tile{border-left:.3em solid var(--accent)}
& .tile strong:before{content:"> ";color:var(--accent)}
& .steps{margin:.45em 0}

& .tile{animation:RunInspectorFx0 calc(350ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .tile{transform-origin:top}
& .tile strong{font-family:monospace}
& .tile strong:after{content:"_";color:var(--accent)}
& .tile strong:after{animation:RunInspectorFx66 calc(360ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;animation-iteration-count:2}
}
@keyframes RunInspectorFx0{from{opacity:.2;transform:scaleY(.5)}}
@keyframes RunInspectorFx66{50%{opacity:0}}
.fg-runinspector section:not([data-motion]) :is(*),.fg-runinspector section:not([data-motion]) *::before,.fg-runinspector section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-runinspector *,.fg-runinspector *::before,.fg-runinspector *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
