import { useState, useId } from "react"
export default function RibbedVault({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-ribbedvault"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "vault"} x2="0" y2="1">
            <stop offset="0%" stopColor="#fff3c2" />
            <stop offset="50%" stopColor="#ae6746" />
            <stop offset="100%" stopColor="#49342d" />
          </linearGradient>
        </defs>
        <g className="hall">
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M38 438V188A262 258 0 0 1 562 188V438"
              transform={"translate(300 264) scale(" + Math.pow(0.82, i) + ") translate(-300 -264)"}
              fill="none"
              stroke={"url(#" + uid + "vault)"}
              strokeWidth="32"
            />
          ))}
          <path d="M265 310V256A35 43 0 0 1 335 256V310Z" fill="var(--a)" />
          <path d="M265 310L141 410H453L335 310Z" fill="#ffedc275" />
        </g>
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
          aria-label="Move the vanishing point of the vaulted hall"
          title="Move the vanishing point of the vaulted hall"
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
      <style>{`.fg-ribbedvault{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#f8d8ae);color:var(--a);background:linear-gradient(#38281f,#ca9270 68%,#f5cc93);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:RibbedVaultBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .hall{transition:transform calc(1.3s / var(--fg-rate,1));transform-origin:300px 270px}
&[data-alt=true] .hall{transform:skewX(-14deg) scale(1.22)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes RibbedVaultBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-ribbedvault *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
