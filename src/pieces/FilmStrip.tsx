import { useState } from "react"
import { Mountain, Waves, Trees } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function FilmStrip({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(0),
    photos = [
      "/images/1464822759023-fed622ff2c3b.webp",
      "/images/1507525428034-b723cf961d3e.webp",
      "/images/1470770841072-f978cf4d019e.webp",
    ]
  return (
    <div className="fg-filmstrip">
      <div className="world">
        <img src={photos[n]} alt="" key={n} />
        <nav className="pane" aria-label="Landscape">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          {[Mountain, Waves, Trees].map((Icon, i) => (
            <button type="button" key={i} aria-pressed={n === i} onClick={() => set(i)}>
              <Icon />
              {["Peak", "Surf", "Pines"][i]}
            </button>
          ))}
        </nav>
      </div>
      <style>{`
.fg-filmstrip{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:#17251e;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& img{position:absolute;width:100%;height:100%;object-fit:cover;animation:FilmStripMotion calc(530ms / var(--fg-rate,1)) ease-out}& nav{display:flex;border-radius:1.5em;padding:.55em;background:#0b171d44}& button{width:7.85em;height:4em;border-radius:1em}& [aria-pressed=true]{color:#142429;background:#fffef0e8;text-shadow:none}
}
@keyframes FilmStripMotion{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){.fg-filmstrip *,.fg-filmstrip *::before,.fg-filmstrip *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
