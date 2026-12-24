import { useState } from "react"
import { Play, Pause, TreePine } from "lucide-react"

export default function NoelHalo({
  label = "Almost there",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-noelhalo">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            <div className="ring" />
            <TreePine />
            <i />
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume NoelHalo" : "Pause NoelHalo"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-noelhalo{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(138deg,#792137,#3b091b);color:#ffe6aa;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .loader{display:grid;justify-items:center;gap:1.75em}
& .visual{position:relative;display:grid;place-items:center}
& span{font-size:1.1em;font-weight:620}
& button{position:absolute;top:1.1em;right:1.1em;width:2.7em;height:2.7em;border-radius:50%;border:1px solid currentColor;opacity:.8}
& button:hover,& button:focus-visible{opacity:1}

& .visual{width:10em;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 .24em #ffdfa32e}
& .ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(transparent 5%,#d7864699 38%,#ffefb3 94%,#fff9db);mask:radial-gradient(closest-side,transparent 91%,black 93% 99%,transparent);animation:fgGilt calc(1.25s / var(--rate)) linear infinite}
& .visual svg.lucide{width:4em;height:4em;stroke-width:1.3}
& i{position:absolute;bottom:100%;width:1.8em;height:.78em;background:repeating-linear-gradient(90deg,#b46e32,#ffe7a4 .38em);border-radius:.24em .24em 0 0}
& i:before{content:"";position:absolute;bottom:100%;width:.95em;height:1.12em;left:.425em;border:.15em solid #ffddaa;border-radius:50% 50% 0 0}
& span{font:italic 1.4em var(--fg-serif, Georgia,serif)}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgGilt{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-noelhalo *,.fg-noelhalo *::before,.fg-noelhalo *::after{animation:none!important;transition:none!important}}

.fg-noelhalo .art{
 & .loader>span{color:#ffebc4;font-size:1.55em;line-height:1.32;text-align:center;max-width:26em;text-wrap:balance}
 & button{min-width:28px;min-height:28px;opacity:1}
 & .visual{box-shadow:inset 0 0 0 .28em #d39165} & .visual svg{width:3.65em;height:3.65em}
}
`}</style>
    </div>
  )
}
