import { useState } from "react"
export default function ClientFinder() {
  const [query, edit] = useState("")
  const rows = [
    ["Forma", "Hanoi"],
    ["Oak", "Tokyo"],
    ["Studio H", "Hanoi"],
    ["Luxe", "London"],
  ].filter((r) => r.join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="fg-clientfinder">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Customers</strong>
          <output>{rows.length} results</output>
        </header>
        <input
          type="search"
          aria-label="Search name or city"
          placeholder="Search name or city"
          value={query}
          onChange={(e) => edit(e.target.value)}
        />
        <div className="stack">
          {rows.map(([a, b]) => (
            <div key={a + query} className="row">
              <b>{a}</b>
              <small>{b}</small>
            </div>
          ))}
          {!rows.length && (
            <button type="button" onClick={() => edit("")}>
              No matches · Clear
            </button>
          )}
        </div>
      </section>
      <style>{`.fg-clientfinder{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151a37;background:#fafbff;--accent:var(--fg-accent,#3649da);--tile:#e9ecff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.48em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& input{width:100%;margin-bottom:.6em}& .stack .row{padding:.44em .2em;border-bottom:1px solid #8885}
& input::placeholder{color:inherit;opacity:.74}
& .stack{grid-template-columns:1fr 1fr;gap:.5em}
& .stack .row{background:var(--tile);display:flex;flex-direction:column;align-items:start;gap:.1em;border:none;padding:.56em;border-radius:.5em}
& input{border:1px solid currentColor}
& .stack .row{padding-left:3em;position:relative}
& .stack .row:before{content:"";position:absolute;left:.6em;top:.72em;width:1.7em;height:1.7em;border-radius:50%;background:conic-gradient(var(--accent) 25%,transparent 25% 44%,var(--accent) 44%)}
& .stack .row:nth-child(even):before{border-radius:0;transform:rotate(45deg);background:#ef7355}

& .stack .row:before{animation:ClientFinderFx0 calc(380ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .stack .row:nth-child(2){animation-delay:35ms}
& .stack .row:nth-child(3){animation-delay:70ms}
& section{height:16em;display:flex;flex-direction:column;justify-content:flex-start}& .stack{flex:none}
}
@keyframes ClientFinderFx0{from{rotate:-135deg;scale:.45}70%{rotate:12deg}}
.fg-clientfinder section:not([data-motion]) :is(*),.fg-clientfinder section:not([data-motion]) *::before,.fg-clientfinder section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-clientfinder *,.fg-clientfinder *::before,.fg-clientfinder *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
