import { useState } from "react"
import { Check } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function LumenSteps({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(1)
  return (
    <div className="fg-lumensteps">
      <div className="world">
        <nav aria-label="Checkout" className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <i style={{ width: n * 6 + "em" }} />
          {["Bag", "Delivery", "Pay", "Review"].map((x, i) => (
            <button
              type="button"
              key={x}
              aria-current={n === i ? "step" : undefined}
              onClick={() => set(i)}
            >
              <b>{i < n ? <Check /> : i + 1}</b>
              {x}
            </button>
          ))}
        </nav>
      </div>
      <style>{`
.fg-lumensteps{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(circle at 20% 90%,#ffd765 12%,transparent 49%),linear-gradient(25deg,#d7334e,#ff6742 52%,#ffaca9);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& nav{display:flex;border-radius:2em;padding:1.8em .6em;background:#61151755}& button{width:6em;flex-direction:column}& i{position:absolute;left:3.6em;top:3.75em;height:.16em;background:#fffbd2;max-width:18em;transition:width calc(420ms / var(--fg-rate,1))}& b{display:grid;place-items:center;border-radius:50%;background:#81312b;width:3.8em;height:3.8em;transition:scale calc(350ms / var(--fg-rate,1))}& [aria-current] b{background:#fffae1;color:#512518;scale:1.13;box-shadow:0 0 1em #ffb787}
}
@media(prefers-reduced-motion:reduce){.fg-lumensteps *,.fg-lumensteps *::before,.fg-lumensteps *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
