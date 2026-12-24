import { useState } from "react"
import { Ticket, Minus, Plus } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function LakePass({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(2)
  return (
    <div className="fg-lakepass">
      <div className="world">
        <div className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <small className="row">
            <Ticket />
            LAKE FERRY　 /　 08:40
          </small>
          <div className="route">Como → Bellagio</div>
          <div className="row">
            <button
              type="button"
              aria-label="Remove ticket"
              disabled={n === 1}
              onClick={() => set(n - 1)}
            >
              <Minus />
            </button>
            {n}
            <button
              type="button"
              aria-label="Add ticket"
              disabled={n === 6}
              onClick={() => set(n + 1)}
            >
              <Plus />
            </button>
            <output key={n}>€{n * 14}</output>
          </div>
        </div>
      </div>
      <style>{`
.fg-lakepass{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(60deg,#102b3488,transparent),url(/images/1470770841072-f978cf4d019e.webp) center/cover;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& small{font-size:.78em;letter-spacing:.09em;font-weight:650}
& .pane{width:23em;border-radius:1.45em;padding:1.6em;background:#062f3670;rotate:-4deg}& .route{font:italic 2.42em var(--fg-serif,Georgia);padding:.6em 0;border-bottom:1px dashed #fff9;margin-bottom:.5em}& button{width:3.4em;height:3.4em;background:#ffffff26}& button:disabled{opacity:.4}& output{font-size:2.2em;margin-left:auto;animation:LakePassMotion calc(320ms / var(--fg-rate,1))}
}
@keyframes LakePassMotion{from{transform:rotateX(-90deg)}}
@media(prefers-reduced-motion:reduce){.fg-lakepass *,.fg-lakepass *::before,.fg-lakepass *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
