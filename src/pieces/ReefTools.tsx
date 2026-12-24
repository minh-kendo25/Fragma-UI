import { useState } from "react"
import { PenTool, Eraser, Square, Circle, Triangle } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function ReefTools({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(3),
    names = ["Curve", "Square", "Circle", "Triangle", "Clear"],
    paths = [
      "M15 72Q29 -14 51 58T90 25",
      "M21 20H79V80H21Z",
      "M50 18A32 32 0 1 0 50.1 18",
      "M50 15L86 82H14Z",
    ]
  return (
    <div className="fg-reeftools">
      <div className="world">
        <svg className="drawing" viewBox="0 0 100 100" aria-label={names[n]}>
          <path key={n} pathLength="1" d={paths[n]} />
        </svg>
        <nav className="pane" aria-label="Draw">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          {[PenTool, Square, Circle, Triangle, Eraser].map((Icon, i) => (
            <button
              type="button"
              key={i}
              aria-label={names[i]}
              aria-pressed={n === i}
              onClick={() => set(i)}
            >
              <Icon />
            </button>
          ))}
        </nav>
      </div>
      <style>{`
.fg-reeftools{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(#ffffff17 1px,transparent 1px) 0 0/2em 2em,linear-gradient(90deg,#ffffff17 1px,transparent 1px) 0 0/2em 2em,#1937c4;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .drawing{width:14em;height:14em;position:absolute;top:0;stroke:#fff184;stroke-width:5;fill:none;stroke-linejoin:round;stroke-linecap:round}& .drawing path{stroke-dasharray:1;animation:ReefToolsMotion calc(600ms / var(--fg-rate,1)) ease-out}& nav{display:flex;padding:.5em;position:absolute!important;bottom:9%;border-radius:5em}& button{width:4em;height:4em}& button[aria-pressed=true]{background:#fff184;color:#18245b;translate:0 -.65em}& nav button{transition:translate calc(410ms / var(--fg-rate,1)) cubic-bezier(.28,1.6,.52,1)}
}
@keyframes ReefToolsMotion{from{stroke-dashoffset:1}}
@media(prefers-reduced-motion:reduce){.fg-reeftools *,.fg-reeftools *::before,.fg-reeftools *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
