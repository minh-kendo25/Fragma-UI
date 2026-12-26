import { useState, useId } from "react"
export default function CodeMonsoon({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-codemonsoon"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "rain"} x2="0" y2="1">
            <stop offset="0%" stopColor="#0a442200" />
            <stop offset="50%" stopColor="#20926a" />
            <stop offset="100%" stopColor="#baffae" />
          </linearGradient>
        </defs>
        <g fontFamily="monospace" fontSize="15" fill={"url(#" + uid + "rain)"}>
          {Array.from({ length: 30 }, (_, i) => (
            <g key={i} transform={"translate(" + i * 21 + " " + (((i * 79) % 550) - 100) + ")"}>
              <g className="column" style={{ animationDelay: -i * 0.63 + "s" }}>
                <text writingMode="vertical-rl">
                  {alt ? "0110101100001010110" : "◇∑/08+=01ABC76/∆×+3"}
                </text>
                <circle cy="301" r="3" fill="var(--a)" />
              </g>
            </g>
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Change the falling code to binary"
          title="Change the falling code to binary"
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
      <style>{`.fg-codemonsoon{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#9dff8b);color:var(--a);background:radial-gradient(ellipse at 50% 90%,#103b2e,#061414 60%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .column{animation:CodeMonsoonFall calc(7s / var(--fg-rate,1)) linear infinite}
&[data-alt=true] .column{animation-direction:reverse}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes CodeMonsoonFall{from{transform:translateY(-760px)}to{transform:translateY(500px)}}
@media(prefers-reduced-motion:reduce){.fg-codemonsoon *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
