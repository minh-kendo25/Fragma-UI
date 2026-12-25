import { useState } from "react"
export default function SwimlaneLens() {
  const [n, set] = useState(0)

  const rows = ["UI-28 · Prototype → QA", "UX-12 · Interviews → Mina", "UI-31 · Icons → Dev"]

  return (
    <div className="fg-swimlanelens">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.changed = "true"
        }}
      >
        <header>
          <strong>Design queue</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 220 50" fill="currentColor">
            <path d="M0 25H220" stroke="currentColor" strokeDasharray="4 3" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={"translate(" + (40 + 70 * i) + " 25)"}>
                <rect x="-23" y="-21" width="46" height="42" rx="6" opacity={n === i ? 1 : 0.2} />
                <path d="M-15 -10h30M-15 0H7M-15 10H0" stroke="var(--ink)" strokeWidth="4" />
              </g>
            ))}
          </svg>
        </div>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            Mina
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Owen
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Linh
          </button>
        </div>
        <div className="steps">
          {rows.map((x, i) => (
            <i key={x} className={i <= n ? "on" : ""} />
          ))}
        </div>
        <div className="tile" role="status">
          <strong key={n}>{rows[n]}</strong>
        </div>
      </section>
      <style>{`.fg-swimlanelens{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#ffffff;background:radial-gradient(ellipse at 90% 10%,#86f8f059,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#122044;--accent:var(--fg-accent,#86f8f0);--tile:#ffffff19;--ink:#062f34;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;border:1px solid #ffffff55;border-radius:1.5em;padding:1em;background:#ffffff0d;box-shadow:inset 0 1px 1px #ffffff75,0 .7em 1em #10102030;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.1em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}& .steps{display:flex;gap:.3em;margin:.8em 0}& .steps i{height:.34em;border-radius:1em;flex:1;background:var(--tile)}& .steps i.on{background:var(--accent)}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& .visual{height:4em;color:var(--accent);margin-bottom:1em}
& .tile{border-left:.4em solid var(--accent)}
& .tile strong{font-size:1.22em}
& .visual{height:3.25em;margin-bottom:.65em}
& .visual rect{transition:opacity .16s ease-out}& .steps i{transition:background-color .16s}& .tile strong{display:block}& section[data-changed=true] .tile strong{animation:SwimlaneIn calc(160ms / var(--fg-rate,1)) ease-out}
}
@keyframes SwimlaneIn{from{opacity:.72;transform:translateY(.15em)}}
@media(prefers-reduced-motion:reduce){.fg-swimlanelens *,.fg-swimlanelens *::before,.fg-swimlanelens *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
