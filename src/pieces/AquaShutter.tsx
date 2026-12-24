import { useState } from "react"
import { Camera, Check } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function AquaShutter({ bend }: { bend?: number } = {}) {
  const [shot, take] = useState(false)
  return (
    <div className="fg-aquashutter">
      <div className="world">
        <div className="frame" data-shot={shot}>
          <small>{shot ? "STILL　01" : "24 MM　 /　 ƒ 2.8"}</small>
          <button
            className="pane"
            type="button"
            aria-label={shot ? "Reset frame" : "Take demo photo"}
            onClick={() => take(!shot)}
          >
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            {shot ? <Check /> : <Camera />}
          </button>
        </div>
      </div>
      <style>{`
.fg-aquashutter{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(125deg,#0d386055,#00c2ef33),url(/images/1507525428034-b723cf961d3e.webp) center/cover;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& small{font-size:.78em;letter-spacing:.09em;font-weight:650}
& .frame{position:relative;width:87%;height:81%;border:1px solid #fffc;border-radius:1.5em;display:flex;align-items:center;justify-content:flex-end;padding:1em;transition:transform calc(470ms / var(--fg-rate,1)),box-shadow calc(370ms / var(--fg-rate,1))}& .frame[data-shot=true]{transform:scale(.9) rotate(-5deg);box-shadow:0 0 0 .7em white,0 2em 4em #011d43aa;animation:AquaShutterMotion calc(360ms / var(--fg-rate,1))}& small{position:absolute;left:1.4em;top:1.4em;text-shadow:0 1px 4px black}& button{width:5em;height:5em;outline:2px solid #fffe;outline-offset:.36em}& button svg.lucide{font-size:1.48em}
}
@keyframes AquaShutterMotion{from{background:#fff9}}
@media(prefers-reduced-motion:reduce){.fg-aquashutter *,.fg-aquashutter *::before,.fg-aquashutter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
