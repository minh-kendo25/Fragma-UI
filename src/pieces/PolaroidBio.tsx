import { useState, useRef } from "react"
const identity = { name: "Mika Ito", role: "Visual designer", photo: "" }
export default function PolaroidBio({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const start = useRef(0)
  return (
    <div className="fg-polaroidbio">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <button
          type="button"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            start.current = e.clientX
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.style.translate =
                Math.max(-6, Math.min(6, (e.clientX - start.current) / 18)) + "em"
          }}
          onPointerUp={(e) => {
            e.currentTarget.style.translate = ""
          }}
          onPointerCancel={(e) => {
            e.currentTarget.style.translate = ""
          }}
          aria-pressed={n === 1}
          onLostPointerCapture={(e) => {
            e.currentTarget.style.translate = ""
          }}
          onClick={(e) => {
            if (!e.detail || Math.abs(e.clientX - start.current) < 6) set(1 - n)
          }}
        >
          <span className="rotor">
            <span className="fx" aria-hidden={n === 1}>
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
              <em>{name} ✴</em>
            </span>
            <span className="fx reverse" aria-hidden={n === 0}>
              <em>
                From Kyoto,
                <br />
                with love.
              </em>
              {role}
            </span>
          </span>
        </button>
      </section>
      <style>{`.fg-polaroidbio{--paper:#482922;--ink:#fff1d7;--a:var(--fg-accent,#ffda43);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:PolaroidBioSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& .face{display:block;overflow:hidden;width:6em;aspect-ratio:1;border-radius:50%;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover}
background:radial-gradient(#ffffff30 1px,transparent 1px) 0 0/12px 12px,var(--paper);& button{touch-action:pan-y;transition:translate .45s cubic-bezier(.2,.9,.35,1.25);&:active{transition:none}user-select:none;justify-self:center;transform:rotate(-7deg);position:relative}
& .fx{display:grid;place-items:center;background:var(--ink);color:var(--paper);padding:.75em;width:13em;height:15em;box-shadow:1em 1em 2em #0005}
& .face{width:100%;border-radius:0;pointer-events:none}
& em{font:italic bold 1.45em Georgia}
& button{perspective:50em}
& .rotor{display:grid;transform-style:preserve-3d;transition:transform calc(690ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.33,.04,.22,1))}
& .rotor>.fx{grid-area:1/1;backface-visibility:hidden;pointer-events:none}
& .reverse{transform:rotateX(180deg)}
& button[aria-pressed=true] .rotor{transform:rotateX(-180deg)}
}
@keyframes PolaroidBioSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-polaroidbio *, .fg-polaroidbio *::before, .fg-polaroidbio *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
