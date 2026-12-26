import { useEffect, useState } from "react"
const identity = { name: "Mika Ito" }
export default function OrbitClock({ profile }: { profile?: Record<string, string> } = {}) {
  const { name } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const items = ["Hanoi", "Seoul", "UTC"]
  const [now, tick] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => tick(new Date()), 30000)
    return () => clearInterval(timer)
  }, [])
  const hour = now.getUTCHours(),
    min = now.getUTCMinutes()
  return (
    <div className="fg-orbitclock">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          <g transform="translate(411 44)">
            <path d="M-52 68L122 -20L303 70 M-62 216L120 123L314 220 M-52 376L120 288L300 376M0 16V396 M122 -42V400 M240 0V390" />
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                transform={"translate(0 " + i * 32 + ")"}
                d="M0 50L122 0L236 50L116 100Z M116 100V132 M0 50V82"
              />
            ))}
          </g>
          <path d="M-10 124L84 168V410M84 168L191 114V404 M0 202L84 246L191 192L262 226V404 M-10 308L84 352L191 298L262 332L407 260M30 0V400M0 35H600" />
          <path
            className="trace"
            d="M0 202L84 246L191 192L262 226V404 M411 400V94L533 44V400 M0 35H600"
          />
        </svg>
      </div>
      <section>
        <div className="clock">
          <i
            style={{
              transform: "rotate(" + ((hour + [7, 9, 0][n]) * 30 + min / 2) + "deg)",
            }}
          />
          <i style={{ transform: "rotate(" + min * 6 + "deg)" }} />
        </div>
        <div>
          <small>{name}</small>
          <div className="tabs">
            {items.map((item, i) => (
              <button type="button" key={item} aria-pressed={i === n} onClick={() => set(i)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>
      <style>{`.fg-orbitclock{--paper:#fff1d7;--ink:#141417;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:OrbitClockPlot calc(8s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:OrbitClockReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .tabs{display:flex;gap:.3em}
& .tabs button{flex:1;text-align:center;border:1px solid;border-radius:2em;padding:.65em .15em}
& .tabs [aria-pressed=true]{background:var(--ink);color:var(--paper)}
& section{grid-template-columns:15em 1fr;align-items:center}
& .clock{width:14em;height:14em;position:relative;background:radial-gradient(circle,#fff1d7 62%,transparent 63%),repeating-conic-gradient(#171718 0 2deg,transparent 2deg 30deg);border:2px solid;border-radius:50%}
& i{position:absolute;bottom:50%;left:49%;width:.3em;background:black;height:30%;transform-origin:bottom;transition:transform .7s}
& i+i{height:42%;background:var(--a)}
& .tabs{flex-direction:column;margin-top:1em}
}
@keyframes OrbitClockReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes OrbitClockPlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-orbitclock *, .fg-orbitclock *::before, .fg-orbitclock *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
