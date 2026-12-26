import { useState } from "react"
const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  email: "hello@example.com",
}
export default function DeveloperTerminal({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, email } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const items = ["whoami", "skills", "mail"]
  const [query, type] = useState("")
  return (
    <div className="fg-developerterminal">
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
        <small>● ● ● &nbsp; ~/portfolio</small>
        <strong>$ {items[n] ?? "?"}</strong>
        <output key={n} className="fx">
          {[name + " / " + role, "React · Rust · Figma", email][n] ?? "Try whoami, skills or mail"}
        </output>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const i = items.indexOf(query.trim().toLowerCase())
            set(i)
            type("")
          }}
        >
          <label>
            ❯{" "}
            <input
              aria-label="Command"
              placeholder="whoami"
              value={query}
              onChange={(e) => type(e.target.value)}
            />
          </label>
          <button type="submit">↵</button>
        </form>
        <div className="tabs">
          {items.map((item, i) => (
            <button type="button" key={item} aria-pressed={i === n} onClick={() => set(i)}>
              {item}
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-developerterminal{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#bcff61);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#ff845c44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#ff845c36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#ff845c;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:DeveloperTerminalPulse calc(6s / var(--fg-rate,1)) linear infinite}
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
& .fx{animation:DeveloperTerminalReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .tabs{display:flex;gap:.3em}
& .tabs button{flex:1;text-align:center;border:1px solid;border-radius:2em;padding:.65em .15em}
& .tabs [aria-pressed=true]{background:var(--ink);color:var(--paper)}
& section{font-family:monospace;color:var(--a);border:1px solid;border-radius:.7em;padding:1.3em;align-content:space-between}
& strong{font:2.1em monospace}
& output{white-space:nowrap;overflow:hidden;color:white}
& input{background:none;border:0;width:70%}
& .tabs button{border-radius:0}
& form{display:flex;justify-content:space-between}
& form button{width:3em}
}
@keyframes DeveloperTerminalReveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes DeveloperTerminalPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-developerterminal *, .fg-developerterminal *::before, .fg-developerterminal *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
