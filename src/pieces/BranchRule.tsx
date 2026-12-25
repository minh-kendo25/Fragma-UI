import { useState } from "react"
export default function BranchRule() {
  const [n, set] = useState(650)
  return (
    <div className="fg-branchrule">
      <section>
        <header>
          <strong>Order routing</strong>
          <small>USD</small>
        </header>
        <output className="value">{n >= 500 ? "Review" : "Auto pass"}</output>
        <div>Order → {n >= 500 ? "Manager" : "Dispatch"} · Limit $500</div>
        <input
          aria-label="USD"
          type="range"
          min="0"
          max="1000"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
        <div className="row">
          <small>0</small>
          <b className="accent">{n} USD</b>
          <small>1000</small>
        </div>
      </section>
      <style>{`.fg-branchrule{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.9em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .accent{color:var(--accent)}
& input{width:100%;accent-color:var(--accent);margin:.8em 0;padding:0}
}
@media(prefers-reduced-motion:reduce){.fg-branchrule *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
