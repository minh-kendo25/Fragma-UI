import { useState } from "react"
export default function LinenBay({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-linenbay"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="410" cy="137" r="72" fill="var(--a)" />
        <path d="M0 166L133 221L194 205L407 260H0Z" fill="#8ba8a4" />
        <path d="M0 238L115 221L267 260H0Z" fill="#547881" />
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={"M" + ((i * 127) % 600) + " " + (271 + ((i * 35) % 128)) + "h" + ((i % 4) * 17 + 26)}
            stroke="#fff6d9aa"
          />
        ))}
        <g className="sail">
          <g className="bob">
            <path fill="#fff8df" d="M128 274L207 125V274ZM212 159L258 274H212Z" />
            <path d="M118 281H268L234 302H143Z" fill="#193b4d" />
          </g>
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Send the sailboat across the bay"
          title="Send the sailboat across the bay"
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
      <style>{`.fg-linenbay{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#fff5d9);color:var(--a);background:linear-gradient(#99c6c5,#fff3d2 65%,#719da7 65%,#356279);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:LinenBayBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .sail{transition:transform calc(3s / var(--fg-rate,1))}
&[data-alt=true] .sail{transform:translateX(303px)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes LinenBayBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-linenbay *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
