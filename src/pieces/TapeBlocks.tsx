import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function TapeBlocks({
  label = "Reading data",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-tapeblocks">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <i
                key={i}
                style={{
                  animationDelay: "calc(" + (i - 15) * 0.09 + "s / var(--rate))",
                  opacity: i < 7 ? 1 : 0.2,
                }}
              />
            ))}
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume TapeBlocks" : "Pause TapeBlocks"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-tapeblocks{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#171922;color:#fadb7b;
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

& .visual{display:flex;gap:.23em;transform:skewX(-12deg);padding:.45em;border:.12em solid currentColor}
& i{width:1em;height:2.4em;background:repeating-linear-gradient(#ffce50 0 .25em,#ed8b3e .25em .32em);animation:fgTape calc(1.85s / var(--rate)) linear infinite}
& span{font:bold 1em var(--fg-mono, monospace);text-transform:uppercase;letter-spacing:.16em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgTape{0%,30%{opacity:1}48%,100%{opacity:.12}}
@media(prefers-reduced-motion:reduce){.fg-tapeblocks *,.fg-tapeblocks *::before,.fg-tapeblocks *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
