import { useState } from "react"
export default function LanguageDial() {
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)

  return (
    <div className="fg-languagedial">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          <path d="M-10 326H610M-10 336H610M48 420L65 44H78L91 420M504 420L521 44H534L547 420 M0 220L71 56Q300 416 528 56L600 220M0 20H600M0 40H600M0 380H600" />
          {Array.from({ length: 25 }, (_, i) => (
            <path key={i} d={"M" + (72 + i * 19) + " " + (56 + 1.25 * i * (24 - i)) + "V326"} />
          ))}
          <path className="trace" d="M0 220L71 56Q300 416 528 56L600 220 M0 336H600" />
        </svg>
      </div>
      <section>
        <button
          type="button"
          onClick={next}
          aria-label="Next language"
          style={{ transform: "rotate(" + n * 120 + "deg)" }}
        >
          ●
        </button>
        <div key={n} className="fx">
          <small>{["EN", "JA", "VI"][n]}</small>
          <strong>{["Hello", "やあ", "Chào"][n]}</strong>
          {["Fluent", "Native", "Basic"][n]}
        </div>
      </section>
      <style>{`.fg-languagedial{--paper:#62e6d8;--ink:#141417;--a:var(--fg-accent,#fff1d7);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(-1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:LanguageDialPlot calc(8s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:LanguageDialReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& section{grid-template-columns:1fr 1fr;align-items:center}
& button{height:12em;width:12em;border:1em solid #173733;background:radial-gradient(circle,#fff8d9 60%,#c6ab8f 69%);box-shadow:0 0 0 .3em #fff9;text-align:center;padding-bottom:7em;color:#db391f;transition:transform .75s}
& button{border-radius:50%}
}
@keyframes LanguageDialReveal{from{opacity:0;transform:rotateY(-85deg) scale(.78)}65%{transform:rotateY(9deg)}}
@keyframes LanguageDialPlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-languagedial *, .fg-languagedial *::before, .fg-languagedial *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
