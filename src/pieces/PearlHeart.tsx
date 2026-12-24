import { useState } from "react"
import { Heart } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function PearlHeart({ bend }: { bend?: number } = {}) {
  const [liked, set] = useState(false)
  return (
    <div className="fg-pearlheart">
      <div className="world">
        <button
          type="button"
          className="pane"
          aria-label="Like"
          aria-pressed={liked}
          onClick={() => set(!liked)}
        >
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <Heart fill={liked ? "currentColor" : "none"} />
          <strong>{liked ? 249 : 248}</strong>
          {liked && <i />}
        </button>
      </div>
      <style>{`
.fg-pearlheart{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 68% 22%,#ffd4b4,transparent 36%),repeating-radial-gradient(ellipse at 25% 100%,#98123b,#ff5c86 24%,#a0214c 32%);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& button.pane{font-size:1.65em;padding:1.04em 1.65em;gap:.7em}& button[aria-pressed=true]{background:#9d052a66}& i{position:absolute;inset:0;border:2px solid white;border-radius:inherit;opacity:0;animation:PearlHeartMotion calc(580ms / var(--fg-rate,1)) ease-out forwards;pointer-events:none}& [aria-pressed=true] svg.lucide{animation:PearlHeartMotionBeat calc(420ms / var(--fg-rate,1)) ease-out}

}
@keyframes PearlHeartMotion{from{opacity:1}to{scale:1.6;opacity:0}}
@keyframes PearlHeartMotionBeat{40%{scale:1.45;rotate:-12deg}}
@media(prefers-reduced-motion:reduce){.fg-pearlheart *,.fg-pearlheart *::before,.fg-pearlheart *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
