import { useState, type ReactNode } from "react"
import { RotateCcw, Eye } from "lucide-react"

export default function StorySkeleton({
  loading,
  children,
}: { loading?: boolean; children?: ReactNode } = {}) {
  const [waiting, setWaiting] = useState(true)
  const pending = loading ?? waiting
  return (
    <div className="fg-storyskeleton">
      <div className="art">
        <div className="stack">
          <div className="storyBar">
            <b>Field notes</b>
            {loading === undefined && (
              <button type="button" onClick={() => setWaiting(!waiting)}>
                {pending ? (
                  <>
                    <Eye />
                    Reveal
                  </>
                ) : (
                  <>
                    <RotateCcw />
                    Reload
                  </>
                )}
              </button>
            )}
          </div>
          <div className="cards" aria-busy={pending} aria-label="Stories">
            {pending
              ? [1, 2].map((k) => (
                  <div className="story" key={k} aria-hidden="true">
                    <i />
                    <div>
                      <s />
                      <s />
                      <s />
                    </div>
                  </div>
                ))
              : (children ??
                ["Hiking the Dolomites", "A morning by the sea"].map((title, i) => (
                  <div className="story" key={title}>
                    <i
                      style={{
                        backgroundImage: i
                          ? "url(/images/1507525428034-b723cf961d3e.webp)"
                          : "url(/images/1464822759023-fed622ff2c3b.webp)",
                      }}
                    />
                    <div>
                      <small>JOURNAL　/　0{i + 1}</small>
                      <strong>{title}</strong>
                      <span>
                        {i ? "Coast" : "Mountains"} · {i + 4} min read
                      </span>
                    </div>
                  </div>
                )))}
          </div>
        </div>
      </div>
      <style>{`
.fg-storyskeleton{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(135deg,#bee0c7,#f7f2d9);color:#173f35;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .stack{width:26em;border-radius:1.4em;padding:1.35em;background:#fffef7;box-shadow:0 .8em 2em #214c3526}
& .storyBar{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.1em}
& .storyBar b{font:700 1.6em var(--fg-serif, Georgia);letter-spacing:-.045em}
& button{font-size:.85em;padding:.62em .85em;border-radius:2em;background:#164435;color:white}
& button:hover{background:#28715a}
& .cards{display:grid;gap:.95em;position:relative;overflow:hidden}
& .story{display:flex;gap:1em;align-items:center}
& i{display:block;width:6.6em;height:4.8em;border-radius:.68em;background:#cee2d5 center/cover}
& .story div{flex:1;display:grid;gap:.44em}
& s{height:.62em;background:#e1ebe1;border-radius:.5em;width:62%}
& s:nth-child(2){height:1.1em;width:98%;background:#c7dcd0}
& s:last-child{width:42%}
& strong{font-size:1.16em;letter-spacing:-.04em}
& small{font:600 .74em var(--fg-mono, monospace);letter-spacing:.11em}
& span{font-size:.86em}
& [aria-busy=true]:after{content:"";position:absolute;inset:0;background:linear-gradient(112deg,transparent 30%,#fffe 48%,transparent 66%);animation:noteSheen calc(1.55s / var(--rate)) linear infinite}
}
@keyframes noteSheen{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){.fg-storyskeleton *,.fg-storyskeleton *::before,.fg-storyskeleton *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
