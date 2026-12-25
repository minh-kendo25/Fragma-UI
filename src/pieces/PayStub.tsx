import { useState } from "react"
export default function PayStub() {
  const [n, set] = useState(12)
  return (
    <div className="fg-paystub">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Gross pay</strong>
          <small>Overtime</small>
        </header>
        <div key={"illustration-"+n} className="visual" aria-hidden="true">
          <span />
        </div>
        <output key={n} className="value">
          {"$" + (2400 + n * 24).toLocaleString("en-US")}
        </output>
        <div>Base $2,400 + {n} h × $24</div>
        <input
          aria-label="Overtime"
          type="range"
          min="0"
          max="40"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
        <div className="row">
          <small>0</small>
          <b className="accent">{n} hours</b>
          <small>40</small>
        </div>
      </section>
      <style>{`.fg-paystub{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .accent{color:var(--accent)}
& input{width:100%;accent-color:var(--accent);margin:.8em 0;padding:0}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& section{background:#fffdf3;color:#241e19;box-shadow:0 .45em 1em #0003;padding:1em;border-radius:.2em}
& header{border-bottom:1px dashed;padding-bottom:.55em}
&{background:#637b69}
& section{border-left:.6em solid #ecdcae;transform:rotate(-2deg)}
& .visual{float:right;width:5em;height:2.6em;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 3px,currentColor 3px 6px,transparent 6px 8px,currentColor 8px 10px,transparent 10px 14px)}
& .value{font:700 2.6em monospace;color:var(--accent)}
& input{height:1em}

& output{animation:PayStubFx0 calc(280ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;display:inline-block}
& .visual{position:relative;overflow:hidden}
& .visual::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 30%,#fff9,transparent 65%);translate:120% 0}
& .visual::after{animation:PayStubFx117 calc(620ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes PayStubFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
@keyframes PayStubFx117{from{translate:-120% 0}to{translate:120% 0}}
.fg-paystub section:not([data-motion]) :is(*),.fg-paystub section:not([data-motion]) *::before,.fg-paystub section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-paystub *,.fg-paystub *::before,.fg-paystub *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
