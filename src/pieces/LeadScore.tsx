import { useState } from "react"
export default function LeadScore() {
  const [scores, rate] = useState([4, 3, 5])
  return (
    <div className="fg-leadscore">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Oak · Lead fit</strong>
          <output className="accent">{(scores.reduce((a, b) => a + b) / 3).toFixed(1)} / 5</output>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path
              d="M50 5 93 78H7Z M50 25 76 68H24Z M50 42 61 60H39Z"
              fill="none"
              stroke="currentColor"
              opacity=".45"
            />
            <path
              style={
                {
                  d:
                    'path("M50 ' +
                    (54 - scores[0] * 9.8) +
                    " L" +
                    (50 + scores[1] * 8.6) +
                    " " +
                    (54 + scores[1] * 4.8) +
                    " L" +
                    (50 - scores[2] * 8.6) +
                    " " +
                    (54 + scores[2] * 4.8) +
                    ' Z")',
                } as React.CSSProperties
              }
              d={
                "M50 " +
                (54 - scores[0] * 9.8) +
                " L" +
                (50 + scores[1] * 8.6) +
                " " +
                (54 + scores[1] * 4.8) +
                " L" +
                (50 - scores[2] * 8.6) +
                " " +
                (54 + scores[2] * 4.8) +
                " Z"
              }
              fillOpacity=".52"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              key={scores.join()}
              cx="50"
              cy="54"
              r="40"
              fill="none"
              stroke="currentColor"
              opacity="0"
            />
          </svg>
        </div>
        <div className="stack">
          {["Fit", "Budget", "Intent"].map((x, i) => (
            <div key={x} className="row">
              <span>{x}</span>
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  type="button"
                  key={v}
                  aria-label={x + " " + v}
                  aria-pressed={scores[i] === v}
                  className={v <= scores[i] ? "on" : ""}
                  onClick={() => rate(scores.map((a, j) => (j === i ? v : a)))}
                >
                  {v}
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-leadscore{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.9em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .accent{color:var(--accent)}
& span{flex:1}& button{padding:.25em;width:2em;border-radius:50%}& .stack{gap:.78em}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& section{position:relative;width:24em;padding-right:8em}
& .visual{position:absolute;width:7em;right:0;top:50%;transform:translateY(-50%);color:var(--accent)}
& .row{gap:.12em}
& .row button{font-size:.9em;padding:0;min-width:2em}
& header output{display:none}
& .visual{width:7.8em}
& .row button[aria-pressed=true]{outline:1px solid var(--accent)}
& header output{display:block;position:absolute;right:2.2em;bottom:0}
& .visual{top:44%}
& .visual path{transition:d .34s cubic-bezier(.2,.88,.26,1.24)}
& .visual circle{animation:LeadScoreFx0 calc(530ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:center}
}
@keyframes LeadScoreFx0{from{scale:.2;opacity:.8}to{scale:1.12;opacity:0}}
.fg-leadscore section:not([data-motion]) :is(*),.fg-leadscore section:not([data-motion]) *::before,.fg-leadscore section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-leadscore *,.fg-leadscore *::before,.fg-leadscore *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
