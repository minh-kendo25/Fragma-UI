import { useState } from "react"
import { CheckCheck } from "lucide-react"
export default function ChangeFeed() {
  const [fix, set] = useState(false)
  const [seen, read] = useState(false)
  return (
    <div className="fg-changefeed">
      <div className="sample-body">
        <section>
          <div data-top="" className="spread">
            <b>What’s new</b>
            <button aria-pressed={fix} onClick={() => set(!fix)}>
              {fix ? "All updates" : "Fixes only"}
            </button>
          </div>
          {["Offline drafts", "Faster photo uploads", "Keyboard focus restored"].map((s, i) =>
            fix && !i ? null : (
              <div key={s} className="row">
                <i style={{ opacity: seen ? 0.18 : 1 }} />
                <small>{i ? "FIX" : "NEW"}</small>
                {s}
              </div>
            ),
          )}
          <button onClick={() => read(!seen)}>
            <CheckCheck />
            {seen ? "Mark all unread" : "Mark all read"}
          </button>
        </section>
      </div>
      <style>{`
.fg-changefeed{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#202123;color:#fbf7ee;--tone:var(--fg-accent,#ffa867);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:21em}& b{font-size:1.6em;letter-spacing:-.06em}& [data-top] button{background:#ffffff17;border-radius:2em;font-size:.87em}& section>div:not([data-top]){padding:.85em 0;border-bottom:1px solid #fff2;animation:ChangeFeedIn .22s ease-out}& small{color:var(--tone);font-family:monospace;width:2.5em}& i{width:.56em;height:.56em;border-radius:50%;background:var(--tone);transition:opacity calc(320ms / var(--fg-rate,1))}& section>button{color:var(--tone);margin-top:.45em;padding-left:0}
}
@keyframes ChangeFeedIn{from{opacity:0;transform:translateX(-.6em)}}
@media(prefers-reduced-motion:reduce){.fg-changefeed *,.fg-changefeed *::before,.fg-changefeed *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
