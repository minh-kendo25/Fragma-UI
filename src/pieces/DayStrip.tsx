import { useState } from "react";
export default function DayStrip() {
  const [n, set] = useState(0);
  const rows = ["09:00 · Team call", "13:00 · Workshop", "17:30 · Train home"];

  return (
    <div className="fg-daystrip">
      <section>
        <header>
          <strong>June agenda</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div className="visual" aria-hidden="true">
          {Array.from({ length: 29 }, (_, i) => (
            <i
              key={i}
              className={i === [4, 12, 21][n] ? "hot" : ""}
              style={{
                height: i === [4, 12, 21][n] ? "100%" : i % 2 ? "25%" : "50%",
              }}
            />
          ))}
        </div>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            12 Fri
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            13 Sat
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            14 Sun
          </button>
        </div>
        <div className="steps">
          {rows.map((x, i) => (
            <i key={x} className={i <= n ? "on" : ""} />
          ))}
        </div>
        <div className="tile" role="status">
          <strong>{rows[n].split(" · ")[0]}</strong>
          <span>{rows[n].split(" · ")[1]}</span>
        </div>
      </section>
      <style>{`.fg-daystrip{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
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
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}& .steps{display:flex;gap:.3em;margin:.8em 0}& .steps i{height:.34em;border-radius:1em;flex:1;background:var(--tile)}& .steps i.on{background:var(--accent)}
& .tile{display:flex;align-items:center;justify-content:space-between}& .tile strong{font-size:2em;color:var(--accent)}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{display:flex;align-items:end;height:3.6em;gap:.24em;margin-bottom:.8em}
& .visual i{flex:1;background:currentColor;opacity:.35;transition:height .24s}
& .visual i.hot{opacity:1;color:var(--accent)}
& .tile strong{font:700 2em/1 monospace;color:var(--accent)}

& .visual i.hot{animation:stripSignal .55s ease-out}
}
@keyframes stripSignal{50%{box-shadow:0 0 1.2em currentColor}}
@media(prefers-reduced-motion:reduce){.fg-daystrip *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
