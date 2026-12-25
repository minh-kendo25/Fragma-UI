import { useState } from "react"
export default function SpendCurve() {
  const [n, set] = useState(5)
  const values = [450, 625, 420, 780, 690, 518],
    peak = Math.max(...values),
    labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  return (
    <div className="fg-spendcurve">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Spending</strong>
          <small>{labels[n]} · H1</small>
        </header>
        <div className="row">
          <output key={n} className="value">
            {values[n]} USD
          </output>
          <small>
            {n
              ? (values[n] - values[n - 1] > 0 ? "+" : "") +
                (values[n] - values[n - 1]) +
                " vs " +
                labels[n - 1]
              : "Baseline"}
          </small>
        </div>
        <div className="plot">
          {values.map((v, i) => (
            <button
              type="button"
              key={i}
              aria-label={labels[i] + " " + v + " USD"}
              aria-pressed={i === n}
              onClick={() => set(i)}
            >
              <i style={{ height: (5 * v) / peak + "em" }} />
              <small>{labels[i]}</small>
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-spendcurve{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .plot{display:flex;justify-content:space-between;margin-top:.5em}& .plot button{padding:.25em .35em;width:15%;display:flex;flex-direction:column;gap:.4em;align-items:center;justify-content:end}& .plot i{width:75%;background:currentColor;border-radius:.3em;transition:height .22s}
& .plot button{background:transparent;border-radius:0;position:relative}
& .plot button i{border-radius:1em 1em .2em .2em;background:repeating-linear-gradient(0deg,var(--accent) 0 .4em,transparent .4em .52em)}
& .plot button[aria-pressed=true]{background:#ffcd85;color:#132723;border-radius:2em 2em .4em .4em}
& .value{font:italic 700 2.3em/1 Georgia;color:var(--accent)}
& .row small{white-space:nowrap}& .plot{border-bottom:1px solid}

& output{animation:SpendCurveFx0 calc(320ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .plot button[aria-pressed=true] i{animation:SpendCurveFx120 calc(380ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:bottom}
}
@keyframes SpendCurveFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
@keyframes SpendCurveFx120{from{scale:1 .12}65%{scale:1 1}}
.fg-spendcurve section:not([data-motion]) :is(*),.fg-spendcurve section:not([data-motion]) *::before,.fg-spendcurve section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-spendcurve *,.fg-spendcurve *::before,.fg-spendcurve *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
