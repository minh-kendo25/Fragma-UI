import { useState } from "react"
export default function TimeZonePair() {
  const [n, set] = useState(9)
  return (
    <div className="fg-timezonepair">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        data-night={(n + 9) % 24 < 6 || (n + 9) % 24 >= 18}
      >
        <header>
          <strong>World clock</strong>
          <small>UTC hour</small>
        </header>
        <div className="visual" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="47" fill="#172045" stroke="currentColor" strokeWidth="2" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d="M50 8V15"
                transform={"rotate(" + 30 * i + " 50 50)"}
                stroke="currentColor"
                strokeWidth="3"
              />
            ))}
            <path d="M50 50V17" stroke="white" strokeWidth="3" />
            <g
              style={{
                transformOrigin: "50px 50px",
                transform: "rotate(" + (n + 9) * 30 + "deg)",
              }}
            >
              <path stroke="currentColor" strokeWidth="5" d="M50 55V26" />
            </g>
          </svg>
        </div>
        <output key={n} className="value">
          {String((n + 9) % 24).padStart(2, "0") + ":00"}
        </output>
        <div>
          Tokyo {n >= 15 ? "+1 day" : ""} · Hanoi {(n + 7) % 24}:00 {n >= 17 ? "+1 day" : ""}
        </div>
        <input
          aria-label="UTC hour"
          type="range"
          min="0"
          max="23"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
        <div className="row">
          <small>0</small>
          <b className="accent">{n} UTC</b>
          <small>23</small>
        </div>
      </section>
      <style>{`.fg-timezonepair{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#ffffff;background:radial-gradient(ellipse at 90% 10%,#86f8f059,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#122044;--accent:var(--fg-accent,#86f8f0);--tile:#ffffff19;--ink:#062f34;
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .accent{color:var(--accent)}
& input{width:100%;accent-color:var(--accent);margin:.8em 0;padding:0}
& .value{font-family:monospace;letter-spacing:.015em}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{width:6em;float:right;color:var(--accent)}
& .visual g{transition:transform .3s}
& input{display:block;clear:both}
& .visual{height:5.6em;width:5.6em}
& section{isolation:isolate;position:relative}
& section:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 90% 0%,#f99031bb,transparent 65%),#344ba9;opacity:1;transition:opacity .52s}
& section[data-night=true]:before{opacity:0}
& output{animation:TimeZonePairFx0 calc(240ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes TimeZonePairFx0{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
.fg-timezonepair section:not([data-motion]) :is(*),.fg-timezonepair section:not([data-motion]) *::before,.fg-timezonepair section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-timezonepair *,.fg-timezonepair *::before,.fg-timezonepair *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
