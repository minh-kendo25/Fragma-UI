import { useState } from "react"
export default function ProjectReel() {
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)
  const projects = ["Forma", "Tidal", "Index"]
  return (
    <div className="fg-projectreel">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={
                "M-50 " +
                (150 + i * 18) +
                " C 125 " +
                (45 - i * 9) +
                " 420 " +
                (520 - i * 15) +
                " 660 " +
                (138 + i * 12)
              }
            />
          ))}
          <path
            className="signal"
            d="M-50 168 C125 36 420 505 660 150 M-50 240 C125 0 420 445 660 198"
          />
        </svg>
      </div>
      <section>
        <div className="fx" key={n}>
          <span className="art" data-art={n}>
            <i />
            <i />
            <i />
          </span>
          <strong>{projects[n]}</strong>
        </div>
        <div className="row">
          <small>00:0{n * 4}</small>
          <input
            aria-label="Reel frame"
            type="range"
            max="2"
            value={n}
            onChange={(e) => set(+e.target.value)}
          />
          <button type="button" className="step" onClick={next} aria-label="Next">
            ↗
          </button>
        </div>
      </section>
      <style>{`.fg-projectreel{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#bd95ff44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#bd95ff36}
& .scenery svg{width:100%;height:100%;transform:scaleY(1)}
& .signal{stroke:#bd95ff;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:ProjectReelPulse calc(6s / var(--fg-rate,1)) linear infinite}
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
& .fx{animation:ProjectReelReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .art{display:block;position:relative;overflow:hidden;background:#f95132;isolation:isolate}
& .art i{position:absolute;inset:10% 22%;background:repeating-radial-gradient(ellipse at center,#28192c 0 7%,#ffd19c 8% 13%);border-radius:50%;rotate:-31deg}
& .art i+i{translate:32% 18%;mix-blend-mode:difference}
& .art i:last-child{translate:-32% -18%}
& .art[data-art="1"]{background:#1425ac}
& .art[data-art="1"] i{background:linear-gradient(155deg,#fafaff,#65e0ff 32%,#170795 60%,#f16bca 90%);border-radius:70% 30%;mix-blend-mode:normal}
& .art[data-art="2"]{background:#ededc6}
& .art[data-art="2"] i{background:repeating-linear-gradient(90deg,#113d2c 0 6%,#bef93d 6% 10%);border-radius:0;rotate:33deg;mix-blend-mode:multiply}
& .step{background:var(--ink);color:var(--paper);font-size:1.6em;width:1.7em;height:1.7em;text-align:center;border-radius:50%}
& .step:hover{transform:rotate(45deg)}
& .fx{position:relative;height:12em;display:grid;place-items:center}
& .art{position:absolute;inset:0}
& strong{position:relative;background:black;padding:0 .3em;font:italic 3em Georgia}
& input{width:65%;accent-color:var(--a);height:2em}
& .art[data-art="0"]{background:#0c3731;& i{background:linear-gradient(120deg,#caf060,#14633c);border-radius:100% 0;rotate:15deg}
& i+i{mix-blend-mode:screen;rotate:70deg}
& i:last-child{rotate:130deg}}
}
@keyframes ProjectReelReveal{from{clip-path:inset(49% 0);transform:scale(1.1)}}
@keyframes ProjectReelPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-projectreel *, .fg-projectreel *::before, .fg-projectreel *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
