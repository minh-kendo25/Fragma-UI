import { useState } from "react"
import { Play, Pause } from "lucide-react"

const defaultLabels = { text: "Squeezing fresh pixels", pause: "Pause", resume: "Resume" }

export default function CitrusSpin({
  labels = defaultLabels,
  label = labels.text,
  paused = false,
  controls = true,
}: { labels?: typeof defaultLabels; label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-citrusspin">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="91" fill="#ff8708" />
              <circle cx="100" cy="100" r="84" fill="#fff7cf" />
              {Array.from({ length: 10 }, (_, i) => (
                <g key={i} transform={"rotate(" + i * 36 + " 100 100)"}>
                  <path
                    d="M96 87L78 35Q76 30 81 28Q100 23 119 28Q124 30 122 35L104 87Q100 99 96 87"
                    fill={["#ff7332", "#ffb914", "#ff9323"][i % 3]}
                  />
                  <path
                    d="M87 36L89 42M96 32L96 39M114 36L112 42"
                    stroke="#fff5c5"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <ellipse cx="100" cy="63" rx="2.4" ry="6" fill="#ffe58d" />
                </g>
              ))}
            </svg>
            <i />
            <i />
            <i />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={(stopped ? labels.resume : labels.pause) + " CitrusSpin"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-citrusspin{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 45%,#fffadc 0%,#ffedb2 45%,#ffca75);color:#7b310c;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .loader{display:grid;justify-items:center;gap:1.75em}
& .visual{position:relative;display:grid;place-items:center}
& span{font-size:1.1em;font-weight:620}
& button{position:absolute;top:1.1em;right:1.1em;width:2.7em;height:2.7em;border-radius:50%;border:1px solid currentColor;opacity:.8}
& button:hover,& button:focus-visible{opacity:1}

& .visual{width:12.5em;aspect-ratio:1}
& .visual svg{display:block;width:100%;filter:drop-shadow(.22em .72em .46em #ac4d1b40);animation:citrusTwist calc(2.4s / var(--rate)) cubic-bezier(.6,0,.26,1) infinite}
& i{position:absolute;left:99%;top:22%;width:.66em;height:1.1em;border-radius:60% 60% 60% 5%;background:#fa791e;rotate:46deg;animation:citrusSplash calc(1.2s / var(--rate)) ease-out infinite}
& i:nth-last-child(2){left:15%;top:87%;rotate:-139deg;scale:.74}
& i:last-child{left:3%;top:29%;rotate:-73deg;scale:.56}
& span{font:italic 700 1.55em var(--fg-serif, Georgia,serif);letter-spacing:-.04em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused}
}
@keyframes citrusTwist{0%{transform:rotate(-16deg)}45%,52%{transform:rotate(164deg) scale(.92)}100%{transform:rotate(344deg)}}
@keyframes citrusSplash{0%,20%{opacity:0;transform:translateY(.75em) scale(.4)}45%{opacity:1}90%,100%{opacity:0;transform:translateY(-2em) scale(.6)}}
@media(prefers-reduced-motion:reduce){.fg-citrusspin *,.fg-citrusspin *::before,.fg-citrusspin *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
