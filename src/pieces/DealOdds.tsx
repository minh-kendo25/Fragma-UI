import { useState } from "react"
export default function DealOdds() {
  const [n, set] = useState(65)
  return (
    <div className="fg-dealodds">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Forecast</strong>
          <small>Win rate</small>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <circle
              cx="50"
              cy="50"
              r="43"
              fill="none"
              stroke="currentColor"
              opacity=".15"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r="43"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="10"
              pathLength="100"
              strokeDasharray={(n / 100) * 100 + " 100"}
              transform="rotate(-90 50 50)"
              style={{ transition: "stroke-dasharray .3s" }}
            />
            <text key={n} x="50" y="59" fontWeight="800" fontSize="26" textAnchor="middle">
              {n}%
            </text>
          </svg>
        </div>
        <output className="value">{"$" + (120 * n).toLocaleString("en-US")}</output>
        <div>Potential $12,000 × {n}%</div>
        <input
          aria-label="Win rate"
          type="range"
          min="0"
          max="100"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
        <div className="row">
          <small>0</small>
          <b className="accent">{n} %</b>
          <small>100</small>
        </div>
      </section>
      <style>{`.fg-dealodds{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .accent{color:var(--accent)}
& input{width:100%;accent-color:var(--accent);margin:.8em 0;padding:0}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& .visual{float:right;width:7.2em;color:var(--accent)}
& .value{color:var(--accent);font-size:3em}
& input{display:block;clear:both}
& .visual{height:6em;width:6em}
& .visual text{animation:DealOddsFx0 calc(300ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:center}
}
@keyframes DealOddsFx0{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
.fg-dealodds section:not([data-motion]) :is(*),.fg-dealodds section:not([data-motion]) *::before,.fg-dealodds section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-dealodds *,.fg-dealodds *::before,.fg-dealodds *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
