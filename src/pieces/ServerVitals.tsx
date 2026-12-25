import { useState } from "react"
export default function ServerVitals() {
  const [n, set] = useState(0)
  const values = [62, 83, 41],
    labels = ["CPU", "RAM", "Disk"]
  return (
    <div className="fg-servervitals">
      <section>
        <header>
          <strong>System load</strong>
          <small>SAMPLE DATA</small>
        </header>
        <div className="row">
          <div
            className="dial"
            style={{ background: "conic-gradient(var(--accent) " + values[n] + "%,var(--tile) 0)" }}
          >
            <output key={n}>{values[n]}%</output>
          </div>
          <div className="stack">
            {labels.map((x, i) => (
              <button type="button" key={x} onClick={() => set(i)} aria-pressed={n === i}>
                {x}
              </button>
            ))}
          </div>
        </div>
      </section>
      <style>{`.fg-servervitals{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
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
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .accent{color:var(--accent)}
& .dial{display:grid;place-items:center;border-radius:50%;width:10em;height:10em}& output{display:grid;place-items:center;width:4em;height:4em;font-weight:800;border-radius:50%;font-size:2em;background:#073f36;animation:dial43 calc(280ms / var(--fg-rate,1)) ease-out}& .stack{width:45%}@keyframes dial43{from{transform:scale(.87)}}
}
@media(prefers-reduced-motion:reduce){.fg-servervitals *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
