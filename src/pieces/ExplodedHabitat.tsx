import { useState, useId } from "react"
export default function ExplodedHabitat({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-explodedhabitat"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={uid + "grid"} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M0 25V0H25" fill="none" stroke="currentColor" opacity=".19" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "grid)"} />
        <g stroke="#263f48" strokeWidth="2" strokeLinejoin="round">
          <path fill="#c1c6b3" d="M105 284L300 195L495 284L300 376Z" />
          <path d="M166 255V302M300 140V366M434 255V302" strokeDasharray="3 8" />
          <g className="house">
            <path fill="#fff6dd" d="M166 201L300 260L434 201V286L300 345L166 286Z" />
            <path fill="#446372" d="M300 260L434 201V286L300 345Z" />
            <path d="M208 305V248L252 267V324M336 273L407 242V270L336 301Z" fill="#b2deea" />
          </g>
          <g className="roof">
            <path d="M145 200L300 124L455 200L300 273Z" fill="var(--a)" />
            <path d="M145 200L224 103L300 273Z" fill="#fbcca5" />
            <path d="M224 103L374 32L455 200L300 273Z" fill="#ed673d" />
          </g>
        </g>
        <path d="M40 285H570" className="trace" stroke="#262e38" />
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Separate the roof, walls and foundation"
          title="Separate the roof, walls and foundation"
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
      <style>{`.fg-explodedhabitat{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#f25c32);color:var(--a);background:linear-gradient(130deg,#efe7dc,#fdfbf5);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:ExplodedHabitatTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .roof,& .house{transition:transform calc(.96s / var(--fg-rate,1))}
&[data-alt=true] .roof{transform:translate(-62px,-22px)}
&[data-alt=true] .house{transform:translate(50px,-47px)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes ExplodedHabitatTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-explodedhabitat *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
