import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function VeilFocus({ bend }: { bend?: number } = {}) {
  const [open, set] = useState(false)
  return (
    <div className="fg-veilfocus">
      <div className="world">
        <div className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <small>RESERVATION　/　07</small>
          <button
            type="button"
            role="switch"
            aria-label="Reveal demo code"
            aria-checked={open}
            onClick={() => set(!open)}
          >
            <strong aria-hidden={!open}>73 204</strong>
            {open ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </div>
      <style>{`
.fg-veilfocus{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:url(/images/1470770841072-f978cf4d019e.webp) center/cover;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& small{font-size:.78em;letter-spacing:.09em;font-weight:650}
& .pane{border-radius:2em;padding:2em;background:#071d2459}& button{margin-top:.5em;gap:1.6em}& strong{font:500 3.25em var(--fg-serif,Georgia);letter-spacing:-.06em;transition:filter calc(320ms / var(--fg-rate,1)),letter-spacing calc(430ms / var(--fg-rate,1))}& [aria-checked=false] strong{filter:blur(.12em);letter-spacing:.015em;user-select:none}& button svg.lucide{font-size:1.45em}
}
@media(prefers-reduced-motion:reduce){.fg-veilfocus *,.fg-veilfocus *::before,.fg-veilfocus *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
