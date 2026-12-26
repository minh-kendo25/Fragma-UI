import { useState } from "react"
export default function PetalMemo({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-petalmemo"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="176" cy="158" r="107" fill="var(--a)" />
        <path
          d="M600 9Q491 26 389 113T220 142M501 56L417 42M357 130L298 187"
          stroke="#714251"
          fill="none"
          strokeWidth="6"
        />
        {Array.from({ length: 24 }, (_, i) => (
          <g
            key={i}
            transform={
              "translate(" + (238 + i * 15) + " " + (134 - 5 * i + Math.sin(i * 2.2) * 28) + ")"
            }
          >
            <path
              d="M-10 0Q-18 -17 0 -9Q16 -22 11 -2Q23 15 4 10Q-10 27 -9 10Q-28 8 -10 0"
              fill={i % 2 ? "#f78fa9" : "#ffb2ca"}
            />
            <circle r="4" fill="#bc5965" />
          </g>
        ))}
        <g className="gust">
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i} transform={"translate(" + ((i * 87) % 630) + " " + ((i * 97) % 420) + ")"}>
              <path
                className="petal"
                style={{ animationDelay: -i * 0.84 + "s" }}
                fill="#da637c"
                d="M0 0Q-18 7 -12 16Q3 16 0 0"
              />
            </g>
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Reverse the petal breeze"
          title="Reverse the petal breeze"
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
      <style>{`.fg-petalmemo{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#fff6ed);color:var(--a);background:linear-gradient(#f7d8dc,#fff6ed);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .petal{animation:PetalMemoFall calc(8s / var(--fg-rate,1)) ease-in-out infinite}
&[data-alt=true] .petal{animation-direction:reverse;translate:-32px 2px}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes PetalMemoFall{from{transform:translate(150px,-440px) rotate(-140deg)}to{transform:translate(-170px,410px) rotate(320deg)}}
@media(prefers-reduced-motion:reduce){.fg-petalmemo *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
