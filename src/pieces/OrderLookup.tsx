import { useState } from "react"
export default function OrderLookup() {
  const [query, edit] = useState("")
  const rows = [
    ["ORD-61", "Paid"],
    ["ORD-62", "Pending"],
    ["ORD-63", "Refunded"],
    ["ORD-64", "Paid"],
  ].filter((r) => r.join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="fg-orderlookup">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Orders</strong>
          <output>{rows.length} results</output>
        </header>
        <input
          type="search"
          aria-label="Search ID or status"
          placeholder="Search ID or status"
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
      <style>{`.fg-orderlookup{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& input{width:100%;margin-bottom:.6em}& .stack .row{padding:.44em .2em;border-bottom:1px solid #8885}
& input::placeholder{color:inherit;opacity:.74}
& input{border-radius:2em;background:#fffcdd;color:#132b22}
& .stack .row{padding:.4em .55em;border:none;background:#0002;font-family:monospace}
& .stack .row:before{content:"";width:.7em;height:.7em;border:.2em solid var(--accent);transform:rotate(45deg)}
& .stack small{margin-left:auto;color:var(--accent)}

& .stack .row{animation:OrderLookupFx0 calc(350ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .stack .row:nth-child(2){animation-delay:35ms}
& .stack .row:nth-child(3){animation-delay:70ms}
& section{height:16em;display:flex;flex-direction:column;justify-content:flex-start}& .stack{flex:none}
}
@keyframes OrderLookupFx0{from{opacity:.2;transform:translateY(-.22em)}}
.fg-orderlookup section:not([data-motion]) :is(*),.fg-orderlookup section:not([data-motion]) *::before,.fg-orderlookup section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-orderlookup *,.fg-orderlookup *::before,.fg-orderlookup *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
