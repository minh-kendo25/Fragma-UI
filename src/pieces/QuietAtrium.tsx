import { useState } from "react"
export default function QuietAtrium({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-quietatrium"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="295" cy="140" r="52" fill="#fffcd9" />
        <path fill="#edd7b9" d="M0 298H600V400H0Z" />
        {Array.from({ length: 4 }, (_, i) => (
          <path
            key={i}
            fillRule="evenodd"
            transform={"translate(" + i * 43 + " 0)"}
            fill={["#b66d55", "#f7cbac", "#df9c7d", "#ffe5c9"][i]}
            d="M-200 0H800V400H-200Z M108 400V184A132 132 0 0 1 372 184V400Z"
          />
        ))}
        <path className="sunbeam" fill="#fff5c989" d="M237 298H372L268 400H105Z" />
        <g className="bob">
          {Array.from({ length: 24 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 157) % 600}
              cy={(i * 61) % 400}
              r={(i % 3) + 0.5}
              fill="#ffffff"
              opacity=".6"
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Shift the shadows inside the archway"
          title="Shift the shadows inside the archway"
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
      <style>{`.fg-quietatrium{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#b66d55);color:var(--a);background:linear-gradient(#80bcce,#f8eadb 60%,#b9d7d2 61%,#8fbfc5);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:QuietAtriumBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .sunbeam{transition:transform calc(1.4s / var(--fg-rate,1));transform-origin:0 298px}
&[data-alt=true] .sunbeam{transform:skewX(56deg)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes QuietAtriumBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-quietatrium *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
