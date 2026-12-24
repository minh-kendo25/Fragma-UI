import { useState } from "react"
import { Plus, PenLine, Image, Mic, Music } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function PetalFan({ bend }: { bend?: number } = {}) {
  const [open, toggle] = useState(true),
    [n, set] = useState(-1),
    names = ["Note", "Image", "Audio", "Music"]
  return (
    <div className="fg-petalfan">
      <div className="world">
        <div
          className="fan"
          onKeyDown={(e) => {
            if (open && e.key === "Escape") {
              e.preventDefault()
              toggle(false)
              e.currentTarget.querySelector("button")?.focus()
            }
          }}
        >
          <button
            type="button"
            className="pane"
            aria-label="Tools"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            <Plus />
          </button>
          {open &&
            [PenLine, Image, Mic, Music].map((Icon, i) => (
              <button
                type="button"
                key={i}
                aria-label={names[i]}
                style={{
                  left: [-8, -3.25, 3.25, 8][i] + "em",
                  top: [-3, -8, -8, -3][i] + "em",
                  animationDelay: 55 * i + "ms",
                }}
                onClick={(e) => {
                  e.currentTarget.parentElement?.querySelector("button")?.focus()
                  set(i)
                  toggle(false)
                }}
              >
                <Icon />
              </button>
            ))}
          <output>{names[n] ?? "Create"}</output>
        </div>
      </div>
      <style>{`
.fg-petalfan{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 72% 5%,#ffaf82,#fc728e 25%,transparent 57%),linear-gradient(140deg,#31285b,#884fb6 53%,#21215b);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .fan{position:absolute;top:57%;width:4.8em;height:4.8em}& button{width:4.8em;height:4.8em}& button:not(:first-child){position:absolute;background:#35154655;box-shadow:inset 1px 1px 2px white,inset -1px -1px 4px #fff9,0 .8em 1.5em #260b4133;backdrop-filter:blur(8px);animation:PetalFanMotion calc(420ms / var(--fg-rate,1)) cubic-bezier(.2,1.4,.4,1) backwards}& svg.lucide{font-size:1.38em;transition:rotate calc(350ms / var(--fg-rate,1))}& [aria-expanded=true] svg.lucide{rotate:45deg}& output{display:block;text-align:center;margin-top:.75em}
}
@keyframes PetalFanMotion{from{transform:translateY(3em) scale(.1);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-petalfan *,.fg-petalfan *::before,.fg-petalfan *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
