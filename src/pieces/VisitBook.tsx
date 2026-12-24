import { useState } from "react"
import { CalendarDays, Check } from "lucide-react"
export default function VisitBook() {
  const [d, day] = useState(0)
  const [t, time] = useState("")
  const [ok, confirm] = useState(false)
  const days = ["Mon 12", "Tue 13", "Wed 14"]
  return (
    <div className="fg-visitbook">
      <div className="sample-body">
        <section>
          <b className="row">
            <CalendarDays />
            Studio visit · May
          </b>
          <div className="spread">
            {days.map((v, i) => (
              <button
                key={v}
                aria-pressed={i === d}
                disabled={ok}
                onClick={() => {
                  day(i)
                  time("")
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="spread">
            {["09:30", "11:00", "14:30"].map((v, i) => (
              <button
                key={v}
                aria-pressed={v === t}
                disabled={ok || i === (d + 1) % 3}
                data-unavailable={i === (d + 1) % 3}
                onClick={() => time(v)}
              >
                {v}
              </button>
            ))}
          </div>
          <button disabled={!t} onClick={() => confirm(!ok)}>
            {ok ? (
              <>
                <Check />
                {days[d]} · {t} · Edit
              </>
            ) : (
              "Review appointment"
            )}
          </button>
        </section>
      </div>
      <style>{`
.fg-visitbook{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#e9effa;color:#122445;--tone:var(--fg-accent,#2851cc);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:21em;background:white;box-shadow:0 .5em 2em #15378815;border-radius:1.1em;padding:1.2em}& b{font-size:1.15em}& .spread{margin:.75em 0}& button{background:#f1f5fc;flex:1;padding-inline:.2em}& button[data-unavailable=true]{text-decoration:line-through}& [aria-pressed=true]{color:var(--tone);box-shadow:inset 0 0 0 2px}& section>button{width:100%;background:var(--tone);color:white}
}
@media(prefers-reduced-motion:reduce){.fg-visitbook *,.fg-visitbook *::before,.fg-visitbook *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
