import { useState } from "react"
import { Footprints } from "lucide-react"
export default function SpotPickup() {
  const [n, set] = useState(1)
  const sites = ["Market St", "Depot Lane", "West Park"]
  return (
    <div className="fg-spotpickup">
      <div className="sample-body">
        <section>
          {sites.map((s, i) => (
            <button
              key={s}
              style={{ left: [20, 47, 78][i] + "%", top: [35, 18, 32][i] + "%" }}
              aria-label={s}
              aria-pressed={n === i}
              onClick={() => set(i)}
            >
              {i + 1}
            </button>
          ))}
          <div data-foot="" className="spread">
            <span>
              <b>
                Locker {n + 1} · {sites[n]}
              </b>
              <br />
              Open until {[18, 22, 20][n]}:00
            </span>
            <span className="row">
              <Footprints />
              {[6, 3, 9][n]} min
            </span>
          </div>
        </section>
      </div>
      <style>{`
.fg-spotpickup{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#dbe6ed;color:#182539;--tone:var(--fg-accent,#234dcc);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:100%;height:100%;background:linear-gradient(48deg,transparent 60%,white 60% 62%,transparent 62%),linear-gradient(110deg,transparent 24%,#9cd4fa 24% 31%,transparent 31%),repeating-linear-gradient(12deg,transparent 0 3em,#fff 3em 3.4em),repeating-linear-gradient(102deg,transparent 0 4em,#fff 4em 4.4em),linear-gradient(120deg,#b6dbac 17%,#dbe6ed 17% 70%,#b6dbac 70%)}& button{position:absolute;background:white;font-weight:800;box-shadow:0 .18em .5em #13244744;border-radius:50%;width:2.5em;border:2px solid white}& [aria-pressed=true]{transform:translateY(-.55em) scale(1.16);background:var(--tone);color:white}& [data-foot]{position:absolute;inset:auto 5% 7%;background:white;border-radius:1em;padding:1.1em;box-shadow:0 .4em 1em #15284f24}& [data-foot] .row{color:var(--tone);gap:.25em}
}
@media(prefers-reduced-motion:reduce){.fg-spotpickup *,.fg-spotpickup *::before,.fg-spotpickup *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
