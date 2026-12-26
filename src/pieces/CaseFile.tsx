import { useState } from "react"
export default function CaseFile() {
  const [n, set] = useState(0)
  const projects = ["Forma", "Tidal", "Index"],
    types = ["Brand identity", "Digital product", "Art direction"]
  const items = projects
  return (
    <div className="fg-casefile">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          <g transform="translate(411 44)">
            <path d="M-52 68L122 -20L303 70 M-62 216L120 123L314 220 M-52 376L120 288L300 376M0 16V396 M122 -42V400 M240 0V390" />
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                transform={"translate(0 " + i * 32 + ")"}
                d="M0 50L122 0L236 50L116 100Z M116 100V132 M0 50V82"
              />
            ))}
          </g>
          <path d="M-10 124L84 168V410M84 168L191 114V404 M0 202L84 246L191 192L262 226V404 M-10 308L84 352L191 298L262 332L407 260M30 0V400M0 35H600" />
          <path
            className="trace"
            d="M0 202L84 246L191 192L262 226V404 M411 400V94L533 44V400 M0 35H600"
          />
        </svg>
      </div>
      <section>
        <div className="tabs">
          {items.map((item, i) => (
            <button type="button" key={item} aria-pressed={i === n} onClick={() => set(i)}>
              {item}
            </button>
          ))}
        </div>
        <div className="fx" key={n}>
          <span className="art" data-art={n}>
            <i />
            <i />
            <i />
          </span>
          <div>
            <small>FILE 00{n + 1}</small>
            <strong>{projects[n]}</strong>
            {types[n]}
            <hr />
            {["Logo + print", "iOS + Web", "Exhibition"][n]}
          </div>
        </div>
      </section>
      <style>{`.fg-casefile{--paper:#ceb4ff;--ink:#141417;--a:var(--fg-accent,#ffffff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(-1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:CaseFilePlot calc(8s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:CaseFileReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .art{display:block;position:relative;overflow:hidden;background:#f95132;isolation:isolate}
& .art i{position:absolute;inset:10% 22%;background:repeating-radial-gradient(ellipse at center,#28192c 0 7%,#ffd19c 8% 13%);border-radius:50%;rotate:-31deg}
& .art i+i{translate:32% 18%;mix-blend-mode:difference}
& .art i:last-child{translate:-32% -18%}
& .art[data-art="1"]{background:#1425ac}
& .art[data-art="1"] i{background:linear-gradient(155deg,#fafaff,#65e0ff 32%,#170795 60%,#f16bca 90%);border-radius:70% 30%;mix-blend-mode:normal}
& .art[data-art="2"]{background:#ededc6}
& .art[data-art="2"] i{background:repeating-linear-gradient(90deg,#113d2c 0 6%,#bef93d 6% 10%);border-radius:0;rotate:33deg;mix-blend-mode:multiply}
& .tabs{display:flex;gap:.3em}
& .tabs button{flex:1;text-align:center;border:1px solid;border-radius:2em;padding:.65em .15em}
& .tabs [aria-pressed=true]{background:var(--ink);color:var(--paper)}
& section{gap:0;width:25em}
& .tabs button{border-radius:.65em .65em 0 0;border:0;background:#fff6}
& .tabs [aria-pressed=true]{background:white;color:black}
& .fx{display:grid;grid-template-columns:9em 1fr;gap:1em;background:white;height:12em;padding:1em;align-items:center;border-radius:0 0 .6em .6em;transform-origin:bottom}
& .art{height:10em}
& .art[data-art="0"]{background:#ff5826;& i{background:repeating-linear-gradient(45deg,#2f131c 0 8%,#ffcd79 8% 16%);border-radius:0}
& i+i{mix-blend-mode:multiply;rotate:15deg}}
}
@keyframes CaseFileReveal{from{transform:rotateX(60deg)}}
@keyframes CaseFilePlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-casefile *, .fg-casefile *::before, .fg-casefile *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
