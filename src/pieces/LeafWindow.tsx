import { useState } from "react"
import { BookOpen, Minus, Maximize, ArrowRight } from "lucide-react"

const defaultLabels = {
  journal: "Field journal",
  fold: "Fold reader",
  large: "Enlarge reader",
  chapter: "Chapter",
  orchard: "The orchard",
  crossing: "The crossing",
  night: "Nightfall",
  first: "We left before the apples fell. Behind the gate, a slim path led to the river.",
  second: "The boat was just a dot of red paint on the far shore. We waved until it grew.",
  third: "By the time we reached the house, a lamp shone in every window.",
  again: "Read again",
  next: "Next page",
}

export default function LeafWindow({
  labels = defaultLabels,
}: { labels?: typeof defaultLabels } = {}) {
  const [mode, set] = useState("normal")
  const [chapter, next] = useState(0)
  return (
    <div className="fg-leafwindow">
      <div className="scene14">
        <section data-mode={mode}>
          <div className="spread14">
            <b className="row14">
              <BookOpen />
              {labels.journal}
            </b>
            <div className="row14">
              <button
                type="button"
                aria-label={labels.fold}
                aria-expanded={mode !== "fold"}
                onClick={() => set(mode === "fold" ? "normal" : "fold")}
              >
                <Minus />
              </button>
              <button
                type="button"
                aria-label={labels.large}
                aria-pressed={mode === "full"}
                onClick={() => set(mode === "full" ? "normal" : "full")}
              >
                <Maximize />
              </button>
            </div>
          </div>
          {mode !== "fold" && (
            <div key={chapter} className="leaf14">
              <span className="tag14">
                {labels.chapter}　0{chapter + 1}
              </span>
              <strong>{[labels.orchard, labels.crossing, labels.night][chapter]}</strong>
              <p>{[labels.first, labels.second, labels.third][chapter]}</p>
              <button type="button" onClick={() => next((chapter + 1) % 3)}>
                {chapter === 2 ? labels.again : labels.next} <ArrowRight />
              </button>
            </div>
          )}
        </section>
      </div>
      <style>{`
.fg-leafwindow{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 var(--fg-mono, ui-monospace,monospace);text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}

background:#9682b6;color:#2b213e;
& section{width:24em;background:#fff8e9;border-radius:1em;box-shadow:0 1em 2.6em #34154e5e;transition:width calc(.38s / var(--rate))}
& [data-mode=full]{width:29.5em}
& section>.spread14{padding:.84em 1.15em;background:#ece2c9;border-radius:1em}
& button{padding:.22em}
& .leaf14{padding:1.24em;animation:fgLeaf14 calc(.45s / var(--rate))}
& strong{display:block;font:italic 3.12em/1.12 var(--fg-serif, Georgia);letter-spacing:-.06em;margin-top:.22em}
& p{font:1.08em/1.36 var(--fg-serif, Georgia);margin:.8em 0}
& .leaf14 button{border-bottom:1px solid}

}
@keyframes fgLeaf14{from{opacity:0;transform:translateX(1.5em)}}
@media(prefers-reduced-motion:reduce){.fg-leafwindow *,.fg-leafwindow *::before,.fg-leafwindow *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
