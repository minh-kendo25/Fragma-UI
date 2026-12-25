import { useState } from "react"
export default function StudioSlots() {
  const [n, set] = useState(0)
  const [slot, book] = useState([-1, -1, -1])
  const times = ["09:00", "10:30", "13:00", "14:00", "15:30", "17:00"]
  return (
    <div className="fg-studioslots">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Book studio</strong>
          <output>{times[slot[n]] || "Pick a time"}</output>
        </header>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            Jul 6
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Jul 7
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Jul 8
          </button>
        </div>
        <div key={n} className="slots">
          {times.map((x, i) => (
            <button
              type="button"
              key={x}
              disabled={(i + n) % 5 === 1}
              aria-pressed={slot[n] === i}
              onClick={() => book(slot.map((a, k) => (k === n ? (a === i ? -1 : i) : a)))}
            >
              {x}
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-studioslots{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .row>*{flex:1;text-align:center}& .steps{display:flex;gap:.3em;margin:.8em 0}& .steps i{height:.34em;border-radius:1em;flex:1;background:var(--tile)}& .steps i.on{background:var(--accent)}& .slots{display:grid;grid-template-columns:repeat(3,1fr);gap:.5em;margin-top:1em}& .slots button:disabled{text-decoration:line-through}
&{background:#e8c4a0}
& section{background:#fffaf1;padding:1em;border-radius:.65em;box-shadow:0 .4em #b99a76}
& header{border-bottom:1px solid;padding-bottom:.6em}
& .row button{border-top:.38em solid var(--accent);background:#f4e2cd;color:#281509}
& .row button[aria-pressed=true]{background:var(--accent);color:white}
& .slots button{border-radius:2em;border:1px solid #be9770}
& button:disabled{text-decoration:line-through}

& .slots{animation:StudioSlotsFx0 calc(440ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:top}
& .slots button[aria-pressed=true]{animation:StudioSlotsFx135 calc(290ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& section{border-top:.5em solid var(--accent)}
& header:before{content:"";width:.42em;height:1.1em;border-radius:1em;background:#543829;box-shadow:.7em 0 #543829;margin-right:.7em}
& header strong{margin-right:auto}
}
@keyframes StudioSlotsFx0{from{transform:perspective(28em) rotateX(-82deg);opacity:.35}70%{transform:perspective(28em) rotateX(7deg)}}
@keyframes StudioSlotsFx135{from{scale:1.65;opacity:0}48%{scale:.89;opacity:1}72%{scale:1.08}}
.fg-studioslots section:not([data-motion]) :is(*),.fg-studioslots section:not([data-motion]) *::before,.fg-studioslots section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-studioslots *,.fg-studioslots *::before,.fg-studioslots *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
