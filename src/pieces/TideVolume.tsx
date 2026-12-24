import { useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function TideVolume({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(64),
    [previous, remember] = useState(64)
  return (
    <div className="fg-tidevolume">
      <div className="world">
        <div className="row">
          <div>
            <small>OUTPUT　/　01</small>
            <button
              type="button"
              aria-label="Toggle mute"
              onClick={() => {
                if (n) remember(n)
                set(n ? 0 : previous)
              }}
              className="num"
            >
              {n}%
            </button>
          </div>
          <label className="pane">
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            <i style={{ height: n + "%" }} />
            {n ? <Volume2 /> : <VolumeX />}
            <input
              aria-label="Volume"
              type="range"
              value={n}
              aria-valuetext={n + "%"}
              onChange={(e) => {
                const v = +e.target.value
                if (v) remember(v)
                set(v)
              }}
            />
          </label>
        </div>
      </div>
      <style>{`
.fg-tidevolume{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 74% 16%,#26fff2,transparent 45%),linear-gradient(136deg,#1f51e4 30%,#0d1b80 50%,#091236);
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
& .row{gap:2em}& button.num{font-size:3.75em;letter-spacing:-.085em;width:2.95em;font-variant-numeric:tabular-nums}& label{width:5.4em;height:15em;overflow:hidden;border-radius:4em;display:grid;place-items:end center;padding-bottom:1.55em}& i{position:absolute;bottom:0;width:100%;background:linear-gradient(#ddffff,#75ebff);transition:height calc(100ms / var(--fg-rate,1))}& i:before{content:"";position:absolute;inset:-.28em -10% auto;height:.65em;background:#fff9;border-radius:50%;rotate:-5deg}& label:active i:before{animation:TideVolumeMotion calc(470ms / var(--fg-rate,1)) alternate infinite}& label svg.lucide{position:relative;color:inherit;mix-blend-mode:difference}& input{position:absolute;inset:0;width:100%;height:100%;writing-mode:vertical-lr;direction:rtl;opacity:0}& label:focus-within{outline:2px solid white;outline-offset:4px}
}
@keyframes TideVolumeMotion{to{rotate:7deg}}
@media(prefers-reduced-motion:reduce){.fg-tidevolume *,.fg-tidevolume *::before,.fg-tidevolume *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
