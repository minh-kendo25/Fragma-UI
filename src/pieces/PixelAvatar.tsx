import { useState } from "react"
const identity = { name: "Mika Ito" }
export default function PixelAvatar({ profile }: { profile?: Record<string, string> } = {}) {
  const { name } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-pixelavatar">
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
          onClick={() => set(1 - n)}
          aria-label="Blink"
        >
          <span key={n} className="fx">
            <i />
            <i />
          </span>
          <b>{n ? "ᴗ" : "▰"}</b>
        </button>
        <small>{name} / PLAYER 01</small>
      </section>
      <style>{`.fg-pixelavatar{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#bcff61);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#ff845c44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#ff845c36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#ff845c;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:PixelAvatarPulse calc(6s / var(--fg-rate,1)) linear infinite}
& .scenery{color:#69efda40;background:radial-gradient(ellipse at 0 80%,#077d853b,transparent 60%),radial-gradient(ellipse at 97% 8%,#204edf38,transparent 55%)}
& .scenery .signal{stroke:#70edfa}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:PixelAvatarReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
background:linear-gradient(#fff1 1px,transparent 1px) 0 0/1em 1em,linear-gradient(90deg,#fff1 1px,transparent 1px) 0 0/1em 1em,#101418;& section{justify-items:center}
& button{background:var(--a);color:black;width:13em;height:12em;border-radius:2em;box-shadow:0 .6em #588d16;transform:rotateY(var(--x,0deg)) rotateX(var(--y,0deg));text-align:center}
& .fx{display:flex;justify-content:space-around;translate:calc((var(--light,50%) - 50%) * .3) 0}
& i{background:black;width:1.5em;height:3em;box-shadow:inset .5em .5em white}
& b{font:2em monospace}
& small{margin-top:1em}
}
@keyframes PixelAvatarReveal{0%,70%{transform:scaleY(1)}32%{transform:scaleY(.04)}}
@keyframes PixelAvatarPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-pixelavatar *, .fg-pixelavatar *::before, .fg-pixelavatar *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
