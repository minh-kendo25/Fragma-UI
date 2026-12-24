import { useState } from "react"
import { Laptop, Smartphone, ShieldCheck } from "lucide-react"
export default function SessionGuard() {
  const [step, set] = useState(0)
  return (
    <div className="fg-sessionguard">
      <div className="sample-body">
        <section>
          <b className="row">
            <ShieldCheck />
            Active sessions · {step === 2 ? 1 : 2}
          </b>
          <div className="row">
            <Laptop />
            MacBook Pro <small>This device</small>
          </div>
          <div className="row" aria-live="polite">
            <Smartphone />
            {["Pixel 9 · Seoul", "Sign out Pixel 9?", "Signed out"][step]}
          </div>
          <div data-foot="" className="row">
            {step === 1 && <button onClick={() => set(0)}>Cancel</button>}
            <button onClick={() => set((step + 1) % 3)}>
              {["Sign out Pixel 9", "Confirm", "Reset demo"][step]}
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-sessionguard{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#0f2532;color:#ffffff;--tone:var(--fg-accent,#7ef4dd);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& .sample-body{background:radial-gradient(ellipse at 20% 0,#158586,transparent 62%),linear-gradient(125deg,transparent 45%,#659bbe44 46%,transparent 80%)}& section{width:19em;padding:1.35em;border-radius:1.5em;background:#0b1a29a6;box-shadow:inset 1px 1px 1px #fff7,0 1em 3em #0015;backdrop-filter:blur(.6em)}& b{font-size:1.15em;color:var(--tone)}& section>div:not([data-foot]){padding:.9em 0;border-bottom:1px solid #fff3}& small{margin-left:auto;color:var(--tone)}& [data-foot]{margin-top:.8em}& button{background:#ffffff1c;flex:1}& button:last-child{color:#102830;background:var(--tone)}
}
@media(prefers-reduced-motion:reduce){.fg-sessionguard *,.fg-sessionguard *::before,.fg-sessionguard *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
