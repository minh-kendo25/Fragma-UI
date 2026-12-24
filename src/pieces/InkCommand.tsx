import { useState } from "react"
import { Search, CornerDownLeft } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function InkCommand({ bend }: { bend?: number } = {}) {
  const [q, search] = useState(""),
    [picked, set] = useState(""),
    items = ["New canvas", "Find layers", "Export selection"].filter((x) =>
      x.toLowerCase().includes(q.toLowerCase()),
    )
  return (
    <div className="fg-inkcommand">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <label className="row">
            <Search />
            <input
              aria-label="Filter commands"
              placeholder="Find a command"
              value={q}
              onChange={(e) => {
                search(e.target.value)
                set("")
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && items[0] && !e.nativeEvent.isComposing) set(items[0])
              }}
            />
          </label>
          {items.map((x) => (
            <button type="button" key={x} aria-pressed={x === picked} onClick={() => set(x)}>
              {x}
              <CornerDownLeft />
            </button>
          ))}
          {!items.length && <p role="status">No results</p>}
        </section>
      </div>
      <style>{`
.fg-inkcommand{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:repeating-conic-gradient(from 35deg at 85% 119%,#131422 0deg,#6668ed 12deg,#17192d 24deg);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& section{width:22em;padding:1em;background:#090b2288;border-radius:1.65em}& label{height:3.6em;border-bottom:1px solid #fff5;margin-bottom:.5em;padding:0 .7em}& input{width:85%;background:none;border:none;cursor:text}& input::placeholder{color:#eee}& button{width:100%;height:3.45em;justify-content:space-between;padding:0 1em;border-radius:.8em}& [aria-pressed=true]{background:#7375ee;animation:InkCommandMotion calc(310ms / var(--fg-rate,1))}
}
@keyframes InkCommandMotion{from{translate:-.8em}}
@media(prefers-reduced-motion:reduce){.fg-inkcommand *,.fg-inkcommand *::before,.fg-inkcommand *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
