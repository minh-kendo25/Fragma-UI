import { useState, useId } from "react"
export default function SpectralCore({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-spectralcore"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={uid + "bubble"}>
            <stop offset="0%" stopColor="#ff8bc10a" />
            <stop offset="33.333333333333336%" stopColor="#2744bd22" />
            <stop offset="66.66666666666667%" stopColor="#75f3ff44" />
            <stop offset="100%" stopColor="#faabefa0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 52 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 179 + 31) % 600}
            cy={(i * i * 83 + 7 * i) % 400}
            r={i % 5 === 0 ? 1.4 : 0.65}
            fill="white"
            opacity={0.2 + (i % 6) * 0.12}
          />
        ))}
        <g className="turn">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 40 + " 300 200)"}>
              <ellipse
                className="petal"
                cx="300"
                cy="175"
                rx="100"
                ry="118"
                fill={"url(#" + uid + "bubble)"}
                stroke="var(--a)"
                strokeOpacity=".5"
              />
            </g>
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Split the iridescent sphere into orbits"
          title="Split the iridescent sphere into orbits"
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
      <style>{`.fg-spectralcore{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#7dfff6);color:var(--a);background:radial-gradient(ellipse at 12% 90%,#296ec9,#101533 70%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .turn{transform-origin:300px 200px;animation:SpectralCoreTurn calc(32s / var(--fg-rate,1)) linear infinite}
& .petal{transition:transform calc(1s / var(--fg-rate,1));transform-origin:300px 175px}
&[data-alt=true] .petal{transform:translateY(-90px) scale(.51)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes SpectralCoreTurn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.fg-spectralcore *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
