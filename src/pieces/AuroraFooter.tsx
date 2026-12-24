import { useState } from "react"
import { Globe2 } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function AuroraFooter({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(0)
  return (
    <div className="fg-aurorafooter">
      <div className="world">
        <strong>Nord.</strong>
        <footer className="pane row">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <output key={n} lang={["en", "vi", "ja", "ko"][n]}>
            {["Made in the North", "Từ phương Bắc", "北からのお便り", "북쪽에서 온 편지"][n]}
          </output>
          <button type="button" aria-label="Change language" onClick={() => set((n + 1) % 4)}>
            <Globe2 />
            {["EN", "VI", "JA", "KO"][n]}
          </button>
        </footer>
      </div>
      <style>{`
.fg-aurorafooter{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(0deg,#040c28,transparent 70%),repeating-linear-gradient(118deg,#392560,#32ce9e 27%,#4462c1 35%,#281445 45%);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& strong{font:italic 8em var(--fg-serif,Georgia);letter-spacing:-.09em;translate:0 -.23em}& footer.pane{position:absolute;bottom:10%;width:86%;border-radius:5em;justify-content:space-between;padding:.55em .55em .55em 1.7em}& button{width:6em;height:3.4em;background:#fff3}& output{animation:AuroraFooterMotion calc(400ms / var(--fg-rate,1)) ease-out}
}
@keyframes AuroraFooterMotion{from{opacity:0;transform:perspective(12em) rotateX(80deg)}}
@media(prefers-reduced-motion:reduce){.fg-aurorafooter *,.fg-aurorafooter *::before,.fg-aurorafooter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
