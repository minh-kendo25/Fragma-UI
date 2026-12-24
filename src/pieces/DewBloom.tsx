import { useState } from "react"
import { Flower2, Plus, Minus } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function DewBloom({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(5)
  return (
    <div className="fg-dewbloom">
      <div className="world">
        <div className="flower">
          {Array.from({ length: n }, (_, i) => (
            <i key={i} style={{ rotate: (i * 360) / n + "deg" }} />
          ))}
          <Flower2 />
        </div>
        <div className="pane row">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <button
            type="button"
            aria-label="Remove petal"
            disabled={n === 3}
            onClick={() => set(n - 1)}
          >
            <Minus />
          </button>
          <output>{n}</output>
          <button
            type="button"
            aria-label="Add petal"
            disabled={n === 10}
            onClick={() => set(n + 1)}
          >
            <Plus />
          </button>
        </div>
      </div>
      <style>{`
.fg-dewbloom{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:repeating-radial-gradient(ellipse at 15% 30%,#a9dd99 0,#3d9765 12%,#064339 28%,#002824 35%);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& .flower{position:absolute;left:33%;top:50%;display:grid;place-items:center;color:#fff697}& i{position:absolute;width:3.45em;height:6.9em;bottom:50%;border-radius:85% 20% 75% 25%;transform-origin:bottom center;background:linear-gradient(120deg,#fffbd9df,#ffd66537);border:1px solid #fff9;transition:rotate calc(430ms / var(--fg-rate,1));animation:DewBloomMotion calc(410ms / var(--fg-rate,1)) ease-out}& .flower svg{z-index:1}& .pane{position:absolute;right:12%;flex-direction:column;border-radius:5em;padding:.45em}& button{width:3.8em;height:3.8em;background:#0002}& button:disabled{opacity:.42}& output{font-size:1.8em}
}
@keyframes DewBloomMotion{from{scale:0}}
@media(prefers-reduced-motion:reduce){.fg-dewbloom *,.fg-dewbloom *::before,.fg-dewbloom *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
