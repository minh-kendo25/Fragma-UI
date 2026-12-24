import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const defaultLabels = {
  word: "Higher ground",
  tag: "Expedition 08　/　Alps",
  where: "Where do we meet?",
  bring: "What should I bring?",
  meet: "At the north lodge at 6 am.",
  gear: "A shell jacket, water and trail shoes.",
}

export default function SummitHero({
  labels = defaultLabels,
}: { labels?: typeof defaultLabels } = {}) {
  const [open, toggle] = useState(-1)
  return (
    <div className="fg-summithero">
      <div className="scene14">
        <section>
          <div className="tag14">{labels.tag}</div>
          <strong>{labels.word}</strong>
          {[labels.where, labels.bring].map((q, i) => (
            <div key={q}>
              <button
                type="button"
                className="spread14"
                aria-expanded={open === i}
                onClick={() => toggle(open === i ? -1 : i)}
              >
                {q}
                {open === i ? <Minus /> : <Plus />}
              </button>
              {open === i && <p>{[labels.meet, labels.gear][i]}</p>}
            </div>
          ))}
        </section>
      </div>
      <style>{`
.fg-summithero{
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

color:#fffaeb;background:radial-gradient(circle at 77% 24%,#ffd283 0 10%,transparent 10.3%),linear-gradient(#366968,#bb8961 60%);
& .scene14:before,& .scene14:after{content:"";position:absolute;inset:30% 0 0;background:#264944;clip-path:polygon(0 25%,19% 3%,39% 39%,66% 12%,84% 22%,100% 0,100% 100%,0 100%)}
& .scene14:after{inset:43% 0 0;background:#142c2b;scale:-1 1}
& section{position:relative;z-index:1;width:26em}
& strong{display:block;font:italic 3.5em/1.2 var(--fg-serif, Georgia);letter-spacing:-.065em;margin:.22em 0 .72em;text-shadow:0 3px 20px #0004}
& button{width:100%;border-top:1px solid #fff6;padding:.84em .1em}
& p{margin:0 0 .76em;font-size:.87em;color:#ffe7c4}
}

@media(prefers-reduced-motion:reduce){.fg-summithero *,.fg-summithero *::before,.fg-summithero *::after{animation:none!important;transition:none!important}}

.fg-summithero .scene14 section{text-shadow:0 1px 4px #09271d,0 0 1.1em #041a14aa;max-height:94%;overflow:auto;scrollbar-width:thin}
.fg-summithero .scene14 strong{text-wrap:balance;overflow-wrap:anywhere;line-height:1.28}
.fg-summithero .scene14 button{text-align:left;line-height:1.4;text-shadow:inherit}
.fg-summithero .scene14 button[aria-expanded=true]{color:#ffe8aa}
`}</style>
    </div>
  )
}
