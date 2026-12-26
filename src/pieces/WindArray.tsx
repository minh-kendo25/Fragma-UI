import { useState } from "react"
export default function WindArray({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-windarray"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="410" cy="137" r="72" fill="var(--a)" />
        <path d="M0 263Q238 162 600 320V400H0" fill="#8fa694" />
        <path d="M0 348Q350 206 600 270V400H0" fill="#527975" />
        {Array.from({ length: 3 }, (_, i) => (
          <g
            key={i}
            transform={
              [
                "translate(178 151)",
                "translate(371 207) scale(.61)",
                "translate(517 230) scale(.43)",
              ][i]
            }
          >
            <path fill="#fffcef" d="M-4 0L-10 219H10L4 0Z" />
            <g className="rotor">
              <path
                fill="var(--a)"
                d="M0 0Q-13 -60 5 -129L9 -38Z M0 0Q60 18 109 70L30 26Z M0 0Q-44 43 -114 59L-37 11Z"
              />
              <circle r="11" fill="white" />
            </g>
          </g>
        ))}
        <path d="M0 351Q182 397 600 291V400H0" fill="#284b53" />
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Reverse the wind turbines"
          title="Reverse the wind turbines"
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
      <style>{`.fg-windarray{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#fff5d4);color:var(--a);background:linear-gradient(#82aecf,#fff2ce 70%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .rotor{animation:WindArrayTurn calc(11s / var(--fg-rate,1)) linear infinite}
&[data-alt=true] .rotor{animation-direction:reverse;rotate:38deg}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes WindArrayTurn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.fg-windarray *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
