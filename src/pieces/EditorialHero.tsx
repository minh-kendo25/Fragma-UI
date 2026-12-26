import { useState } from "react"
const identity = { name: "Mika Ito", role: "Visual designer", photo: "" }
export default function EditorialHero({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)

  return (
    <div className="fg-editorialhero">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="row">
          <small>MONOGRAPH № 0{n + 1}</small>
          <button type="button" className="step" onClick={next} aria-label="Next">
            ↗
          </button>
        </div>
        <strong style={{ fontSize: Math.min(4.4, 36 / name.length) + "em" }}>{name}</strong>
        <div key={n} className="row fx">
          <em>{[role, "Print maker", "Art director"][n]}</em>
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
        </div>
      </section>
      <style>{`.fg-editorialhero{--paper:#fff1d7;--ink:#141417;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:EditorialHeroSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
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
& .fx{animation:EditorialHeroReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .face{display:block;overflow:hidden;width:6em;aspect-ratio:1;border-radius:50%;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover}
& .step{background:var(--ink);color:var(--paper);font-size:1.6em;width:1.7em;height:1.7em;text-align:center;border-radius:50%}
& .step:hover{transform:rotate(45deg)}
& strong{font:italic 700 4.4em/.95 Georgia;border-block:2px solid;text-align:center}
& em{font:italic 2em Georgia;color:var(--a)}
& .face{width:5em;border-radius:50% 50% 0 0}
}
@keyframes EditorialHeroReveal{from{clip-path:inset(100% 0 0);transform:translateY(.45em)}to{clip-path:inset(0)}}
@keyframes EditorialHeroSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-editorialhero *, .fg-editorialhero *::before, .fg-editorialhero *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
