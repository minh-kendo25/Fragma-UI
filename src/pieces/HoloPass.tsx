import { useState } from "react"
const identity = { name: "Mika Ito", role: "Visual designer" }
export default function HoloPass({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)

  return (
    <div className="fg-holopass">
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
        <button
          type="button"
          onPointerMove={(e) => {
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
            const el = e.currentTarget,
              b = el.getBoundingClientRect()
            el.style.setProperty("--x", ((e.clientX - b.left) / b.width - 0.5) * 22 + "deg")
            el.style.setProperty("--y", (0.5 - (e.clientY - b.top) / b.height) * 22 + "deg")
            el.style.setProperty("--light", ((e.clientX - b.left) / b.width) * 100 + "%")
          }}
          onPointerLeave={(e) => {
            for (const k of ["--x", "--y", "--light"]) e.currentTarget.style.removeProperty(k)
          }}
          onClick={next}
          style={{ filter: "hue-rotate(" + n * 90 + "deg)" }}
        >
          <small>FUTURE TALENT ↗ 00{n + 1}</small>
          <span className="fx" key={n}>
            ✺
          </span>
          <strong>{name}</strong>
          {role}
        </button>
      </section>
      <style>{`.fg-holopass{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#62ffca44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#62ffca36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#62ffca;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:HoloPassPulse calc(6s / var(--fg-rate,1)) linear infinite}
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
& .fx{animation:HoloPassReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& button{transform:rotateX(var(--y,0deg)) rotateY(var(--x,0deg));background:linear-gradient(115deg,transparent, #fff5 var(--light,25%),transparent 62%),#ffffff17;border:1px solid #fffb;box-shadow:inset 0 0 1em #fff3,0 1em 2em #0004;transition:transform .18s;background:conic-gradient(from var(--x,0deg) at var(--light,40%) 50%,#fff,#b6f,#adf,#ffc,#8ed,#fff);border-radius:1em;color:#251a48;width:22em;height:14em;margin:auto;padding:1em}
& span{font:6em/.95 Georgia;display:block;text-align:right}
}
@keyframes HoloPassReveal{from{transform:rotate(-105deg) scale(.55);opacity:0}70%{transform:rotate(6deg)}}
@keyframes HoloPassPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-holopass *, .fg-holopass *::before, .fg-holopass *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
