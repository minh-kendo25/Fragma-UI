import { useState } from "react";
export default function HabitRow() {
  const [days, mark] = useState([true, true, false, true, false, false, false]);
  const count = days.filter(Boolean).length;
  return (
    <div className="fg-habitrow">
      <section>
        <header>
          <strong>Read 20 pages</strong>
          <small>MON – SUN</small>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 105 50" fill="currentColor">
            {days.map((v, i) => (
              <g
                key={i}
                transform={"translate(" + i * 15 + " 0)"}
                opacity={v ? 1 : 0.18}
              >
                <rect
                  y={i % 2 ? 8 : 0}
                  width="13"
                  height={i % 2 ? 42 : 50}
                  rx="2"
                />
                <path stroke="white" d="M2 16h9M2 19h9M2 44h9" />
              </g>
            ))}
          </svg>
        </div>
        <div className="value">{count} / 7</div>
        <div>days completed</div>
        <div className="meter">
          <i style={{ width: (count * 100) / 7 + "%" }} />
        </div>
        <div className="row">
          {days.map((v, i) => (
            <button
              type="button"
              key={i}
              aria-label={
                [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ][i]
              }
              aria-pressed={v}
              onClick={() => mark(days.map((a, j) => (i === j ? !a : a)))}
            >
              {"MTWTFSS"[i]}
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-habitrow{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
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
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& button{border-radius:50%;width:2.38em;aspect-ratio:1;padding:0}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .meter{display:none}
& .visual{float:right;width:11em;height:5em;color:var(--accent)}
& .row{clear:both;padding-top:1em}
& .value{font:italic 700 3.3em/1 Georgia}
& button[aria-pressed=true]{box-shadow:0 .22em #124139}

& .visual g{transition:opacity .2s}& .row button[aria-pressed=true]{animation:bookPress .32s ease-out}
}
@keyframes bookPress{50%{translate:0 -.34em;rotate:8deg}}
@media(prefers-reduced-motion:reduce){.fg-habitrow *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
