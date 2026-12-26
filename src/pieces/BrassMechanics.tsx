import { useState, useId } from "react"
export default function BrassMechanics({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-brassmechanics"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "gold"} x2="0" y2="1">
            <stop offset="0%" stopColor="#fff2ce" />
            <stop offset="50%" stopColor="#c28740" />
            <stop offset="100%" stopColor="#75462a" />
          </linearGradient>
        </defs>
        {Array.from({ length: 3 }, (_, i) => (
          <g
            key={i}
            transform={
              ["translate(175 203)", "translate(425 203) rotate(9)", "translate(98 -34) rotate(9)"][
                i
              ]
            }
          >
            <g
              className="gear"
              style={{
                animationDirection: (i !== 0) !== alt ? "reverse" : "normal",
                rotate: alt ? (i !== 0 ? "-30deg" : "30deg") : "0deg",
              }}
            >
              <circle r="113" fill={"url(#" + uid + "gold)"} />
              <circle
                r="111"
                stroke="var(--a)"
                strokeWidth="33"
                strokeDasharray="17.44 17.44"
                fill="none"
              />
              <circle r="86" fill="#341f1e" />
              <path stroke="var(--a)" strokeWidth="15" d="M-92 0H92M-46 -80L46 80M46 -80L-46 80" />
              <circle r="31" fill={"url(#" + uid + "gold)"} />
              <circle r="13" fill="#42271b" />
            </g>
          </g>
        ))}
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Reverse the meshed brass gears"
          title="Reverse the meshed brass gears"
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
      <style>{`.fg-brassmechanics{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#eebe71);color:var(--a);background:radial-gradient(ellipse,#764734,#231819);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .gear{animation:BrassMechanicsTurn calc(24s / var(--fg-rate,1)) linear infinite}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes BrassMechanicsTurn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.fg-brassmechanics *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
