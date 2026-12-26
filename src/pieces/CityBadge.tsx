import { useState } from "react"
const identity = { name: "Mika Ito", role: "Visual designer", photo: "" }
export default function CityBadge({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)

  return (
    <div className="fg-citybadge">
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
        <div className="row">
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
          <div>
            <strong>{name}</strong>
            {role}
          </div>
          <button type="button" className="step" onClick={next} aria-label="Next">
            ↗
          </button>
        </div>
        <div className="city fx" key={n}>
          {["Hà Nội", "Seoul", "Osaka"][n]}
          <small> UTC +{n ? 9 : 7}</small>
        </div>
      </section>
      <style>{`.fg-citybadge{--paper:#62e6d8;--ink:#141417;--a:var(--fg-accent,#fff1d7);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:CityBadgePlot calc(8s / var(--fg-rate,1)) linear infinite}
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
& .fx{animation:CityBadgeReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .face{display:block;overflow:hidden;width:6em;aspect-ratio:1;border-radius:50%;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover}
& .step{background:var(--ink);color:var(--paper);font-size:1.6em;width:1.7em;height:1.7em;text-align:center;border-radius:50%}
& .step:hover{transform:rotate(45deg)}
& section{background:var(--a);border-radius:2em;padding:1.5em;height:15em;width:24em;gap:2em}
& strong{font-size:1.7em}
& .city{font:bold 3em Georgia;border-top:1px solid}
& small{font-size:.32em}
}
@keyframes CityBadgeReveal{from{clip-path:inset(100% 0 0);transform:translateY(.45em)}to{clip-path:inset(0)}}
@keyframes CityBadgePlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-citybadge *, .fg-citybadge *::before, .fg-citybadge *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
