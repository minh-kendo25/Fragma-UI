import { useState } from "react"
import { House, Compass, Heart, User } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function LagoonDock({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(1),
    names = ["Home", "Explore", "Saved", "Profile"]
  const [forward, setForward] = useState(true)
  return (
    <div className="fg-lagoondock">
      <div className="world">
        <strong key={n}>{names[n]}</strong>
        <nav className="pane" aria-label="Destinations">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <i
            aria-hidden="true"
            data-forward={forward}
            style={{
              width: "auto",
              left: "calc(.4em + 5.7em * " + n + ")",
              right: "calc(.4em + 5.7em * " + (3 - n) + ")",
            }}
          />
          {[House, Compass, Heart, User].map((Icon, i) => (
            <button
              type="button"
              aria-pressed={i === n}
              aria-label={names[i]}
              key={i}
              onClick={() => {
                if (i !== n) {
                  setForward(i > n)
                  set(i)
                }
              }}
            >
              <Icon />
            </button>
          ))}
        </nav>
      </div>
      <style>{`
.fg-lagoondock{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 15% 15%,#30e9ee 12%,#138ee4 32%,#1741ac 34%,transparent 64%),linear-gradient(145deg,#5c4feb,#03134f 68%,#0dabc5);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& strong{position:absolute;top:18%;font:italic 3.4em var(--fg-serif,Georgia);letter-spacing:-.06em;animation:LagoonDockMotion calc(300ms / var(--fg-rate,1))}& nav{display:flex;position:absolute!important;bottom:19%;padding:.4em;border-radius:5em}& button,i{width:5.7em;height:4.9em;border-radius:4em}& button svg.lucide{font-size:1.32em}& i{isolation:isolate;pointer-events:none;position:absolute;top:.4em;left:.4em;background:linear-gradient(145deg,#fff4,transparent 55%,#fff2) #d7ffff35;box-shadow:inset 1px 2px 5px #fff,inset -2px -2px 4px #fff8,0 .4em 1em #02103788;transition:scale calc(140ms / var(--fg-rate,1))}& nav:active i{scale:1.1 .93}& [aria-pressed=true]{color:#fff;filter:drop-shadow(0 1px 2px #012)}
}
@keyframes LagoonDockMotion{from{translate:0 .3em;opacity:0}}
.fg-lagoondock i {pointer-events:none;transition:left calc(420ms / var(--fg-rate,1)) cubic-bezier(.35,0,.23,1),right calc(360ms / var(--fg-rate,1)) cubic-bezier(.18,.68,.26,1),scale calc(120ms / var(--fg-rate,1))}
.fg-lagoondock i[data-forward=false] {transition-property:right,left,scale}
.fg-lagoondock button:active {scale:.96}
.fg-lagoondock button svg.lucide {transition:scale calc(180ms / var(--fg-rate,1)) ease-out}
.fg-lagoondock [aria-pressed=true] svg.lucide {scale:1.09}
@media(prefers-reduced-motion:reduce){.fg-lagoondock *,.fg-lagoondock *::before,.fg-lagoondock *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
