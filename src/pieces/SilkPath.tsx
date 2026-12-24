import { useState } from "react"
import { ChevronRight, FolderOpen } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function SilkPath({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(2),
    path = ["Home", "Studio", "Type", "Serifs"]
  return (
    <div className="fg-silkpath">
      <div className="world">
        <div>
          <nav className="pane row" aria-label="Path">
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            {path.slice(0, n + 1).map((x, i) => (
              <button
                type="button"
                key={x}
                aria-current={i === n ? "page" : undefined}
                onClick={() => set(i)}
              >
                {i > 0 && <ChevronRight />}
                {x}
              </button>
            ))}
          </nav>
          <button type="button" className="child" key={n} onClick={() => set((n + 1) % 4)}>
            <FolderOpen />
            {n === 3 ? "Back to Home" : path[n + 1]}
          </button>
        </div>
      </div>
      <style>{`
.fg-silkpath{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:repeating-radial-gradient(ellipse at 10% -45%,#0e4337,#7ed4ab 24%,#063e44 37%);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& nav{padding:.55em 1em;border-radius:1em;background:#032e2866}& nav button{height:3.25em}& [aria-current]{color:#ddff9b}& .child{margin:1em auto 0;background:#032e2899;padding:1.1em 2em;animation:SilkPathMotion calc(330ms / var(--fg-rate,1)) ease-out}
}
@keyframes SilkPathMotion{from{transform:perspective(14em) rotateX(-75deg);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-silkpath *,.fg-silkpath *::before,.fg-silkpath *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
