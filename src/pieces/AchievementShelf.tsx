import { useState } from "react"
export default function AchievementShelf() {
  const [n, set] = useState(0)

  return (
    <div className="fg-achievementshelf">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="row">
          {["✦", "✺", "✿"].map((x, i) => (
            <button
              type="button"
              key={x}
              aria-label={"Award " + (i + 1)}
              aria-pressed={n === i}
              onClick={() => set(i)}
            >
              {x}
            </button>
          ))}
        </div>
        <div key={n} className="fx">
          <strong>{["Gold", "Merit", "Silver"][n]}</strong>
          {["Poster", "Mobile", "Brand"][n]} / 202{n + 3}
        </div>
      </section>
      <style>{`.fg-achievementshelf{--paper:#482922;--ink:#fff1d7;--a:var(--fg-accent,#ffda43);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:AchievementShelfSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:AchievementShelfReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .row{justify-content:space-around;border-bottom:.55em ridge #b78055;box-shadow:0 .65em .6em #0004}
& button{font:5em/1.45 Georgia;color:#d19b70;text-shadow:0 .05em #89512d}
& button[aria-pressed=true]{color:var(--a);transform:translateY(-.15em) rotate(14deg)}
& .fx{text-align:center;margin-top:.5em}
}
@keyframes AchievementShelfReveal{from{opacity:0;transform:scale(2.4) rotate(20deg)}40%{opacity:1;transform:scale(.86)}60%{transform:scale(1.08)}}
@keyframes AchievementShelfSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-achievementshelf *, .fg-achievementshelf *::before, .fg-achievementshelf *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
