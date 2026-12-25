import { useState } from "react";
export default function LaunchList() {
  const rows = [
    "Test the checkout",
    "Connect domain",
    "Send launch note",
    "Monitor errors",
  ];
  const [done, set] = useState<number[]>([0]);
  return (
    <div className="fg-launchlist">
      <section>
        <header>
          <strong>Go live</strong>
          <output>
            {done.length === rows.length ? "Ready · " : ""}
            {done.length} / {rows.length}
          </output>
        </header>
        <div className="visual" aria-hidden="true">
          <svg key={done.length} viewBox="0 0 100 100" fill="currentColor">
            <g transform="translate(50 52) rotate(20)">
              <path d="M-15 24Q-23 -20 0 -45Q23 -20 15 24Z" />
              <circle r="9" cy="-10" fill="var(--ink)" />
              <path d="M-14 2L-30 29L-11 21M14 2L30 29L11 21" />
              <path
                fill="#ff7736"
                style={{
                  transform: "scaleY(" + (0.45 + done.length * 0.22) + ")",
                  transformOrigin: "0 26px",
                }}
                d="M-9 27L0 55L9 27Z"
              />
            </g>
          </svg>
        </div>
        <div className="meter">
          <i style={{ width: (100 * done.length) / rows.length + "%" }} />
        </div>
        <div className="stack">
          {rows.map((x, i) => (
            <label key={x}>
              <input
                type="checkbox"
                checked={done.includes(i)}
                onChange={(e) =>
                  set(
                    e.target.checked
                      ? [...done, i]
                      : done.filter((y) => y !== i),
                  )
                }
              />
              <span>{x}</span>
            </label>
          ))}
        </div>
      </section>
      <style>{`.fg-launchlist{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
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
& .stack{display:grid;gap:.38em}
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& label{display:flex;align-items:center;gap:.55em;cursor:pointer}& input{accent-color:var(--accent);width:1.3em;margin:0}& input:checked+span{text-decoration:line-through;opacity:.64}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& section{position:relative;width:24em;padding-right:8em}
& .visual{position:absolute;width:7em;right:0;top:50%;transform:translateY(-50%);color:var(--accent)}
& .meter{display:none}
& .visual{right:.5em;background:var(--tile);border-radius:50% 50% 1em 1em;padding:.5em 0}
& .visual svg{height:10em}
& .visual path{transition:transform .32s}
& label{border-bottom:1px solid #8884}

& .visual svg{animation:listLift .42s ease-out}
}
@keyframes listLift{40%{translate:4% -7%}}
@media(prefers-reduced-motion:reduce){.fg-launchlist *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
