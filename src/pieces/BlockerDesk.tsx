import { useState } from "react"
export default function BlockerDesk() {
  const records = ["API · Token expired", "Web · Waiting on copy", "iOS · Build failed"]
  const [index, next] = useState(0)
  const [answers, set] = useState<string[]>([])
  return (
    <div className="fg-blockerdesk">
      <section>
        <header>
          <strong>Dependencies</strong>
          <small>
            {index + 1} / {records.length}
          </small>
        </header>
        <div className="ticket" aria-live="polite">
          <strong key={index}>{records[index]}</strong>
          <div key={index + "-" + answers[index]}>{answers[index] || "Pending"}</div>
        </div>
        <div className="row">
          {["Block", "Release"].map((x) => (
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
      <style>{`.fg-blockerdesk{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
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
& .ticket{padding:1.4em .8em;background:var(--tile);border-left:.28em solid var(--accent);margin-bottom:.85em}& .ticket div{color:var(--accent);margin-top:.45em}& .row button{flex:1;padding-inline:.3em}
}
.fg-blockerdesk .ticket strong {display:block;animation:BlockerDeskNext calc(280ms / var(--fg-rate,1)) ease-out}
.fg-blockerdesk .ticket div {transform-origin:left;animation:BlockerDeskDecision calc(290ms / var(--fg-rate,1)) cubic-bezier(.19,1.38,.44,1)}
@keyframes BlockerDeskNext {from{opacity:0;translate:0 8px}}
@keyframes BlockerDeskDecision {from{opacity:0;transform:translateX(-9px)}}
@media(prefers-reduced-motion:reduce){.fg-blockerdesk *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
