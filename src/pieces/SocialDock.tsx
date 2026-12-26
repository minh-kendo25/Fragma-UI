import { useState } from "react"
const identity = { email: "hello@example.com" }
export default function SocialDock({ profile }: { profile?: Record<string, string> } = {}) {
  const { email } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const items = ["LinkedIn", "GitHub", "Email", "Dribbble"],
    links = [
      "https://linkedin.com",
      "https://github.com",
      "mailto:" + email,
      "https://dribbble.com",
    ]
  return (
    <div className="fg-socialdock">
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
        <div key={n} className="fx">
          <strong>{items[n]}</strong>
          {links[n]}
        </div>
        <div className="row">
          {items.map((s, i) => (
            <button
              type="button"
              aria-label={s}
              key={s}
              aria-pressed={n === i}
              onClick={() => set(i)}
              onFocus={() => set(i)}
            >
              {["in", "GH", "@", "◎"][i]}
            </button>
          ))}
        </div>
        <a href={links[n]}>Open ↗</a>
      </section>
      <style>{`.fg-socialdock{--paper:#203bd9;--ink:#ffffff;--a:var(--fg-accent,#62e6d8);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#bd95ff44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#bd95ff36}
& .scenery svg{width:100%;height:100%;transform:scaleY(1)}
& .signal{stroke:#bd95ff;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:SocialDockPulse calc(6s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:SocialDockReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
background:radial-gradient(ellipse at 20% 70%,#1077b4,transparent 48%),#101c57;& section{text-align:center;gap:1em;width:23em}
& .row{border-radius:2em;background:#fff3;border:1px solid #fffa;padding:.6em 1em}
& button{width:2em;height:2em;background:#fff;color:#162341;border-radius:30%;font-size:2em;text-align:center}
& button[aria-pressed=true],& button:hover{background:var(--a);transform:translateY(-.36em) scale(1.09)}
}
@keyframes SocialDockReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes SocialDockPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-socialdock *, .fg-socialdock *::before, .fg-socialdock *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
