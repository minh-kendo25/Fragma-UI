import { useState } from "react"
const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  photo: "",
  email: "hello@example.com",
}
export default function PersonalOS({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo, email } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const items = ["About", "Studio", "Email"]
  return (
    <div className="fg-personalos">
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
        <div>
          {items.map((x, i) => (
            <button type="button" aria-pressed={i === n} key={x} onClick={() => set(i)}>
              ▣<br />
              {x}
            </button>
          ))}
        </div>
        {n >= 0 && (
          <div className="win fx" key={n}>
            <div className="row">
              {items[n]}
              <button type="button" aria-label="Close" onClick={() => set(-1)}>
                ×
              </button>
            </div>
            {n === 0 && (
              <>
                <span className="face">
                  {photo ? (
                    <img alt="" src={photo} />
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="#ffc391" />
                      <circle cx="70" cy="30" r="23" fill="#fff0bf" />
                      <path fill="#242032" d="M13 85Q25 63 22 37C19 3 77 -4 78 34L87 86Z" />
                      <path fill="#cb583a" d="M0 100Q6 73 42 71L58 71Q94 75 100 100" />
                      <path fill="#f59974" d="M41 57V76Q52 89 59 76V56" />
                      <path fill="#ffb38c" d="M31 40Q49 35 58 23L71 37Q74 67 54 68Q33 68 31 40" />
                      <g fill="#242032">
                        <circle cx="43" cy="44" r="2" />
                        <circle cx="62" cy="44" r="2" />
                      </g>
                      <path d="M49 56Q54 59 59 54" stroke="#782f29" strokeWidth="2" fill="none" />
                      <circle fill="#ffeb94" cx="29" cy="54" r="4" />
                    </svg>
                  )}
                </span>
                <b>{name}</b>
              </>
            )}
            {[role, "Tokyo · 10am–5pm", email][n]}
          </div>
        )}
      </section>
      <style>{`.fg-personalos{--paper:#ceb4ff;--ink:#141417;--a:var(--fg-accent,#ffffff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#bd95ff44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#bd95ff36}
& .scenery svg{width:100%;height:100%;transform:scaleY(1)}
& .signal{stroke:#bd95ff;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:PersonalOSPulse calc(6s / var(--fg-rate,1)) linear infinite}
& .scenery{color:#69efda40;background:radial-gradient(ellipse at 0 80%,#077d853b,transparent 60%),radial-gradient(ellipse at 97% 8%,#204edf38,transparent 55%)}
& .scenery .signal{stroke:#70edfa}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:PersonalOSReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .face{display:block;overflow:hidden;width:6em;aspect-ratio:1;border-radius:50%;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover}
background:repeating-linear-gradient(45deg,#ffffff24 0 2px,transparent 2px 7px),var(--paper);& section{grid-template-columns:6em 19em;align-items:center}
& button{display:block;text-align:center;padding:.65em;width:100%}
& button[aria-pressed=true]{background:#fff6}
& .win{height:14em;background:white;border:2px solid;box-shadow:.4em .4em;display:flex;flex-direction:column;align-items:center;gap:.6em}
& .row{width:100%;background:#312992;color:white;padding-left:1em}
& .row button{width:3em}
}
@keyframes PersonalOSReveal{from{transform-origin:left bottom;transform:scale(.1)}}
@keyframes PersonalOSPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-personalos *, .fg-personalos *::before, .fg-personalos *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
