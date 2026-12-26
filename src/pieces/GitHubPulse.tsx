import { useState } from "react"
const identity = { name: "Mika Ito" }
export default function GitHubPulse({ profile }: { profile?: Record<string, string> } = {}) {
  const { name } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const totals = [21, 14, 34, 18, 27, 3, 9, 19, 57, 36, 17, 8]
  return (
    <div className="fg-githubpulse">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          {[0, 1].map((side) => (
            <g key={side} transform={side ? "translate(600 400) rotate(180)" : undefined}>
              {Array.from({ length: 7 }, (_, i) => (
                <path
                  key={i}
                  transform={"translate(" + -16 * i + " " + 16 * i + ")"}
                  d="M-30 123H66L128 61H302L364 -1M-20 231L70 321H169L218 370H240a4 4 0 1 1 0 1"
                />
              ))}
              <path
                className="signal"
                d="M-30 123H66L128 61H302L364 -1 M-20 231L70 321H169L218 370H240"
              />
            </g>
          ))}
        </svg>
      </div>
      <section>
        <div className="row">
          <strong>{totals[n]}</strong>
          <small>COMMITS / DEMO</small>
        </div>
        <div className="heat">
          {totals.map((t, i) => (
            <button
              type="button"
              key={i}
              aria-label={"Week " + (i + 1)}
              aria-pressed={n === i}
              onClick={() => set(i)}
            >
              {Array.from({ length: 7 }, (_, j) => (
                <i key={j} style={{ opacity: 0.14 + ((j * 17 + t) % 11) / 12 }} />
              ))}
            </button>
          ))}
        </div>
        <output className="fx" key={n}>
          Week {n + 1} · {name}
        </output>
      </section>
      <style>{`.fg-githubpulse{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#bcff61);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#ff845c44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#ff845c36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#ff845c;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:GitHubPulsePulse calc(6s / var(--fg-rate,1)) linear infinite}
& .scenery{color:#69efda40;background:radial-gradient(ellipse at 0 80%,#077d853b,transparent 60%),radial-gradient(ellipse at 97% 8%,#204edf38,transparent 55%)}
& .scenery .signal{stroke:#70edfa}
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
& .fx{animation:GitHubPulseReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .heat{display:flex}
& button{display:grid;flex:1;gap:.15em;justify-content:center;padding:.22em}
& i{width:1.1em;height:1.1em;background:var(--a);border-radius:.16em}
& button[aria-pressed=true]{outline:1px solid;transform:translateY(-.3em)}
& button{padding:.1em}
}
@keyframes GitHubPulseReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes GitHubPulsePulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-githubpulse *, .fg-githubpulse *::before, .fg-githubpulse *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
