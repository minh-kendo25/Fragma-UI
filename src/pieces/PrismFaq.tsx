import { useState } from "react"
import { Plus } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function PrismFaq({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(0)
  return (
    <div className="fg-prismfaq">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          {["What’s included?", "Can I edit it?", "Which framework?"].map((x, i) => (
            <div key={x}>
              <button type="button" aria-expanded={n === i} onClick={() => set(n === i ? -1 : i)}>
                {x}
                <Plus />
              </button>
              {n === i && (
                <p>
                  {
                    [
                      "Source code and a live preview.",
                      "Yes. Keep the MIT notice.",
                      "React with TypeScript.",
                    ][i]
                  }
                </p>
              )}
            </div>
          ))}
        </section>
      </div>
      <style>{`
.fg-prismfaq{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:conic-gradient(from 64deg at 75% 40%,#2244d1,#7fdefe,#443bd0,#2a144d,#6939fa,#2244d1);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& section{width:23em;padding:.7em 1.6em;border-radius:1.45em;background:#0a11347a}& section>div+div{border-top:1px solid #fff5}& button{height:3.7em;justify-content:space-between;width:100%;border-radius:.45em;font-weight:700}& svg.lucide{transition:rotate calc(290ms / var(--fg-rate,1))}& [aria-expanded=true] svg.lucide{rotate:45deg}& p{margin:0 0 1em;color:#cbfaff;animation:PrismFaqMotion calc(320ms / var(--fg-rate,1))}
}
@keyframes PrismFaqMotion{from{clip-path:inset(0 0 100% 0);translate:0 -.5em}}
@media(prefers-reduced-motion:reduce){.fg-prismfaq *,.fg-prismfaq *::before,.fg-prismfaq *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
