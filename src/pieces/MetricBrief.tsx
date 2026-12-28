import { useState } from "react"
export default function MetricBrief() {
  const [n, set] = useState(0)
  const rows = ["426 · 24 sales", "2,109 · 169 sales", "8,241 · 527 sales"]

  return (
    <div className="fg-metricbrief">
      <section>
        <header>
          <strong>Active users</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            Today
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Week
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Month
          </button>
        </div>
        <div className="steps">
          {rows.map((x, i) => (
            <i key={x} className={i <= n ? "on" : ""} />
          ))}
        </div>
        <div className="tile" role="status">
          <strong key={n}>{rows[n].split(" · ")[0]}</strong>
          <span key={rows[n]}>{rows[n].split(" · ")[1]}</span>
        </div>
      </section>
      <style>{`.fg-metricbrief{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.22em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}& .steps{display:flex;gap:.3em;margin:.8em 0}& .steps i{height:.34em;border-radius:1em;flex:1;background:var(--tile)}& .steps i.on{background:var(--accent)}
& .tile{display:flex;align-items:center;justify-content:space-between}& .tile strong{font-size:2em;color:var(--accent)}
}
.fg-metricbrief .tile>* {display:inline-block;animation:MetricBriefRead calc(280ms / var(--fg-rate,1)) ease-out backwards}
.fg-metricbrief .tile span {animation-delay:calc(55ms / var(--fg-rate,1))}
.fg-metricbrief .steps i {transition:background-color calc(210ms / var(--fg-rate,1))}
@keyframes MetricBriefRead {from{opacity:0;translate:0 .3em}}
@media(prefers-reduced-motion:reduce){.fg-metricbrief *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
