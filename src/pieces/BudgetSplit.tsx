import { useState } from "react"
export default function BudgetSplit() {
  const rows = ["Food", "Travel", "Gifts"]
  const [qty, change] = useState([32, 18, 8])
  const total = qty.reduce((a, b) => a + b, 0)
  return (
    <div className="fg-budgetsplit">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Budget</strong>
          <small role="status" key={total}>
            {total} / 100 %
          </small>
        </header>
        <div className="visual" data-total={total} aria-hidden="true">
          {[...qty, 100 - total].map((x, i) => (
            <i
              key={i}
              style={{
                width: x + "%",
                background: ["var(--accent)", "#ff9561", "#7ddacc", "var(--tile)"][i],
              }}
            />
          ))}
        </div>
        <div className="meter">
          <i style={{ width: Math.min(100, (total * 100) / 100) + "%" }} />
        </div>
        <div className="stack">
          {rows.map((x, i) => (
            <div className="row" key={x}>
              <span>{x}</span>
              <button
                type="button"
                aria-label={"Decrease " + x}
                disabled={!qty[i]}
                onClick={() => change(qty.map((v, k) => (k === i ? v - 1 : v)))}
              >
                −
              </button>
              <b key={qty[i]}>{qty[i]}</b>
              <button
                type="button"
                aria-label={"Increase " + x}
                disabled={total >= 100}
                onClick={() => change(qty.map((v, k) => (k === i ? v + 1 : v)))}
              >
                +
              </button>
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-budgetsplit{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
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
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& span{flex:1}& b{width:2em;text-align:center}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .meter{display:none}
& .visual{display:flex;height:3em;gap:.2em;margin:.5em 0 .9em}
& .visual i{transition:width .25s;border-radius:.35em}
& .row span:before{content:"";display:inline-block;width:.75em;height:.75em;border-radius:50%;background:var(--accent);margin-right:.5em}
& .row:nth-child(2) span:before{background:#ff9561}
& .row:last-child span:before{background:#7ddacc}

& .row b{animation:BudgetSplitFx0 calc(250ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& header small{animation:BudgetSplitFx121 calc(340ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:bottom}
}
@keyframes BudgetSplitFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
@keyframes BudgetSplitFx121{from{scale:1 .62}55%{scale:1 1.08}}
.fg-budgetsplit section:not([data-motion]) :is(*),.fg-budgetsplit section:not([data-motion]) *::before,.fg-budgetsplit section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-budgetsplit *,.fg-budgetsplit *::before,.fg-budgetsplit *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
