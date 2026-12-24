import { useState } from "react"
import { Bookmark, ArrowRight } from "lucide-react"
export default function CoastReader() {
  const [n, set] = useState(0)
  const [saved, save] = useState([false, false, false])
  const titles = ["Still water", "Above the pass", "Last light"]
  const photos = [
    "/images/1470770841072-f978cf4d019e.webp",
    "/images/1464822759023-fed622ff2c3b.webp",
    "/images/1470252649378-9c29740c9fa8.webp",
  ]
  return (
    <div className="fg-coastreader">
      <div className="sample-body">
        <section>
          <img key={n} alt="" src={photos[n]} />
          <div data-top="" className="spread">
            <small>FIELD NOTES　0{n + 1} / 03</small>
            <button
              aria-label="Bookmark page"
              aria-pressed={saved[n]}
              onClick={() => save(saved.map((v, i) => (n === i ? !v : v)))}
            >
              <Bookmark fill={saved[n] ? "currentColor" : "none"} />
            </button>
          </div>
          <div data-foot="">
            <b>{titles[n]}</b>
            <div className="spread">
              <span>
                {
                  [
                    "At dawn the lake held two skies.",
                    "The wind erased our tracks.",
                    "We made tea before dark.",
                  ][n]
                }
              </span>
              <button aria-label="Next page" onClick={() => set((n + 1) % 3)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </section>
      </div>
      <style>{`
.fg-coastreader{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#162831;color:#ffffff;--tone:var(--fg-accent,#ffdd7a);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{display:flex;flex-direction:column;justify-content:space-between;isolation:isolate;width:100%;height:100%;padding:1.35em}& img,& section:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;animation:CoastReaderIn .45s ease-out}& section:after{content:"";background:linear-gradient(#071421aa,transparent 45%,#071421ed)}& button{background:#10192388;border-radius:50%;padding:.65em}& [data-foot] button{color:#162831;background:var(--tone)}& [aria-pressed=true]{color:var(--tone)}& b{font:italic 2.7em var(--fg-serif,Georgia);letter-spacing:-.07em}& span{font-size:.88em}
}
@keyframes CoastReaderIn{from{opacity:.5;transform:scale(1.06)}}
@media(prefers-reduced-motion:reduce){.fg-coastreader *,.fg-coastreader *::before,.fg-coastreader *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
