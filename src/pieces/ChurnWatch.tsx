import { useState } from "react"
export default function ChurnWatch() {
  const [n, set] = useState(5)
  const values = [7, 5, 6, 3, 4, 2],
    peak = Math.max(...values),
    labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  return (
    <div className="fg-churnwatch">
      <section>
        <header>
          <strong>Churn</strong>
          <small>{labels[n]} · H1</small>
        </header>
        <div className="row">
          <output className="value">{values[n]}%</output>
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
              aria-label={labels[i] + " " + v + "%"}
              aria-pressed={i === n}
              onClick={() => set(i)}
            >
              <i style={{ height: (5 * v) / peak + "em" }} />
              <small>{labels[i]}</small>
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-churnwatch{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .plot{display:flex;justify-content:space-between;margin-top:.5em}& .plot button{padding:.25em .35em;width:15%;display:flex;flex-direction:column;gap:.4em;align-items:center;justify-content:end}& .plot i{width:75%;background:currentColor;border-radius:.3em;transition:height .22s}
}
@media(prefers-reduced-motion:reduce){.fg-churnwatch *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
