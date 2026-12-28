import { useState } from "react"
export default function SignoffQueue() {
  const records = ["Print run · $840", "Studio · $560", "Fonts · $120"]
  const [index, next] = useState(0)
  const [answers, set] = useState<string[]>([])
  return (
    <div className="fg-signoffqueue">
      <section>
        <header>
          <strong>Sign-off</strong>
          <small>
            {index + 1} / {records.length}
          </small>
        </header>
        <div className="ticket" aria-live="polite">
          <strong key={index}>{records[index]}</strong>
          <div key={index + "-" + answers[index]}>{answers[index] || "Pending"}</div>
        </div>
        <div className="row">
          {["Approve", "Return"].map((x) => (
            <button
              type="button"
              aria-pressed={answers[index] === x}
              key={x}
              onClick={() => {
                const a = answers.slice()
                a[index] = x
                set(a)
              }}
            >
              {x}
            </button>
          ))}
          <button type="button" onClick={() => next((index + 1) % records.length)}>
            Next →
          </button>
        </div>
      </section>
      <style>{`.fg-signoffqueue{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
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
& .ticket{padding:1.4em .8em;background:var(--tile);border-left:.28em solid var(--accent);margin-bottom:.85em}& .ticket div{color:var(--accent);margin-top:.45em}& .row button{flex:1;padding-inline:.3em}
}
.fg-signoffqueue .ticket strong {display:block;animation:SignoffQueueNext calc(280ms / var(--fg-rate,1)) ease-out}
.fg-signoffqueue .ticket div {transform-origin:left;animation:SignoffQueueDecision calc(290ms / var(--fg-rate,1)) cubic-bezier(.19,1.38,.44,1)}
@keyframes SignoffQueueNext {from{opacity:0;translate:0 -10px}}
@keyframes SignoffQueueDecision {from{opacity:0;transform:scale(1.18) rotate(-3deg)}}
@media(prefers-reduced-motion:reduce){.fg-signoffqueue *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
