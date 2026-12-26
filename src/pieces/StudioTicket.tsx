import { useState } from "react"
const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  email: "hello@example.com",
}
export default function StudioTicket({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, email } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-studioticket">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div>
          <small>✳ ADMIT ONE / 008</small>
          <strong>{name}</strong>
          {role}
          <hr />
          {n ? email : "GUEST · FRONT ROW"}
        </div>
        <button type="button" onClick={() => set(1 - n)}>
          <span key={n} className="fx">
            {n ? "Reset ↺" : "Tear ↗"}
          </span>
        </button>
      </section>
      <style>{`.fg-studioticket{--paper:#ffda43;--ink:#141417;--a:var(--fg-accent,#ffffff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:StudioTicketSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:StudioTicketReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& section{grid-template-columns:3fr 1fr;gap:0;rotate:-5deg;width:25em}
& section>div{padding:1.6em;background:white;border:2px solid}
& strong{margin:.4em 0}
& button{background:#111;color:white;text-align:center;border-left:2px dashed white}
& .fx{display:block;writing-mode:vertical-rl;font-size:1.65em;margin:auto}
}
@keyframes StudioTicketReveal{from{transform:translateX(26%) rotateY(-22deg);opacity:0}}
@keyframes StudioTicketSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-studioticket *, .fg-studioticket *::before, .fg-studioticket *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
