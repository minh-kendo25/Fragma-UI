import { useState } from "react"
import { BellRing, AlarmClock } from "lucide-react"
export default function NapBell() {
  const [n, set] = useState(15)
  const [time, schedule] = useState("")
  return (
    <div className="fg-napbell">
      <div className="sample-body">
        <section>
          <div className="row">
            {time ? <AlarmClock /> : <BellRing />}
            <b aria-live="polite">{time ? "Set for " + time : "Remind me in"}</b>
          </div>
          <div className="spread">
            {[5, 15, 30, 60].map((m) => (
              <button
                key={m}
                aria-pressed={m === n}
                onClick={() => {
                  set(m)
                  schedule("")
                }}
              >
                {m === 60 ? "1h" : m + "m"}
              </button>
            ))}
          </div>
          <button
            onClick={() =>
              schedule(
                time
                  ? ""
                  : new Date(Date.now() + n * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    }),
              )
            }
          >
            {time ? "Cancel reminder" : "Snooze"}
          </button>
        </section>
      </div>
      <style>{`
.fg-napbell{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#392761;color:#fffaff;--tone:var(--fg-accent,#ffea85);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& .sample-body{background:radial-gradient(#ffffff19 1px,transparent 1px) 0 0/1em 1em}& section{text-align:center}& .row{font-size:1.55em;justify-content:center}& .row svg{color:var(--tone);animation:NapBellIn calc(320ms / var(--fg-rate,1)) ease-out}& .spread{margin:1.3em 0}& button{background:#50387e;border-radius:3em;min-width:4em}& button[aria-pressed=true]{background:var(--tone);color:#231730;transform:translateY(-.35em)}& section>button{background:white;color:#342059;width:100%;font-weight:750}
}
@keyframes NapBellIn{from{transform:rotate(-35deg)}65%{transform:rotate(14deg)}}
@media(prefers-reduced-motion:reduce){.fg-napbell *,.fg-napbell *::before,.fg-napbell *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
