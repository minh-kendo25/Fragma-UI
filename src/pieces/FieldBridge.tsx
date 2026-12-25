import { useState } from "react"
export default function FieldBridge() {
  const sources = ["full_name", "mail", "mobile"],
    targets = ["Name", "Phone", "Email"]
  const [links, connect] = useState([0, 2, -1])
  const [selected, choose] = useState(2)
  return (
    <div className="fg-fieldbridge">
      <section>
        <header>
          <strong>CSV mapping</strong>
          <output>{links.filter((x) => x >= 0).length}/3 linked</output>
        </header>
        <div className="flow">
          <div>
            {sources.map((x, i) => (
              <button type="button" key={x} aria-pressed={selected === i} onClick={() => choose(i)}>
                {x}
              </button>
            ))}
          </div>
          <svg viewBox="0 0 90 150" preserveAspectRatio="none" aria-hidden="true">
            {links.map((to, i) =>
              to < 0 ? null : (
                <path
                  key={i + "-" + to}
                  d={
                    "M0 " +
                    (25 + i * 50) +
                    " C52 " +
                    (25 + i * 50) +
                    " 38 " +
                    (25 + to * 50) +
                    " 90 " +
                    (25 + to * 50)
                  }
                  stroke={selected === i ? "var(--accent)" : "currentColor"}
                  strokeWidth={selected === i ? 5 : 2}
                  fill="none"
                />
              ),
            )}
          </svg>
          <div>
            {targets.map((x, i) => (
              <button
                type="button"
                key={x}
                aria-pressed={links[selected] === i}
                onClick={() =>
                  connect(links.map((v, k) => (k === selected ? (v === i ? -1 : i) : v)))
                }
              >
                {x}
              </button>
            ))}
          </div>
        </div>
        <small role="status">
          {sources[selected]} → {targets[links[selected]] || "Pick a destination"}
        </small>
      </section>
      <style>{`.fg-fieldbridge{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151a37;background:#fafbff;--accent:var(--fg-accent,#3649da);--tile:#e9ecff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.48em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .accent{color:var(--accent)}
& .flow{display:grid;grid-template-columns:1fr 26% 1fr;margin-bottom:.75em}& .flow div{display:grid;grid-template-rows:repeat(3,3em);align-items:center}& svg{width:100%;height:9em}& path{stroke-dasharray:200;animation:fgwire16 calc(380ms / var(--fg-rate,1)) ease-out}@keyframes fgwire16{from{stroke-dashoffset:200}}
& .flow{background-image:radial-gradient(#8884 .06em,transparent .075em);background-size:.58em .58em}
& .flow button{font:600 .86em monospace;text-align:left}
}
@media(prefers-reduced-motion:reduce){.fg-fieldbridge *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
