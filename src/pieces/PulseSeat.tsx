import { useState } from "react"
import { Armchair } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function PulseSeat({ bend }: { bend?: number } = {}) {
  const [seats, set] = useState([6, 7])
  return (
    <div className="fg-pulseseat">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <div className="row">
            Studio B
            <output>
              {seats.length} seats　·　${seats.length * 12}
            </output>
          </div>
          <div className="seats">
            {Array.from({ length: 15 }, (_, i) => (
              <button
                key={i}
                type="button"
                disabled={[1, 4, 12].includes(i)}
                aria-label={"Seat " + (i + 1)}
                aria-pressed={seats.includes(i)}
                onClick={() =>
                  set(seats.includes(i) ? seats.filter((x) => x !== i) : [...seats, i])
                }
              >
                <Armchair />
              </button>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-pulseseat{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 50% 0%,#ffb78f,#d9374c 19%,#3a193a 58%,#140f27);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& section{padding:1.4em;border-radius:1.7em;background:#23112f71}& .row{justify-content:space-between;margin-bottom:1em}& .seats{display:grid;grid-template-columns:repeat(5,1fr);gap:.5em}& button{width:3.6em;height:3em;border-radius:.9em;background:#fff2}& button:disabled{opacity:.33;cursor:not-allowed}& [aria-pressed=true]{background:#ffdb9c;color:#2e1230;animation:PulseSeatMotion calc(330ms / var(--fg-rate,1)) ease-out}
}
@keyframes PulseSeatMotion{50%{transform:translateY(-.4em) rotate(-7deg)}}
@media(prefers-reduced-motion:reduce){.fg-pulseseat *,.fg-pulseseat *::before,.fg-pulseseat *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
