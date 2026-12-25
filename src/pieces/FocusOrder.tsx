import { useState } from "react"
export default function FocusOrder() {
  const [queue, sort] = useState(["Plan · 10m", "Code · 45m", "Break · 5m", "Test · 20m"])
  return (
    <div className="fg-focusorder">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Deep work</strong>
          <small>PRIORITY</small>
        </header>
        <div key={queue[0]} className="visual" aria-hidden="true">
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
              strokeDasharray={(Number(queue[0].split(" · ")[1].slice(0, -1)) / 60) * 100 + " 100"}
              transform="rotate(-90 50 50)"
              style={{ transition: "stroke-dasharray .3s" }}
            />
            <text x="50" y="59" fontWeight="800" fontSize="26" textAnchor="middle">
              {queue[0].split(" · ")[1]}
            </text>
          </svg>
          <b>UP FIRST</b>
        </div>
        <div className="stack">
          {queue.map((item, i) => (
            <div className="row" key={item}>
              <b className="accent">0{i + 1}</b>
              <span>{item}</span>
              {[-1, 1].map((d) => (
                <button
                  type="button"
                  key={d}
                  disabled={!queue[i + d]}
                  aria-label={(d < 0 ? "Raise " : "Lower ") + item}
                  onClick={(e) => {
                    const a = [...queue]
                    a.splice(i, 1)
                    a.splice(i + d, 0, item)
                    const row = e.currentTarget.parentElement
                    const neighbor = d < 0 ? row?.previousElementSibling : row?.nextElementSibling
                    if (
                      row &&
                      neighbor &&
                      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ) {
                      const dy =
                        neighbor.getBoundingClientRect().top - row.getBoundingClientRect().top
                      for (const [el, offset] of [
                        [row, -dy],
                        [neighbor, dy],
                      ] as const) {
                        el.animate(
                          [
                            {
                              translate: "0 " + offset + "px",
                              scale: el === row ? "1.04" : "0.97",
                            },
                            { translate: "0 0", scale: "1" },
                          ],
                          { duration: 300, easing: "cubic-bezier(.2,.85,.2,1)" },
                        )
                      }
                    }
                    sort(a)
                  }}
                >
                  {d < 0 ? "↑" : "↓"}
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-focusorder{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.55em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .accent{color:var(--accent)}
& span{flex:1} & b{font:italic 1.5em Georgia}
& .stack .row:first-child{border-left:.18em solid var(--accent);padding-left:.3em;background:var(--tile)}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& section{position:relative;width:24em;padding-right:8em}
& .visual{position:absolute;width:7em;right:0;top:50%;transform:translateY(-50%);color:var(--accent)}
& .visual{text-align:center}
& .visual b{display:block;margin-top:.75em}
& .row{gap:.2em}
& .row:first-child{color:var(--accent)}
& .row b{margin-right:.35em}
& .visual b{animation:FocusOrderFx0 calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .visual b{font:700 .83em monospace;letter-spacing:.08em}
}
@keyframes FocusOrderFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
.fg-focusorder section:not([data-motion]) :is(*),.fg-focusorder section:not([data-motion]) *::before,.fg-focusorder section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-focusorder *,.fg-focusorder *::before,.fg-focusorder *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
