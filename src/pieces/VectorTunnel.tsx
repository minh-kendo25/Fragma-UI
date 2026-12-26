import { useState } from "react"
export default function VectorTunnel({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-vectortunnel"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <g className="bank" fill="none" stroke="var(--a)">
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 7 + " 300 200)"}>
              <path
                className="ring"
                d="M300 0L478 100V300L300 400L122 300V100Z"
                stroke={i % 3 ? "var(--a)" : "#fc57b8"}
                style={{
                  animationDelay: "calc(" + -i * 0.6 + "s / var(--fg-rate,1))",
                  transform: "scale(" + (i * 0.16 + 0.12) + ")",
                }}
              />
            </g>
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Bank through the polygon tunnel"
          title="Bank through the polygon tunnel"
          aria-pressed={alt}
          onClick={() => toggle(!alt)}
        >
          <svg
            width="54%"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
          </svg>
        </button>
      )}
      <style>{`.fg-vectortunnel{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#bf97ff);color:var(--a);background:radial-gradient(circle,#381152,#0b1030 40%,#050516);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .ring{transform-origin:center;animation:VectorTunnelFlight calc(7.2s / var(--fg-rate,1)) linear infinite}
& .bank{transform-origin:center;transition:transform calc(1.2s / var(--fg-rate,1))}
&[data-alt=true] .bank{transform:rotate(70deg) translateX(65px)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes VectorTunnelFlight{0%{transform:scale(.05);opacity:0}25%{opacity:1}100%{transform:scale(2.2) rotate(84deg)}}
@media(prefers-reduced-motion:reduce){.fg-vectortunnel *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
