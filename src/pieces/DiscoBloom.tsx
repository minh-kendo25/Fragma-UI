import { useState } from "react"
const identity = { name: "Mika Ito" }
export default function DiscoBloom({ profile }: { profile?: Record<string, string> } = {}) {
  const { name } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)

  return (
    <div className="fg-discobloom">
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
        <button type="button" onClick={next} aria-label="Change petals">
          {Array.from({ length: 6 + n * 3 }, (_, i) => (
            <i
              key={i}
              style={{
                transform: "rotate(" + (i * 360) / (6 + n * 3) + "deg)",
              }}
            />
          ))}
          <b key={n} className="fx">
            {name[0]}
          </b>
        </button>
        <div className="row">
          {name}
          <small>{6 + n * 3} petals ↗</small>
        </div>
      </section>
      <style>{`.fg-discobloom{--paper:#203bd9;--ink:#ffffff;--a:var(--fg-accent,#62e6d8);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#bd95ff44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#bd95ff36}
& .scenery svg{width:100%;height:100%;transform:scaleY(1)}
& .signal{stroke:#bd95ff;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:DiscoBloomPulse calc(6s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:DiscoBloomReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& button{position:relative;width:14em;height:14em;margin:auto;display:grid;place-items:center}
& i{position:absolute;bottom:50%;left:34%;width:32%;height:50%;border-radius:50%;background:linear-gradient(#ffb4ee,var(--a));transform-origin:bottom;transition:transform .7s;mix-blend-mode:screen}
& b{position:relative;border-radius:50%;text-align:center;background:black;font:italic 3em/2 Georgia;width:2em}
}
@keyframes DiscoBloomReveal{from{transform:rotate(-105deg) scale(.55);opacity:0}70%{transform:rotate(6deg)}}
@keyframes DiscoBloomPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-discobloom *, .fg-discobloom *::before, .fg-discobloom *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
