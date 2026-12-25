import { useState } from "react"
export default function PriorityStack() {
  const [queue, sort] = useState(["Fix payments", "New landing", "Audit roles", "Refine tags"])
  return (
    <div className="fg-prioritystack">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Backlog</strong>
          <small>PRIORITY</small>
        </header>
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
      <style>{`.fg-prioritystack{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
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
& .stack{display:grid;gap:.38em}
& .accent{color:var(--accent)}
& span{flex:1} & b{font:italic 1.5em Georgia}
& .stack .row{background:var(--tile);padding:.26em .35em;border-radius:.5em;transition:margin .25s}
& .stack .row:first-child{background:var(--accent);color:var(--ink)}
& .row:first-child b{color:inherit}
& .row:nth-child(2){margin-left:.7em}
& .row:nth-child(3){margin-left:1.4em}
& .row:nth-child(4){margin-left:2.1em}
& .row button{background:transparent;color:inherit}
& .row b{font:italic 1.65em/1 Georgia}
& header small,& header output{background:var(--accent);color:var(--ink);border-radius:2em;padding:.35em .8em;font-weight:750}
& .row:first-child button{color:white}
& .row b{margin-right:.3em}
& .row:first-child{box-shadow:0 .22em .5em #00735e35}
}
.fg-prioritystack section:not([data-motion]) :is(*),.fg-prioritystack section:not([data-motion]) *::before,.fg-prioritystack section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-prioritystack *,.fg-prioritystack *::before,.fg-prioritystack *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
