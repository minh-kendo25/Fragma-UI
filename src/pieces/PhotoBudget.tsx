import { useState } from "react"
import { ImageDown } from "lucide-react"
export default function PhotoBudget() {
  const [q, set] = useState(78)
  const kb = Math.round(1400 * (q / 100) ** 2)
  return (
    <div className="fg-photobudget">
      <div className="sample-body">
        <section>
          <div className="spread">
            <span className="row">
              <ImageDown />
              JPG quality
            </span>
            {q}%
          </div>
          <input
            type="range"
            min="10"
            value={q}
            aria-label="JPEG quality"
            onChange={(e) => set(+e.target.value)}
          />
          <output className="spread">
            <b>~{kb} KB</b>
            <small>{kb > 1000 ? "Over 1 MB" : "Fits 1 MB"}</small>
          </output>
        </section>
      </div>
      <style>{`
.fg-photobudget{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#17212a;color:#ffffff;--tone:var(--fg-accent,#ffc869);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& .sample-body{background:linear-gradient(transparent 25%,#101925),url(/images/1464822759023-fed622ff2c3b.webp) center/cover;align-items:end;padding:1.25em}& section{background:#0c131cd9;border-radius:1em;padding:1em 1.35em;width:21em}& input{width:100%;height:2.2em}& small{color:var(--tone)}
}
@media(prefers-reduced-motion:reduce){.fg-photobudget *,.fg-photobudget *::before,.fg-photobudget *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
