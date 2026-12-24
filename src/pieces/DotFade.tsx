import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function DotFade({
  label = "Connecting",
  paused = false,
  controls = true,
}: { label?: string; paused?: boolean; controls?: boolean } = {}) {
  const [stopped, setStopped] = useState(false)
  return (
    <div className="fg-dotfade">
      <div className="art">
        <div className="loader" role="status" data-still={paused || stopped}>
          <div className="visual" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} style={{ transform: "rotate(" + i * 45 + "deg) translateY(-3.55em)" }}>
                <b
                  style={{
                    animationDelay: "calc(" + (i - 8) * 0.14 + "s / var(--rate))",
                    opacity: (i + 1) / 8,
                  }}
                />
              </i>
            ))}
          </div>
          <span>{label}</span>
        </div>
        {controls && !paused && (
          <button
            type="button"
            aria-label={stopped ? "Resume DotFade" : "Pause DotFade"}
            onClick={() => setStopped((v) => !v)}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <style>{`
.fg-dotfade{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#0e1118;color:#f8f9fc;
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

& .visual{width:9em;aspect-ratio:1}
& i{position:absolute}
& b{display:block;width:1.25em;aspect-ratio:1;border-radius:50%;background:#c4ff6a;animation:fgLime calc(1.12s / var(--rate)) ease-out infinite}
& span{font:600 .95em var(--fg-mono, monospace);letter-spacing:.08em}
& [data-still=true] :is(*),& [data-still=true] *::before,& [data-still=true] *::after{animation-play-state:paused!important}
}
@keyframes fgLime{0%,100%{transform:scale(1.12);opacity:1}75%,86%{transform:scale(.59);opacity:.16}}
@media(prefers-reduced-motion:reduce){.fg-dotfade *,.fg-dotfade *::before,.fg-dotfade *::after{animation:none!important;transition:none!important}}

.fg-dotfade .art{
 & .loader>span{color:#d2ff96;font-size:1.19em;line-height:1.32;text-align:center;max-width:26em;text-wrap:balance}
 & button{min-width:28px;min-height:28px;opacity:1}
 @media(prefers-reduced-motion:reduce){& i:nth-child(3n) b{opacity:.4}}
}
`}</style>
    </div>
  )
}
