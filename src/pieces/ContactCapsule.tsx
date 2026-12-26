import { useState } from "react"
const identity = { name: "Mika Ito", email: "hello@example.com" }
export default function ContactCapsule({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, email } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-contactcapsule">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <strong>Let’s talk.</strong>
        <div className="row">
          <button type="button" onClick={() => set(1 - n)} aria-expanded={!!n}>
            {n ? "×" : "@"}
          </button>
          {n ? (
            <a key={n} className="fx" href={"mailto:" + email}>
              {email} ↗
            </a>
          ) : (
            <span key={n} className="fx">
              {name}
            </span>
          )}
        </div>
      </section>
      <style>{`.fg-contactcapsule{--paper:#ffbcd9;--ink:#141417;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:ContactCapsuleSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:ContactCapsuleReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& section{justify-items:center}
& strong{font:italic bold 4em Georgia}
& .row{border-radius:5em;background:black;color:white;padding:.55em 1.5em .55em .55em;justify-content:start}
& button{background:var(--a);color:black;border-radius:50%;width:2em;height:2em;text-align:center;font-size:2em}
& button[aria-expanded=true]{transform:rotate(180deg)}
& .row{max-width:100%;overflow-wrap:anywhere}
& button{flex:none}
}
@keyframes ContactCapsuleReveal{from{transform:translateX(26%) rotateY(-22deg);opacity:0}}
@keyframes ContactCapsuleSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-contactcapsule *, .fg-contactcapsule *::before, .fg-contactcapsule *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
