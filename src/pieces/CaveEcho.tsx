import { ArrowLeft } from "lucide-react"

export default function CaveEcho({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-caveecho">
      <div className="art">
        <svg viewBox="0 0 180 222" aria-hidden="true">
          <g transform="rotate(-16 94 122)" fill="#441810" stroke="#441810" strokeLinecap="round">
            <path d="M77 214L70 168 Q36 151 20 97 Q24 85 35 96 L59 120 L55 49 Q57 35 68 44 L80 97 L79 20 Q84 6 94 18 L100 95 L111 29 Q122 16 126 33 L120 101 L141 59 Q156 52 154 71 L138 140 Q133 161 115 175 L116 214Z" />
            <path
              d="M84 128q9 -16 20 0t-14 15t-12 -30t38 11"
              fill="none"
              stroke="#ef9c52"
              strokeWidth="4"
            />
          </g>
          {Array.from({ length: 31 }, (_, i) => (
            <circle
              key={i}
              r={1 + (i % 3)}
              cx={(i * 43) % 175}
              cy={(i * 67) % 222}
              fill="#ffd88d"
              opacity=".52"
            />
          ))}
        </svg>
        <div className="etch">
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-caveecho{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 30% 80%,#b95021,#492419 50%,#1c1311 95%);color:#ffdfa5;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(121deg,#110a0917 0 1px,transparent 1px 4px),radial-gradient(ellipse at 23% 56%,#ffb354,transparent 51%);animation:fgTorch calc(2.1s / var(--rate)) ease-in-out infinite alternate}
& .art>svg{position:absolute;width:41%;left:2%;height:89%;filter:drop-shadow(0 0 .35em #ffc475)}
& .etch{position:absolute;right:6%;display:grid;justify-items:center;gap:.7em}
& strong{font:900 8.9em/.95 var(--fg-serif, Georgia,serif);letter-spacing:-.08em;transform:skew(-7deg) rotate(-3deg);text-shadow:.026em .045em #892e19}
& b{font:700 1.22em var(--fg-serif, Georgia,serif);letter-spacing:.06em}
& a{margin-top:.55em;padding:.55em 1em;border:1px solid;border-radius:.1em}
& a:hover{color:white}
}
@keyframes fgTorch{0%,57%,93%{opacity:.74}43%,70%,100%{opacity:.95}}
@media(prefers-reduced-motion:reduce){.fg-caveecho *,.fg-caveecho *::before,.fg-caveecho *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
