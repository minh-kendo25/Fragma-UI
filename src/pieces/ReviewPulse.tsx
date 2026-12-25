import { useState } from "react";
export default function ReviewPulse() {
  const [scores, rate] = useState([4, 3, 5]);
  return (
    <div className="fg-reviewpulse">
      <section>
        <header>
          <strong>Check-in</strong>
          <svg key={scores.join("-")}
            aria-hidden="true"
            viewBox="0 0 48 48"
            width="3.6em"
            height="3.6em"
          >
            <circle cx="24" cy="24" r="23" fill="currentColor" />
            <path d="M17 13v8M31 13v8" stroke="#ffdc50" strokeWidth="4" />
            <path
              d={
                "M12 30Q24 " +
                (14 + scores.reduce((a, b) => a + b) * 2) +
                " 36 30"
              }
              fill="none"
              stroke="#ffdc50"
              strokeWidth="3"
            />
          </svg>
          <output className="accent">
            {(scores.reduce((a, b) => a + b) / 3).toFixed(1)} / 5
          </output>
        </header>
        <div className="stack">
          {["Quality", "Delivery", "Teamwork"].map((x, i) => (
            <div key={x} className="row">
              <span>{x}</span>
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  type="button"
                  key={v}
                  aria-label={x + " " + v}
                  aria-pressed={scores[i] === v}
                  className={v <= scores[i] ? "on" : ""}
                  onClick={() => rate(scores.map((a, j) => (j === i ? v : a)))}
                >
                  {v}
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-reviewpulse{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#161616;background:#ffdc50;--accent:var(--fg-accent,#161616);--tile:#fff4ce;--ink:#ffdc50;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.12em;border:.1em solid;box-shadow:.1em .1em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .accent{color:var(--accent)}
& span{flex:1}& button{padding:.25em;width:2em;border-radius:50%}& .stack{gap:.78em}
& header output{font:900 1.9em/1 monospace;letter-spacing:-.1em}
& .row button{border-radius:0;background:transparent;border-bottom:.3em solid #2213}
& .row button.on{background:#171715;color:#ffdc50;border-radius:.4em .4em 0 0;transform:translateY(-.16em)}
& .row{border-bottom:1px solid #121212}
& .row button[aria-pressed=true]{outline:2px solid black;outline-offset:1px;background:#111;color:#ffe473}
& .row button:focus-visible{outline:2px solid #a12220;outline-offset:2px}
& header svg{animation:reviewNod .39s ease-out}
}
@keyframes reviewNod{40%{rotate:-12deg;scale:1.14}70%{rotate:5deg}}
@media(prefers-reduced-motion:reduce){.fg-reviewpulse *{transition:none!important;animation:none!important}}`}</style>
    </div>
  );
}
