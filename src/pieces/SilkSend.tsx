import { useState } from "react"
import { Send, Undo2 } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function SilkSend({ bend }: { bend?: number } = {}) {
  const [sent, send] = useState(false)
  return (
    <div className="fg-silksend">
      <div className="world">
        <button type="button" className="pane" onClick={() => send(!sent)}>
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          {sent ? (
            <>
              <Undo2 />
              Recall
              <i aria-hidden="true">
                <Send />
              </i>
            </>
          ) : (
            <>
              Send demo
              <Send />
            </>
          )}
        </button>
      </div>
      <style>{`
.fg-silksend{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:radial-gradient(ellipse at 5% 85%,#f89abb,transparent 46%),linear-gradient(35deg,#331280 24%,#8567fc 46%,#291878 51%,#ab8aff 79%,#321478);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& button.pane{font-size:1.42em;width:10em;height:3.65em;border-radius:1.15em}& i{position:absolute;right:15%;pointer-events:none;opacity:0;animation:SilkSendMotion calc(750ms / var(--fg-rate,1)) cubic-bezier(.45,0,.7,.5) forwards}
}
@keyframes SilkSendMotion{from{opacity:1}20%{translate:-.45em .45em;rotate:15deg}to{translate:7em -6em;scale:.35;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-silksend *,.fg-silksend *::before,.fg-silksend *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
