import { useState } from "react"
const identity = { name: "Mika Ito", email: "hello@example.com" }
export default function MailPress({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, email } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-mailpress">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <button type="button" onClick={() => set(n ? 0 : 1)}>
          ✳ {n ? "Retract" : "Print contact"} ↓
        </button>
        {!!n && (
          <div className="fx">
            <small>CONTACT Nº 001</small>
            <strong>{name}</strong>
            {email}
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email)
                  set(2)
                } catch {
                  set(3)
                }
              }}
            >
              {["", "Copy", "Copied ✓", "Select email above"][n]}
            </button>
          </div>
        )}
      </section>
      <style>{`.fg-mailpress{--paper:#deded9;--ink:#141417;--a:var(--fg-accent,#ff8238);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(33deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:MailPressSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .scenery i{background:radial-gradient(ellipse at 20% 25%,#fff9df78,transparent 48%),radial-gradient(ellipse at 65% 92%,#b490df4d,transparent 55%);mask-image:none}
& .scenery i:before,& .scenery i:after{content:"";position:absolute;inset:-30% 50% 20% -20%;border-radius:50%;box-shadow:1cqw 1cqw 4cqw #411d4510,inset -1cqw -1cqw 4cqw #fff8e744}
& .scenery i:after{inset:40% -22% -30% 52%}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:MailPressReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& section{align-content:start;padding-top:2em;width:18em;gap:0}
& button{padding:.9em;text-align:center;background:var(--ink);color:white;border-radius:.6em}
& .fx{width:16em;background:white;margin:auto;padding:1em;display:grid;gap:.5em;transform-origin:top;border-bottom:.35em dashed #bbb}
& strong{font-size:2em}
& .fx button{background:var(--a);color:black}
}
@keyframes MailPressReveal{from{transform:scaleY(.03)}}
@keyframes MailPressSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-mailpress *, .fg-mailpress *::before, .fg-mailpress *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
