import { useState } from "react"
import { Italic, Bold } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function OffsetPoster({ bend }: { bend?: number } = {}) {
  const [bold, b] = useState(true),
    [italic, it] = useState(false)
  return (
    <div className="fg-offsetposter">
      <div className="world">
        <div
          className="type"
          style={{ fontWeight: bold ? 850 : 350, transform: italic ? "skewX(-14deg)" : "none" }}
        >
          Melt
        </div>
        <div className="pane row">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <button type="button" aria-label="Bold" aria-pressed={bold} onClick={() => b(!bold)}>
            <Bold />
          </button>
          <button
            type="button"
            aria-label="Italic"
            aria-pressed={italic}
            onClick={() => it(!italic)}
          >
            <Italic />
          </button>
        </div>
      </div>
      <style>{`
.fg-offsetposter{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(130deg,#ffad84,#eb4073 45%,#97183b);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& .type{font-size:10em;letter-spacing:-.075em;translate:-.05em -.12em;color:#ffefbd;transition:font-weight calc(340ms / var(--fg-rate,1)),transform calc(440ms / var(--fg-rate,1)) cubic-bezier(.2,1.6,.4,1)}& .pane{position:absolute;bottom:13%;padding:.45em;border-radius:5em}& button{width:4em;height:4em}& [aria-pressed=true]{color:#4e1436;background:white}
}
@media(prefers-reduced-motion:reduce){.fg-offsetposter *,.fg-offsetposter *::before,.fg-offsetposter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
