import { useState } from "react"
const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  email: "hello@example.com",
}
export default function PaperFan({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, email } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const items = ["Name", "Role", "Mail"]
  return (
    <div className="fg-paperfan">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="row">
          {items.map((x, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={i === n}
              onClick={() => set(i)}
              style={{
                transform:
                  "rotate(" + (i - 1) * 24 + "deg) translateY(" + (i === n ? -2 : 0) + "em)",
              }}
            >
              {x}
              <strong>{["✳", "✽", "✦"][i]}</strong>
            </button>
          ))}
        </div>
        <output className="fx" key={n}>
          {[name, role, email][n]}
        </output>
      </section>
      <style>{`.fg-paperfan{--paper:#62e6d8;--ink:#141417;--a:var(--fg-accent,#fff1d7);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(33deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:PaperFanSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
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
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:PaperFanReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .row{justify-content:center;gap:0;margin-top:3em}
& button{width:6.6em;height:10em;transform-origin:bottom;background:var(--a);border:1px solid;border-radius:.7em;text-align:center;box-shadow:.4em .3em .5em #0002}
& button[aria-pressed=true]{background:#192325;color:white;z-index:1}
& strong{font-size:4em}
& output{text-align:center}
}
@keyframes PaperFanReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes PaperFanSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-paperfan *, .fg-paperfan *::before, .fg-paperfan *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
