import { useState } from "react"
export default function DiskAtlas() {
  const [n, set] = useState(0)
  const labels = ["Video", "Photos", "Docs", "Other"],
    values = [42, 26, 10, 2]
  const total = values.reduce((a, b) => a + b)
  return (
    <div className="fg-diskatlas">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Space used</strong>
          <output>
            {values[n]} GB · {Math.round((100 * values[n]) / total)}%
          </output>
        </header>
        <div
          data-wedge={n}
          className="visual"
          style={{
            background:
              "conic-gradient(" +
              values
                .map(
                  (_, i) =>
                    ["var(--accent)", "#93befd", "#ff9e76", "#c799f3"][i] +
                    " 0 " +
                    (values.slice(0, i + 1).reduce((a, b) => a + b) * 100) / total +
                    "%",
                )
                .join(",") +
              ")",
          }}
          aria-hidden="true"
        >
          <b key={n}>{values[n]}G</b>
        </div>
        <div className="stack">
          {labels.map((x, i) => (
            <button type="button" key={x} aria-pressed={i === n} onClick={() => set(i)}>
              <span>{x}</span>
              <i style={{ width: (values[i] * 100) / Math.max(...values) + "%" }} />
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-diskatlas{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .stack button{display:grid;grid-template-columns:36% 64%;align-items:center;text-align:left;min-height:2.5em}& i{height:.56em;border-radius:1em;background:currentColor}& [aria-pressed=true] i{transform-origin:left;animation:grow63 calc(320ms / var(--fg-rate,1)) ease-out}@keyframes grow63{from{transform:scaleX(.2)}}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{width:8.4em;height:8.4em;float:left;border-radius:50%;margin:1.2em 1em 0 0;display:grid;place-items:center}
& .visual b{display:grid;place-items:center;border-radius:50%;width:65%;height:65%;background:#151619;font-size:1.25em}
& .stack button{min-width:0;grid-template-columns:4em 1fr}

& .visual{position:relative}
& .visual:after{content:"";position:absolute;inset:-.45em;border-radius:50%;border:.22em solid transparent;border-top-color:white;rotate:94deg;transition:rotate .48s cubic-bezier(.2,.9,.27,1.15)}
& .visual[data-wedge="1"]:after{rotate:247deg}
& .visual[data-wedge="2"]:after{rotate:329deg}
& .visual[data-wedge="3"]:after{rotate:356deg}
& .visual b{animation:DiskAtlasFx0 calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes DiskAtlasFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
.fg-diskatlas section:not([data-motion]) :is(*),.fg-diskatlas section:not([data-motion]) *::before,.fg-diskatlas section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-diskatlas *,.fg-diskatlas *::before,.fg-diskatlas *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
