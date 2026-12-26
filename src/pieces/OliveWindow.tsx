import { useState } from "react"
export default function OliveWindow({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-olivewindow"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <path d="M0 118H600M171 0V400M474 0V400" stroke="#a9967340" strokeWidth="14" />
        <circle cx="165" cy="153" r="96" fill="#fffdf577" />
        <g className="stem">
          <g className="wind">
            <path d="M610 406Q538 196 313 33" fill="none" stroke="#5c5639" strokeWidth="4" />
            {Array.from({ length: 14 }, (_, i) => (
              <g
                key={i}
                transform={
                  "translate(" +
                  (313 + (450 * (i + 1)) / 15 - 153 * Math.pow((i + 1) / 15, 2)) +
                  " " +
                  (33 + (326 * (i + 1)) / 15 + 47 * Math.pow((i + 1) / 15, 2)) +
                  ") rotate(" +
                  (i % 2 ? -22 : 112) +
                  ")"
                }
              >
                <path d="M0 0Q-36 -33 -94 -12Q-45 12 0 0" fill={i % 3 ? "var(--a)" : "#839162"} />
                <path d="M0 0L-81 -11" stroke="#fdf2c577" />
              </g>
            ))}
          </g>
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Swing the olive branch across the window"
          title="Swing the olive branch across the window"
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
      <style>{`.fg-olivewindow{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#535e38);color:var(--a);background:linear-gradient(145deg,#fffdf5,#f5e8cf 58%,#b7bf97);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .stem,& .wind{transform-origin:600px 400px;transition:transform calc(1.8s / var(--fg-rate,1))}
& .wind{animation:OliveWindowBreeze calc(5s / var(--fg-rate,1)) ease-in-out infinite alternate}
&[data-alt=true] .stem{transform:rotate(-21deg)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes OliveWindowBreeze{to{transform:rotate(4deg)}}
@media(prefers-reduced-motion:reduce){.fg-olivewindow *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
