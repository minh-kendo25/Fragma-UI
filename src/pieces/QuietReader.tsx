import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function QuietReader({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(1)
  return (
    <div className="fg-quietreader">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <div className="row">
            <small>FIELD NOTES　04</small>
            <button
              type="button"
              aria-label="Smaller text"
              disabled={!n}
              onClick={() => set(n - 1)}
            >
              <Minus />
            </button>
            Aa
            <button
              type="button"
              aria-label="Larger text"
              disabled={n === 3}
              onClick={() => set(n + 1)}
            >
              <Plus />
            </button>
          </div>
          <p style={{ fontSize: 1.45 + n * 0.23 + "em" }}>
            At dusk the last train slips between the hills.
          </p>
        </section>
      </div>
      <style>{`
.fg-quietreader{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(110deg,#3f231d55,#18101b88),url(/images/1470252649378-9c29740c9fa8.webp) center/cover;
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
& section{width:23em;border-radius:1.5em;padding:1.35em 2em;background:#291b2370}& small{margin-right:auto}& button{width:3em;height:3em;background:#fff2}& button:disabled{opacity:.4}& p{font:italic 2em/1.12 var(--fg-serif,Georgia);margin:.6em 0;transition:font-size calc(230ms / var(--fg-rate,1))}
}
@media(prefers-reduced-motion:reduce){.fg-quietreader *,.fg-quietreader *::before,.fg-quietreader *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
