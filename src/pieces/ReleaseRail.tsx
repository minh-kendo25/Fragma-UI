import { useState } from "react";
export default function ReleaseRail() {
  const [n, set] = useState(0);
  const steps = ["Build", "Tests", "Review", "Ship"];
  return (
    <div className="fg-releaserail">
      <section>
        <header>
          <strong>Delivery</strong>
          <small>
            {n} / {steps.length}
          </small>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 224 40" fill="currentColor">
            <path
              d="M5 36H215"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="3 3"
            />
            <g style={{ transform: "translateX(" + n * 43 + "px)" }}>
              <path d="M6 6h23v8h8l9 10v6H6Z" />
              <path d="M31 17h5l6 7H31Z" fill="var(--ink)" />
              <circle key={n} cx="15" cy="31" r="5" />
              <circle cx="37" cy="31" r="5" />
            </g>
          </svg>
        </div>
        <div className="rail">
          {steps.map((x, i) => (
            <div key={x}>
              <b className={i <= n ? "on" : ""}>{i < n ? "✓" : i + 1}</b>
              <small>{x}</small>
            </div>
          ))}
        </div>
        <div className="row">
          <button type="button" disabled={!n} onClick={() => set(n - 1)}>
            Back
          </button>
          <button
            type="button"
            className="on"
            onClick={() => set((n + 1) % (steps.length + 1))}
          >
            {n === steps.length ? "Restart" : "Finish " + steps[n]}
          </button>
        </div>
      </section>
      <style>{`.fg-releaserail{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffafa;background:#151b34;--accent:var(--fg-accent,#ff9766);--tile:#262f4b;--ink:#301607;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.42em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .rail{display:flex;margin:1.5em 0;background:linear-gradient(#8886,#8886) center 1.2em/75% 2px no-repeat}& .rail div{flex:1;text-align:center}& .rail b{display:grid;place-items:center;width:2.4em;height:2.4em;margin:0 auto .4em;border-radius:50%;background:var(--tile)}& .rail .on{background:var(--accent)}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& .visual{height:4em;color:var(--accent)}
& .visual g{transition:transform .38s ease-out}
& .rail{margin:.6em 0}

& .visual g{transition:transform .52s cubic-bezier(.2,.84,.28,1.2)}& .visual circle{animation:railBounce .48s ease-out}
}
@keyframes railBounce{50%{translate:0 -3px}}
@media(prefers-reduced-motion:reduce){.fg-releaserail *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
