import { useState } from "react"
const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  email: "hello@example.com",
}
export default function LetterBio({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, email } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-letterbio">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <button type="button" aria-expanded={!!n} onClick={() => set(1 - n)}>
          <span>
            <em>Dear reader,</em>
            <br />
            {role}
            <br />
            {email}
            <br />— {name}
          </span>
          <b>{n ? "Close" : "Open letter"} ↗</b>
        </button>
      </section>
      <style>{`.fg-letterbio{--paper:#482922;--ink:#fff1d7;--a:var(--fg-accent,#ffda43);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:LetterBioSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& .fx{animation:LetterBioReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& button{position:relative;margin:auto;width:20em;height:10em;background:#bc5e34;translate:0 3em}
& span{position:absolute;inset:.5em .6em;background:var(--ink);color:var(--paper);padding:1em;transition:transform .6s}
& em{font:italic 1.6em Georgia}
& button[aria-expanded=true] span{transform:translateY(-6.5em) rotate(-4deg)}
& b{position:absolute;inset:0;display:grid;place-items:end center;padding:2em;clip-path:polygon(0 0,50% 40%,100% 0,100% 100%,0 100%);background:var(--a);color:var(--paper)}
& button[aria-expanded=false] span{color:transparent}
}
@keyframes LetterBioReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes LetterBioSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-letterbio *, .fg-letterbio *::before, .fg-letterbio *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
