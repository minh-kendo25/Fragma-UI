import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function CradleCards({ bend }: { bend?: number } = {}) {
  const [n, set] = useState(0),
    photos = [
      "/images/1500534314209-a25ddb2bd429.webp",
      "/images/1507525428034-b723cf961d3e.webp",
      "/images/1464822759023-fed622ff2c3b.webp",
    ]
  return (
    <div className="fg-cradlecards">
      <div className="world">
        <img key={n} src={photos[n]} alt="" />
        <div className="pane row">
          <Optic liquid power={bend} blur={5} tint="#10172755" />
          <button type="button" aria-label="Previous" onClick={() => set((n + 2) % 3)}>
            <ArrowLeft />
          </button>
          <output>{["Dunes", "Seaside", "Summit"][n]}</output>
          <button type="button" aria-label="Next" onClick={() => set((n + 1) % 3)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <style>{`
.fg-cradlecards{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(125deg,#281721,#b66b44 60%,#ffcba2);
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& img{position:absolute;height:84%;width:65%;object-fit:cover;border-radius:1em;rotate:-6deg;box-shadow:0 1em 3em #20111866;animation:CradleCardsMotion calc(490ms / var(--fg-rate,1)) ease-out}& .pane{position:absolute;bottom:16%;border-radius:6em;padding:.4em}& button{width:4em;height:4em}& output{width:6em;font:italic 2em var(--fg-serif,Georgia);text-align:center}
}
@keyframes CradleCardsMotion{from{transform:translate(70%,-12%) rotate(21deg);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-cradlecards *,.fg-cradlecards *::before,.fg-cradlecards *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
