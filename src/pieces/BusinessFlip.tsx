import { useState } from "react"
const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  email: "hello@example.com",
}
export default function BusinessFlip({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, email } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-businessflip">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <button type="button" aria-pressed={n === 1} onClick={() => set(1 - n)}>
          <span className="rotor">
            <span className="fx" aria-hidden={n === 1}>
              <small>ATELIER ✳</small>
              <strong>{name}</strong>
              {role} ↻
            </span>
            <span className="fx reverse" aria-hidden={n === 0}>
              <small>CONTACT ✳</small>
              <strong>Write me</strong>
              {email} ↻
            </span>
          </span>
        </button>
      </section>
      <style>{`.fg-businessflip{--paper:#482922;--ink:#fff1d7;--a:var(--fg-accent,#ffda43);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:BusinessFlipSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& section{justify-items:center}
& .fx{width:22em;height:12em;display:flex;flex-direction:column;justify-content:space-between;background:var(--ink);color:var(--paper);padding:1.4em;box-shadow:1em 1em #281411}
& strong{font:italic 3em Georgia}
& .fx.reverse{background:#fff0cf;color:#482922;box-shadow:-1em 1em #281411}
& button{perspective:50em;rotate:-5deg}
& .rotor{display:grid;transform-style:preserve-3d;transition:transform calc(650ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.33,.04,.22,1))}
& .rotor>.fx{grid-area:1/1;backface-visibility:hidden;pointer-events:none}
& .reverse{transform:rotateY(180deg)}
& button[aria-pressed=true] .rotor{transform:rotateY(180deg)}
}
@keyframes BusinessFlipSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-businessflip *, .fg-businessflip *::before, .fg-businessflip *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
