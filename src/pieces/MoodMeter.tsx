import { useState } from "react"
import { Frown, Meh, Smile, Laugh, Annoyed } from "lucide-react"
export default function MoodMeter() {
  const [n, set] = useState(3)
  const names = ["Awful", "Poor", "Okay", "Good", "Excellent"]
  return (
    <div className="fg-moodmeter">
      <div className="sample-body">
        <section>
          <small>HOW WAS SUPPORT?</small>
          <output key={n}>{names[n]}</output>
          <div className="row">
            {[Frown, Annoyed, Meh, Smile, Laugh].map((Icon, i) => (
              <button key={i} aria-label={names[i]} aria-pressed={n === i} onClick={() => set(i)}>
                <Icon />
              </button>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-moodmeter{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#ffe0eb;color:#431d32;--tone:var(--fg-accent,#d63368);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{text-align:center}& small{font-weight:800}& output{display:block;font:italic 3em var(--fg-serif,Georgia);margin:.15em 0 .6em;animation:MoodMeterIn calc(320ms / var(--fg-rate,1)) ease-out}& button{background:#ffffffab;border-radius:50%;padding:0;width:3.7em;height:3.7em}& button svg{width:2.2em!important;height:2.2em!important;stroke-width:1.6}& [aria-pressed=true]{transform:translateY(-.65em) scale(1.12);background:var(--tone);color:white;box-shadow:0 .5em 1em #d6336833}
}
@keyframes MoodMeterIn{from{transform:scale(.84)}70%{transform:scale(1.04)}}
@media(prefers-reduced-motion:reduce){.fg-moodmeter *,.fg-moodmeter *::before,.fg-moodmeter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
