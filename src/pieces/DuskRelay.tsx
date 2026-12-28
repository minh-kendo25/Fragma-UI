import { useState } from "react"
import { Sun, Moon } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function DuskRelay({ bend }: { bend?: number } = {}) {
  const [night, set] = useState(false)
  return (
    <div className="fg-duskrelay">
      <div className="world">
        <div className="sky" style={{ opacity: night ? 1 : 0 }} />
        <button
          className="pane"
          type="button"
          role="switch"
          aria-label="Night mode"
          aria-checked={night}
          onClick={() => set(!night)}
        >
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <Sun />
          <Moon />
          <i aria-hidden="true" />
        </button>
      </div>
      <style>{`
.fg-duskrelay{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:url(/images/1470252649378-9c29740c9fa8.webp) center/cover;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .sky{position:absolute;inset:0;background:radial-gradient(circle at 76% 19%,#fff 0 4%,transparent 4.3%),linear-gradient(#0b1755ed,#32175097);transition:opacity calc(670ms / var(--fg-rate,1))}& button.pane{width:11em;height:5.45em;padding:0 1.985em;justify-content:space-between;font-size:1.27em}& i{isolation:isolate;pointer-events:none;position:absolute;top:.3em;left:.3em;z-index:-1;width:4.85em;height:4.85em;border-radius:50%;box-shadow:inset 1px 2px 4px white,inset 0 -.25em .5em #fff7,0 .4em 1em #12073266;background:linear-gradient(145deg,#fff5,transparent 50%,#fff2) #ffdc724a;transition:translate calc(480ms / var(--fg-rate,1)) cubic-bezier(.32,1.15,.48,1),background-color calc(370ms / var(--fg-rate,1)),scale calc(130ms / var(--fg-rate,1))}& button:active i{scale:1.1 .94}& [aria-checked=true] i{translate:5.55em;background-color:#9698ff56}
}
.fg-duskrelay .lucide-sun,.fg-duskrelay .lucide-moon {transition:rotate calc(540ms / var(--fg-rate,1)) cubic-bezier(.25,1.32,.37,1),scale calc(400ms / var(--fg-rate,1)),opacity calc(300ms / var(--fg-rate,1))}
.fg-duskrelay [aria-checked=true] .lucide-sun {rotate:100deg;scale:.78;opacity:.76}
.fg-duskrelay [aria-checked=false] .lucide-moon {rotate:-35deg;scale:.78;opacity:.76}
.fg-duskrelay .sky {transform-origin:76% 19%;transition:opacity calc(670ms / var(--fg-rate,1)),scale calc(680ms / var(--fg-rate,1)) ease-out}
.fg-duskrelay .world:has([aria-checked=false]) .sky {scale:1.15}
@media(prefers-reduced-motion:reduce){.fg-duskrelay *,.fg-duskrelay *::before,.fg-duskrelay *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
