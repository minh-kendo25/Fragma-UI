import { useState } from "react"
import { Globe, Lock, Users } from "lucide-react"
export default function LinkScope() {
  const [n, set] = useState(1)
  const [role, choose] = useState("Viewer")
  return (
    <div className="fg-linkscope">
      <div className="sample-body">
        <section>
          <div className="row">
            <b>Link access</b>
            <select
              aria-label="Role"
              value={role}
              disabled={!n}
              onChange={(e) => choose(e.target.value)}
            >
              <option>Viewer</option>
              <option>Editor</option>
            </select>
          </div>
          {[Lock, Users, Globe].map((Icon, i) => (
            <button key={i} aria-pressed={n === i} onClick={() => set(i)}>
              <Icon />
              {["Only me", "My team", "Anyone with link"][i]}
              <i />
            </button>
          ))}
        </section>
      </div>
      <style>{`
.fg-linkscope{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#102d34;color:#ffffff;--tone:var(--fg-accent,#82fcd9);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& .sample-body{background:radial-gradient(ellipse at 80% 105%,#45b5a8,transparent 58%),radial-gradient(circle at 0 10%,#286ddb,transparent 50%)}& section{width:18em;background:#06131e88;border:1px solid #fff6;border-radius:1.6em;padding:1em;box-shadow:inset 0 2px 6px #fff3}& .row{padding:0 .55em .6em}& select{margin-left:auto;background:#12333f;border:1px solid #fff6;border-radius:2em;padding:.3em}& button{width:100%;justify-content:flex-start}& i{margin-left:auto;width:1em;height:1em;border:1px solid #fff7;border-radius:50%;transition:box-shadow .2s}& [aria-pressed=true]{background:#ffffff20;color:var(--tone)}& [aria-pressed=true] i{box-shadow:inset 0 0 0 .24em var(--tone)}
}
@media(prefers-reduced-motion:reduce){.fg-linkscope *,.fg-linkscope *::before,.fg-linkscope *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
