import { useState } from "react"
import { Cookie, Check } from "lucide-react"
export default function CookieDial() {
  const [opts, set] = useState([false, false])
  const [saved, save] = useState(false)
  return (
    <div className="fg-cookiedial">
      <div className="sample-body">
        <section>
          <b className="row">
            <Cookie />
            Cookie settings
          </b>
          {["Analytics", "Marketing"].map((s, i) => (
            <button
              className="spread"
              key={s}
              role="switch"
              aria-checked={opts[i]}
              onClick={() => {
                save(false)
                set(opts.map((v, k) => (i === k ? !v : v)))
              }}
            >
              {s}
              <i />
            </button>
          ))}
          <button onClick={() => save(!saved)}>
            {saved ? (
              <>
                <Check />
                Saved · Edit
              </>
            ) : (
              "Save preferences"
            )}
          </button>
        </section>
      </div>
      <style>{`
.fg-cookiedial{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#f0f4ec;color:#132a21;--tone:var(--fg-accent,#157350);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{background:white;border-radius:1.4em;width:18em;padding:1.2em;box-shadow:0 1em 2em #22332216}& b{margin-bottom:.5em;font-size:1.14em}& button{width:100%;padding-inline:0}& i{width:2.6em;padding:.2em;border-radius:2em;background:#ccd4cf}& i:after{content:"";display:block;background:white;border-radius:50%;width:1.1em;height:1.1em;transition:transform .23s ease-out}& [aria-checked=true] i{background:var(--tone)}& [aria-checked=true] i:after{transform:translateX(100%)}& button:last-child{margin-top:.6em;background:var(--tone);color:white}
}
@media(prefers-reduced-motion:reduce){.fg-cookiedial *,.fg-cookiedial *::before,.fg-cookiedial *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
