import { useState } from "react"
const identity = { photo: "" }
export default function SkillOrbit({ profile }: { profile?: Record<string, string> } = {}) {
  const { photo } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const items = ["Figma", "React", "Type", "Rust"]
  return (
    <div className="fg-skillorbit">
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
        <div className="orbit">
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
          {items.map((s, i) => (
            <button
              type="button"
              key={s}
              aria-pressed={n === i}
              onClick={() => set(i)}
              style={{
                transform:
                  "rotate(" +
                  (i - n) * 90 +
                  "deg) translateX(5.75em) rotate(" +
                  (n - i) * 90 +
                  "deg)",
              }}
            >
              {s.slice(0, 2)}
            </button>
          ))}
        </div>
        <div className="fx" key={n}>
          <small>TOOLKIT / 0{n + 1}</small>
          <strong>{items[n]}</strong>
          {[4, 3, 6, 2][n]} years
        </div>
      </section>
      <style>{`.fg-skillorbit{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ceb4ff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#bd95ff44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#bd95ff36}
& .scenery svg{width:100%;height:100%;transform:scaleY(1)}
& .signal{stroke:#bd95ff;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:SkillOrbitPulse calc(6s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:SkillOrbitReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .face{display:block;overflow:hidden;width:6em;aspect-ratio:1;border-radius:50%;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover}
& section{display:flex;align-items:center;justify-content:space-around}
& .orbit{position:relative;width:11.5em;aspect-ratio:1;border:1px dashed #aaa;border-radius:50%;display:grid;place-items:center}
& button{position:absolute;top:calc(50% - 1.6em);left:calc(50% - 1.6em);background:#393045;width:3.2em;height:3.2em;border-radius:50%;text-align:center;transition:transform .65s}
& button[aria-pressed=true]{background:var(--a);color:black}
& strong{font-size:2em}
}
@keyframes SkillOrbitReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes SkillOrbitPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-skillorbit *, .fg-skillorbit *::before, .fg-skillorbit *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
