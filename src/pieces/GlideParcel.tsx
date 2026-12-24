import { useState } from "react"
import { Package, Check } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function GlideParcel({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(1)
  return (
    <div className="fg-glideparcel">
      <div className="world">
        <section className="pane">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <small>POST　 /　 № 8240</small>
          <h2 aria-live="polite">{["Packed", "In transit", "Delivered"][n]}</h2>
          <div className="parcel-track">
            <i style={{ left: n * 50 + "%" }}>{n === 2 ? <Check /> : <Package />}</i>
          </div>
          <button type="button" onClick={() => set((n + 1) % 3)}>
            {n === 2 ? "Replay" : "Next stop"}
          </button>
        </section>
      </div>
      <style>{`
.fg-glideparcel{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:repeating-linear-gradient(-36deg,#123290,#3067f4 14%,#54bdd6 16%,#153787 30%);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& small{font-size:.78em;letter-spacing:.09em;font-weight:650}
& section{width:21em;padding:1.7em;border-radius:1.6em;background:#10236655}& h2{margin:.22em 0;font-size:2.3em;letter-spacing:-.065em}& .parcel-track{position:relative;margin:.85em 1.5em;background:linear-gradient(#fff9,#fff9) center/100% 2px no-repeat;height:3em}
& i{position:absolute;top:0;translate:-50% 0;width:3em;height:3em;background:#b2ffff;color:#10205a;border-radius:50%;display:grid;place-items:center;transition:left calc(580ms / var(--fg-rate,1)) cubic-bezier(.22,1,.36,1)}& button{background:#11245b88;width:100%;height:3.3em}
}
@media(prefers-reduced-motion:reduce){.fg-glideparcel *,.fg-glideparcel *::before,.fg-glideparcel *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
