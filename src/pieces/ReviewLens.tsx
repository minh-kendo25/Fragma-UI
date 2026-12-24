import { useState } from "react"
import { ArrowRight, Star } from "lucide-react"
export default function ReviewLens() {
  const [n, set] = useState(0)
  const [only, filter] = useState(false)
  const reviews = [
    ["Mina", "Fits my camera and a book.", 5],
    ["Joel", "Good strap. A little short.", 4],
    ["Linh", "Survived a week of rain.", 5],
  ] as const
  const list = reviews.filter((_, i) => !only || i !== 1)
  const [author, quote, rating] = list[n]
  return (
    <div className="fg-reviewlens">
      <div className="sample-body">
        <section>
          <div data-top="" className="spread">
            <small>
              REVIEWS　0{n + 1} / 0{list.length}
            </small>
            <label className="row">
              <input
                type="checkbox"
                checked={only}
                onChange={() => {
                  set(0)
                  filter(!only)
                }}
              />
              Verified only
            </label>
          </div>
          <aside key={author} aria-live="polite">
            “{quote}”
          </aside>
          <div data-foot="" className="spread">
            <b>{author}</b>
            <span aria-label={rating + " stars"}>
              {Array.from({ length: rating }, (_, i) => (
                <Star key={i} fill="currentColor" />
              ))}
            </span>
            <button aria-label="Next review" onClick={() => set((n + 1) % list.length)}>
              <ArrowRight />
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-reviewlens{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#f8ecca;color:#2e1814;--tone:var(--fg-accent,#a53023);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:21em;border-top:3px solid;padding-top:.8em}& label{cursor:pointer;font-size:.9em}& input{width:1.3em;height:1.3em}& aside{font:italic 2.08em/1.06 var(--fg-serif,Georgia);letter-spacing:-.055em;display:grid;align-items:center;height:3.45em;animation:ReviewLensIn calc(320ms / var(--fg-rate,1)) ease-out}& span{color:var(--tone);flex:1;font-size:.74em}& button{background:var(--tone);color:white;border-radius:2em;width:4em}
}
@keyframes ReviewLensIn{from{opacity:0;transform:translateY(.25em)}}
@media(prefers-reduced-motion:reduce){.fg-reviewlens *,.fg-reviewlens *::before,.fg-reviewlens *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
