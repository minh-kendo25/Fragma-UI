import { useState } from "react"
export default function InvoiceDraft() {
  const [printing, print] = useState(false)
  const [values, save] = useState(["900", "48", "120"])
  const names = ["Design", "Hosting", "Support"]
  return (
    <div className="fg-invoicedraft">
      <section
        data-printing={printing}
        onAnimationEnd={(e) => {
          if (e.animationName === "InvoiceFeed") print(false)
        }}
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <div aria-hidden="true" className="printer">
          <i key={values.join()} />
        </div>
        <header>
          <strong>Invoice #209</strong>
          <output key={values.join()}>{values.reduce((a, b) => a + Number(b), 0)} USD</output>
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
        <button type="button" onClick={() => save(["900", "48", "120"])}>
          Reset
        </button>
        <button
          className="feed"
          type="button"
          aria-label="Preview printing"
          onClick={() => {
            if (!matchMedia("(prefers-reduced-motion: reduce)").matches) print(true)
          }}
        >
          Print demo
        </button>
      </section>
      <style>{`.fg-invoicedraft{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22.8em;max-height:16.7em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& input{width:7em;text-align:right}& label{border-bottom:1px solid #8885;padding-bottom:.2em}
& section{background:#fffffa;padding:.6em;box-shadow:0 .4em 1em #462b1215}& header{border-bottom:2px dashed;padding-bottom:.6em}& output{color:var(--accent);font-weight:800}
&{background:#c95232}
& section{background:#fffae9;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);border-radius:0;border-top:.5em solid #37251f;font-family:monospace}
& header output{font-size:1.14em}
& header strong{font-size:1.28em}
& section:after{content:"";float:right;height:2em;width:7em;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 3px,currentColor 3px 6px,transparent 6px 8px,currentColor 8px 10px,transparent 10px 14px)}
& input{border-bottom:1px dashed #4e3525}

& output{animation:InvoiceDraftFx0 calc(280ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;display:inline-block}
& .printer{height:.45em;background:#23130c;margin:-.9em -.65em .6em;border-radius:1em;overflow:hidden}
& .printer i{display:block;width:22%;height:100%;background:#ff8030;translate:500% 0}
& section{box-shadow:0 .5em 1em #652b1f40}
& .printer i{animation:InvoiceDraftFx122 calc(480ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .feed{background:var(--accent);color:white;margin-left:.45em}& section:after{width:4em}& section[data-printing=true]{animation:InvoiceFeed .88s steps(14,end);transform-origin:top}
}
@keyframes InvoiceFeed{from{clip-path:inset(0 0 94% 0)}to{clip-path:inset(0)}}
@keyframes InvoiceDraftFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
@keyframes InvoiceDraftFx122{from{translate:-100% 0}to{translate:500% 0}}
.fg-invoicedraft section:not([data-motion]) :is(*),.fg-invoicedraft section:not([data-motion]) *::before,.fg-invoicedraft section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-invoicedraft *,.fg-invoicedraft *::before,.fg-invoicedraft *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
