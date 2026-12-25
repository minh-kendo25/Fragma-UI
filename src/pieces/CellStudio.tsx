import { useState } from "react"
export default function CellStudio() {
  const [values, save] = useState(["12", "7", "4"])
  const names = ["Chairs", "Desks", "Lamps"]
  return (
    <div className="fg-cellstudio">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Count sheet</strong>
          <output key={values.join()}>{values.reduce((a, b) => a + Number(b), 0)} items</output>
        </header>
        <div className="stack">
          {names.map((x, i) => (
            <label className="row" key={x}>
              <span>{x}</span>
              <input
                type="number"
                min="0"
                max="9999"
                value={values[i]}
                onChange={(e) => {
                  const v = e.target.value
                  if (/^\d{0,4}$/.test(v)) save(values.map((a, k) => (k === i ? v : a)))
                }}
              />
            </label>
          ))}
        </div>
        <button type="button" onClick={() => save(["12", "7", "4"])}>
          Reset
        </button>
      </section>
      <style>{`.fg-cellstudio{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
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
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& input{width:7em;text-align:right}& label{border-bottom:1px solid #8885;padding-bottom:.35em}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& .row{background:#212325;padding:.3em .65em;border-radius:.2em;font-family:monospace}
& input{border:1px solid var(--accent);font-weight:bold;color:var(--accent)}
& header output{font:700 1.7em monospace;color:var(--accent)}
& .row:before{counter-increment:item;content:counter(item,decimal-leading-zero);font:700 1em monospace;color:var(--accent)}
& .stack{counter-reset:item}

& output{animation:CellStudioFx0 calc(280ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;display:inline-block}
& label:focus-within{position:relative;overflow:hidden}
& label:focus-within::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 30%,#fff9,transparent 65%);translate:120% 0}
& label:focus-within::after{animation:CellStudioFx120 calc(620ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes CellStudioFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
@keyframes CellStudioFx120{from{translate:-120% 0}to{translate:120% 0}}
.fg-cellstudio section:not([data-motion]) :is(*),.fg-cellstudio section:not([data-motion]) *::before,.fg-cellstudio section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-cellstudio *,.fg-cellstudio *::before,.fg-cellstudio *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
