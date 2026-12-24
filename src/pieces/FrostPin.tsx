import { useState } from "react"
import { MapPin, Bookmark, BookmarkCheck } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function FrostPin({ bend }: { bend?: number } = {}) {
  const [saved, pin] = useState(false)
  return (
    <div className="fg-frostpin">
      <div className="world">
        {saved && (
          <div className="pin">
            <MapPin fill="#ee492c" />
          </div>
        )}
        <div className="row">
          <div>
            <small>46° N　12° E</small>
            <div>Lago di Braies</div>
          </div>
          <button
            className="pane"
            type="button"
            aria-label="Save location"
            aria-pressed={saved}
            onClick={() => pin(!saved)}
          >
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            {saved ? <BookmarkCheck /> : <Bookmark />}
          </button>
        </div>
      </div>
      <style>{`
.fg-frostpin{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(0deg,#071d32ad,transparent 75%),url(/images/1470770841072-f978cf4d019e.webp) center/cover;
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
& .row{position:absolute;bottom:12%;width:82%;justify-content:space-between}& .row div div{font:italic 2.25em var(--fg-serif,Georgia)}& button{width:4.8em;height:4.8em}& .pin{position:absolute;top:30%;font-size:2em;animation:FrostPinMotion calc(560ms / var(--fg-rate,1)) cubic-bezier(.3,1.65,.4,1);filter:drop-shadow(0 .4em .2em #1237)}
}
@keyframes FrostPinMotion{from{translate:0 -4em;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-frostpin *,.fg-frostpin *::before,.fg-frostpin *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
