import { useState } from "react"
const identity = { name: "Mika Ito" }
export default function LaunchLog({ profile }: { profile?: Record<string, string> } = {}) {
  const { name } = { ...identity, ...profile }
  const [n, set] = useState(0)
  const projects = ["Forma", "Tidal", "Index"],
    types = ["Brand identity", "Digital product", "Art direction"]
  return (
    <div className="fg-launchlog">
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
        <small>RELEASES / {name}</small>
        {projects.map((p, i) => (
          <button
            type="button"
            key={i}
            aria-expanded={n === i}
            onClick={() => set(n === i ? -1 : i)}
          >
            <span className="row">
              <b>
                202{3 + i} &nbsp; {p}
              </b>
              {n === i ? "−" : "+"}
            </span>
            {i === n && (
              <span className="fx">
                <span className="art" data-art={n}>
                  <i />
                  <i />
                  <i />
                </span>
                {types[i]} · {["Brand guide", "App launch", "Poster series"][i]}
              </span>
            )}
          </button>
        ))}
      </section>
      <style>{`.fg-launchlog{--paper:#ffffff;--ink:#141417;--a:var(--fg-accent,#203bd9);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:LaunchLogPlot calc(8s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:LaunchLogReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .art{display:block;position:relative;overflow:hidden;background:#f95132;isolation:isolate}
& .art i{position:absolute;inset:10% 22%;background:repeating-radial-gradient(ellipse at center,#28192c 0 7%,#ffd19c 8% 13%);border-radius:50%;rotate:-31deg}
& .art i+i{translate:32% 18%;mix-blend-mode:difference}
& .art i:last-child{translate:-32% -18%}
& .art[data-art="1"]{background:#1425ac}
& .art[data-art="1"] i{background:linear-gradient(155deg,#fafaff,#65e0ff 32%,#170795 60%,#f16bca 90%);border-radius:70% 30%;mix-blend-mode:normal}
& .art[data-art="2"]{background:#ededc6}
& .art[data-art="2"] i{background:repeating-linear-gradient(90deg,#113d2c 0 6%,#bef93d 6% 10%);border-radius:0;rotate:33deg;mix-blend-mode:multiply}
& button{border-top:1px solid;padding:.5em}
& .row{font-size:1.3em}
& .fx{display:flex;align-items:center;gap:1em;color:var(--a);margin-top:.6em}
& .art{width:7em;height:4em}
& .art[data-art="0"]{background:#ebbbdc;& i{background:repeating-radial-gradient(ellipse,#203993 0 9%,#e9effd 10% 17%);border-radius:5%;rotate:-40deg}
& i+i{mix-blend-mode:multiply}}
}
@keyframes LaunchLogReveal{from{clip-path:inset(100% 0 0);transform:translateY(.45em)}to{clip-path:inset(0)}}
@keyframes LaunchLogPlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-launchlog *, .fg-launchlog *::before, .fg-launchlog *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
