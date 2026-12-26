import { useState } from "react"
export default function IonHelix({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-ionhelix"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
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
        <g className="helix">
          {Array.from({ length: 68 }, (_, i) => (
            <g key={i} transform={"translate(" + (i * 11 - 65) + " 200)"}>
              <g
                className="strand"
                style={{
                  animationDelay: "calc(" + -(i % 32) * 0.16 + "s / var(--fg-rate,1))",
                  transform: "scaleY(" + Math.sin(i * 0.196) + ")",
                }}
              >
                <path d="M0 -96V96" stroke="var(--a)" strokeWidth="1.4" opacity=".35" />
                <circle cy="-96" r="4.4" fill="var(--a)" />
                <circle cy="96" r="4.4" fill="#cb8cff" />
              </g>
            </g>
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Twist the luminous double helix"
          title="Twist the luminous double helix"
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
      <style>{`.fg-ionhelix{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#58fbe6);color:var(--a);background:radial-gradient(ellipse at 50% 50%,#1b2057,#070c21 70%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .helix{transform-origin:center;transform:rotate(-16deg);transition:transform calc(1s / var(--fg-rate,1))}
&[data-alt=true] .helix{transform:rotate(17deg) scale(1.2)}
& .strand{animation:IonHelixWave calc(5.12s / var(--fg-rate,1)) ease-in-out infinite}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes IonHelixWave{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-1)}}
@media(prefers-reduced-motion:reduce){.fg-ionhelix *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
