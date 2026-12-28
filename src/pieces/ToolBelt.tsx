import { useState } from "react"
export default function ToolBelt() {
  const [n, set] = useState(0)
  const items = ["Pencil", "Figma", "Glyphs", "Motion"]
  return (
    <div className="fg-toolbelt">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={
                "M-50 " +
                (150 + i * 18) +
                " C 125 " +
                (45 - i * 9) +
                " 420 " +
                (520 - i * 15) +
                " 660 " +
                (138 + i * 12)
              }
            />
          ))}
          <path
            className="signal"
            d="M-50 168 C125 36 420 505 660 150 M-50 240 C125 0 420 445 660 198"
          />
        </svg>
      </div>
      <section>
        <div className="row">
          <strong>{items[n]}</strong>
          <small>MY KIT</small>
        </div>
        <div className="tb-tools">
          {items.map((x, i) => (
            <button
              type="button"
              aria-label={x}
              key={x}
              aria-pressed={i === n}
              onClick={() => set(i)}
            >
              {["✎", "⌘", "⌗", "✦"][i]}
            </button>
          ))}
        </div>
        <output key={n} className="fx">
          {["Visual design", "Prototyping", "Type systems", "Animation"][n]}
        </output>
      </section>
      <style>{`.fg-toolbelt{--paper:#ffda43;--ink:#141417;--a:var(--fg-accent,#ffffff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#62ffca44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#62ffca36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#62ffca;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:ToolBeltPulse calc(6s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:ToolBeltReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .tb-tools{display:flex;background:black;padding:.55em;border-radius:1em;gap:.35em;margin-top:1em}
& button{font:3em/2 Georgia;flex:1;border-radius:.25em;background:var(--a);text-align:center}
& button[aria-pressed=true]{transform:translateY(-.45em) rotate(-6deg);background:#ff6a39}
}
@keyframes ToolBeltReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes ToolBeltPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-toolbelt *, .fg-toolbelt *::before, .fg-toolbelt *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
