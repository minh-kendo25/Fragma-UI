import { useState } from "react"
export default function RegionSplit() {
  const [n, set] = useState(0)
  const labels = ["Asia", "Europe", "Americas", "Africa"],
    values = [942, 713, 429, 256]
  const total = values.reduce((a, b) => a + b)
  return (
    <div className="fg-regionsplit">
      <section>
        <header>
          <strong>Orders</strong>
          <output>
            {values[n]} orders · {Math.round((100 * values[n]) / total)}%
          </output>
        </header>
        <div className="stack">
          {labels.map((x, i) => (
            <button type="button" key={x} aria-pressed={i === n} onClick={() => set(i)}>
              <span>{x}</span>
              <i style={{ width: (values[i] * 100) / Math.max(...values) + "%" }} />
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-regionsplit{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffaff;background:radial-gradient(ellipse at 90% 10%,#ffd4fc59,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#2e1557;--accent:var(--fg-accent,#ffd4fc);--tile:#ffffff1f;--ink:#371749;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;border:1px solid #ffffff55;border-radius:1.5em;padding:1em;background:#ffffff0d;box-shadow:inset 0 1px 1px #ffffff75,0 .7em 1em #10102030;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.1em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .stack button{display:grid;grid-template-columns:36% 64%;align-items:center;text-align:left;min-height:2.5em}& i{height:.56em;border-radius:1em;background:currentColor}& [aria-pressed=true] i{transform-origin:left;animation:grow46 calc(320ms / var(--fg-rate,1)) ease-out}@keyframes grow46{from{transform:scaleX(.2)}}
}
@media(prefers-reduced-motion:reduce){.fg-regionsplit *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
