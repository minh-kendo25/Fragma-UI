import { useState } from "react"
export default function DriveSearch() {
  const [query, edit] = useState("")
  const rows = [
    ["Brand.pdf", "3 MB"],
    ["Hero.webp", "82 KB"],
    ["Notes.md", "1 KB"],
    ["Map.pdf", "2 MB"],
  ].filter((r) => r.join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="fg-drivesearch">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>My drive</strong>
          <output>{rows.length} results</output>
        </header>
        <input
          type="search"
          aria-label="Search files"
          placeholder="Search files"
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
      <style>{`.fg-drivesearch{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#ffffff;background:radial-gradient(ellipse at 90% 10%,#86f8f059,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#122044;--accent:var(--fg-accent,#86f8f0);--tile:#ffffff19;--ink:#062f34;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;border:1px solid #ffffff55;border-radius:1.5em;padding:1em;background:#ffffff0d;box-shadow:inset 0 1px 1px #ffffff75,0 .7em 1em #10102030;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.1em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .stack{display:grid;gap:.38em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& input{width:100%;margin-bottom:.6em}& .stack .row{padding:.44em .2em;border-bottom:1px solid #8885}
& .stack .row{padding:.21em .1em}
& input::placeholder{color:inherit;opacity:.74}
& .stack{grid-template-columns:1fr 1fr;gap:.5em}
& .stack .row{background:var(--tile);display:flex;flex-direction:column;align-items:start;gap:.1em;border:none;padding:.56em;border-radius:.5em}
& input{border:1px solid currentColor}
& .stack .row{position:relative;padding-left:3em}
& .stack .row:before{content:"";position:absolute;left:.55em;top:.9em;width:1.9em;height:1.5em;clip-path:polygon(0 0,40% 0,55% 20%,100% 20%,100% 100%,0 100%);background:linear-gradient(#ef9f38 30%,#ffda75 30%);border-radius:.22em}
& input{border-radius:3em}

& .stack .row:before{transform-origin:center bottom}
& .stack .row:after{content:"";position:absolute;left:.55em;top:1.35em;width:1.9em;height:1.1em;background:#ffcf63;border-radius:.14em;box-shadow:0 .15em .3em #0003;transform-origin:bottom;transition:transform .26s}
& .stack .row:hover:after{transform:perspective(3em) rotateX(-43deg)}
& .stack .row:after{animation:DriveSearchFx0 calc(510ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .stack .row:nth-child(2){animation-delay:35ms}
& .stack .row:nth-child(3){animation-delay:70ms}
& section{height:16em;display:flex;flex-direction:column;justify-content:flex-start}& .stack{flex:none}
}
@keyframes DriveSearchFx0{from{transform:perspective(3em) rotateX(-70deg)}}
.fg-drivesearch section:not([data-motion]) :is(*),.fg-drivesearch section:not([data-motion]) *::before,.fg-drivesearch section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-drivesearch *,.fg-drivesearch *::before,.fg-drivesearch *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
