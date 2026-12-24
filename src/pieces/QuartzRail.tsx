import { useState } from "react"
import { PanelLeft, Folder, Star, Trash2 } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function QuartzRail({ bend }: { bend?: number } = {}) {
  const [open, toggle] = useState(true),
    [n, set] = useState(1),
    names = ["Files", "Starred", "Trash"]
  return (
    <div className="fg-quartzrail">
      <div className="world">
        <div className="row">
          <nav className="pane" aria-label="Storage" data-open={open}>
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            <button
              type="button"
              aria-label="Toggle sidebar"
              aria-expanded={open}
              onClick={() => toggle(!open)}
            >
              <PanelLeft />
              {open && "Drive"}
            </button>
            {[Folder, Star, Trash2].map((Icon, i) => (
              <button
                type="button"
                key={i}
                aria-label={names[i]}
                aria-pressed={n === i}
                onClick={() => set(i)}
              >
                <Icon />
                {open && names[i]}
              </button>
            ))}
          </nav>
          <output key={n}>
            {[83, 12, 4][n]}
            <small>{names[n]}</small>
          </output>
        </div>
      </div>
      <style>{`
.fg-quartzrail{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:repeating-linear-gradient(140deg,#311858,#b74c99 20%,#ffad95 31%,#9d477d 42%);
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
& nav{padding:.55em;border-radius:1.8em;width:12em;transition:width calc(380ms / var(--fg-rate,1)) cubic-bezier(.23,1.15,.5,1);background:#20113940}& nav[data-open=false]{width:5em}& button{height:3.88em;padding:0 1.2em;width:100%;justify-content:flex-start;border-radius:1.2em;overflow:hidden}& button[aria-pressed=true]{background:#fff3;box-shadow:inset 1px 1px 2px #fffd}& output{font-size:4.3em;width:2.3em;text-align:center;animation:QuartzRailMotion calc(380ms / var(--fg-rate,1))}& small{font-size:.24em;display:block}
}
@keyframes QuartzRailMotion{from{translate:1em;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-quartzrail *,.fg-quartzrail *::before,.fg-quartzrail *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
