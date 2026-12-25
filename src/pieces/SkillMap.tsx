import { useState } from "react";
export default function SkillMap() {
  const rows = ["Taylor", "Eden", "Lin"],
    cols = ["UX", "SQL", "React"];
  const [flags, set] = useState([
    true,
    true,
    false,
    false,
    true,
    false,
    false,
    true,
    true,
  ]);
  return (
    <div className="fg-skillmap">
      <section>
        <header>
          <strong>Skill coverage</strong>
          <output>{flags.filter(Boolean).length} / 9</output>
        </header>
        <div className="matrix">
          <span />
          {cols.map((x) => (
            <small key={x}>{x}</small>
          ))}
          {rows.map((x, i) => (
            <div key={x}>
              <b>{x}</b>
              {cols.map((y, j) => {
                let k = i * 3 + j;
                return (
                  <button
                    type="button"
                    key={y}
                    aria-label={x + " " + y}
                    aria-pressed={flags[k]}
                    onClick={() => set(flags.map((a, l) => (l === k ? !a : a)))}
                  >
                    {flags[k] ? "✓" : "–"}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-skillmap{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffafa;background:#151b34;--accent:var(--fg-accent,#ff9766);--tile:#262f4b;--ink:#301607;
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
& .matrix{display:grid;grid-template-columns:1.55fr repeat(3,1fr);gap:.42em;align-items:center;text-align:center}& .matrix div{display:contents}& .matrix b{text-align:left;font-weight:550} & button{padding:.25em}
& button{border-radius:.28em}& button[aria-pressed=true]{box-shadow:inset 0 -.19em #0002}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& .matrix button{border-radius:2em;min-height:2.6em}
& button[aria-pressed=true]{background:linear-gradient(120deg,#ffb978,var(--accent));box-shadow:0 0 1.1em #ff944c44}
& .matrix b{font-weight:800}
& .matrix div:nth-last-child(2) button[aria-pressed=true]{background:#bba1ff}
& header small,& header output{background:var(--accent);color:var(--ink);border-radius:2em;padding:.35em .8em;font-weight:750}

& button[aria-pressed=true]{animation:skillGlow .4s ease-out}
}
@keyframes skillGlow{50%{box-shadow:0 0 1.3em #ffad75;scale:1.07}}
@media(prefers-reduced-motion:reduce){.fg-skillmap *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
