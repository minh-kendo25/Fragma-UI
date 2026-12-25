import { useState } from "react";
export default function PointPool() {
  const rows = ["Search", "Profile", "Orders"];
  const [qty, change] = useState([3, 5, 2]);
  const total = qty.reduce((a, b) => a + b, 0);
  return (
    <div className="fg-pointpool">
      <section>
        <header>
          <strong>Sprint points</strong>
          <small role="status">{total} / 16 pts</small>
        </header>
        <div className="visual" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i+"-"+(i<total)}
              style={{
                background:
                  i < qty[0]
                    ? "var(--accent)"
                    : i < qty[0] + qty[1]
                      ? "#f2d776"
                      : i < total
                        ? "#58b6e7"
                        : "var(--tile)",
              }}
            />
          ))}
        </div>
        <div className="meter">
          <i style={{ width: Math.min(100, (total * 100) / 16) + "%" }} />
        </div>
        <div className="stack">
          {rows.map((x, i) => (
            <div className="row" key={x}>
              <span>{x}</span>
              <button
                type="button"
                aria-label={"Decrease " + x}
                disabled={!qty[i]}
                onClick={() => change(qty.map((v, k) => (k === i ? v - 1 : v)))}
              >
                −
              </button>
              <b>{qty[i]}</b>
              <button
                type="button"
                aria-label={"Increase " + x}
                disabled={total >= 16}
                onClick={() => change(qty.map((v, k) => (k === i ? v + 1 : v)))}
              >
                +
              </button>
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-pointpool{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffafa;background:#151b34;--accent:var(--fg-accent,#ff9766);--tile:#262f4b;--ink:#301607;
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
& .stack{display:grid;gap:.38em}
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& span{flex:1}& b{width:2em;text-align:center}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{display:flex;gap:.24em;margin:1em 0}
& .visual i{height:1.5em;flex:1;transform:skewX(-14deg);transition:background .2s}
& .meter{display:none}
& header small,& header output{background:var(--accent);color:var(--ink);border-radius:2em;padding:.35em .8em;font-weight:750}

& .visual i{animation:poolClick .32s ease-out}
}
@keyframes poolClick{45%{scale:.8 1.35}}
@media(prefers-reduced-motion:reduce){.fg-pointpool *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
