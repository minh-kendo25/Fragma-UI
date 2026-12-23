import { useState } from "react"
export default function BaggageLoop() {
  const [step, set] = useState(1)
  const states = ["Checked in", "On board", "Belt 04"]
  return (
    <div className="fg-baggageloop">
      <section>
        <aside>
          VN　216{" "}
          <b>
            SGN
            <br />
            HAN
          </b>
          <div aria-hidden="true" />
        </aside>
        <div className="tag">
          <header>BAG　/　08294</header>
          <strong key={step}>{states[step]}</strong>
          <div className="track">
            <i style={{ width: step * 50 + "%" }} />
          </div>
          <footer>
            {states.map((name, i) => (
              <button key={name} aria-label={name} aria-pressed={i === step} onClick={() => set(i)}>
                0{i + 1}
              </button>
            ))}
          </footer>
        </div>
      </section>
      <style>{`
.fg-baggageloop{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:repeating-linear-gradient(0deg,#171914 0 1.5em,#23251f 1.5em 1.65em);color:#171914;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{display:flex;width:32em;font:600 1em var(--fg-mono,monospace);background:#fffdf3;border-radius:1em;overflow:hidden;transform:rotate(-3deg);box-shadow:0 1.4em 2em #0007}
& aside{padding:1.5em;width:11em;background:#ffcf31;border-right:2px dashed #171914}
& b{display:block;font:900 3.6em/.95 var(--fg-sans,Arial);letter-spacing:-.08em;margin:.24em 0}
& aside div{height:3em;background:repeating-linear-gradient(90deg,#171914 0 2px,transparent 2px 4px,#171914 4px 5px,transparent 5px 8px,#171914 8px 12px,transparent 12px 14px)}
& .tag{flex:1;padding:1.65em}
& strong{display:block;font:800 2.7em/2.6 var(--fg-sans,Arial);letter-spacing:-.08em;animation:bagPrint .25s steps(9)}
& .track{background:#17191420;height:.4em}
& i{display:block;height:100%;background:#171914;transition:width .35s}
& footer{display:flex;justify-content:space-between;margin-top:1em}
& button{width:3.4em;height:2.8em;border:1px solid;border-radius:.5em}
& button:hover,& button[aria-pressed=true]{background:#171914;color:#ffcf31}
}
@keyframes bagPrint{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){.fg-baggageloop *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
