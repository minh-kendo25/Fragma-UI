import { useState, useId } from "react"
export default function SpanStudy({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-spanstudy"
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
        <g fill="none" stroke="currentColor">
          <path
            d="M0 292H600M0 304H600M92 400L105 53H117L130 400M470 400L483 53H495L508 400"
            strokeWidth="3"
          />
          <path d="M0 232L111 60Q300 420 489 60L600 232" strokeWidth="3" />
          {Array.from({ length: 25 }, (_, i) => (
            <path
              key={i}
              className="cable"
              d={"M" + (111 + 15.75 * i) + " " + (60 + 1.25 * i * (24 - i)) + "V292"}
              style={{ transitionDelay: i * 0.025 + "s" }}
            />
          ))}
          <path className="trace" strokeWidth="5" stroke="white" d="M0 299H600" />
          <path strokeDasharray="4 5" d="M0 38H600M0 340H600M111 0V400M489 0V400" />
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Light up the bridge cables"
          title="Light up the bridge cables"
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
      <style>{`.fg-spanstudy{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#83e7ef);color:var(--a);background:linear-gradient(150deg,#103c66,#072044);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:SpanStudyTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .cable{transition:stroke-width calc(.35s / var(--fg-rate,1))}
&[data-alt=true] .cable{stroke:white;stroke-width:3}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes SpanStudyTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-spanstudy *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
