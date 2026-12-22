import { House } from "lucide-react"

export default function PaperGhost({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-paperghost">
      <div className="art">
        <svg aria-hidden="true" className="confetti" viewBox="0 0 420 280" fill="#ffea8b">
          {[
            [27, 39, 1],
            [71, 112, 0.7],
            [37, 207, 1.2],
            [99, 252, 0.5],
            [368, 51, 1.15],
            [390, 171, 0.78],
            [335, 236, 1.25],
          ].map(([x, y, k]) => (
            <path
              key={x}
              transform={"translate(" + x + " " + y + ") scale(" + k + ")"}
              d="M0 -14Q2 -2 11 0Q2 2 0 14Q-2 2 -11 0Q-2 -2 0 -14"
            />
          ))}
        </svg>
        <div className="notice404">
          <svg aria-hidden="true" className="ghost" viewBox="0 0 110 90">
            <path
              d="M9 82V46C9 22 26 6 52 6S96 20 96 47L103 82Q93 72 80 82Q67 72 55 82Q43 72 31 82Q21 72 9 82Z"
              fill="#fff9ec"
              stroke="#221837"
              strokeWidth="4"
            />
            <g fill="#231735">
              <ellipse cx="37" cy="41" rx="4" ry="7" />
              <ellipse cx="68" cy="41" rx="4" ry="7" />
              <ellipse cx="52" cy="51" rx="5" ry="6" />
            </g>
            <path d="M20 51H28M77 51H85" stroke="#fa9b94" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <House />
            Take me home
          </a>
        </div>
      </div>
      <style>{`
.fg-paperghost{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 22%,#bfa1ff,#9976e6 80%);color:#221837;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .confetti{position:absolute;width:100%;height:100%;pointer-events:none}
& .notice404{position:relative;text-align:center;padding-top:3.95em}
& .ghost{position:absolute;top:0;left:calc(50% - 3.6em);width:7.2em;animation:peekGhost calc(3.6s / var(--rate)) ease-in-out infinite}
& strong{position:relative;display:block;font:900 10.1em/.88 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.09em;padding-right:.08em;color:#fff9ec;-webkit-text-stroke:.03em #221837;paint-order:stroke fill;text-shadow:0 .047em #221837}
& b{display:block;font-size:1.58em;font-weight:790;letter-spacing:-.05em;margin:.45em 0 .65em}
& a{background:#ffea8b;border:.15em solid;border-radius:3em;padding:.66em 1.26em;font-weight:720;box-shadow:0 .26em #221837}
& a:hover{background:#fff5bf}
}
@keyframes peekGhost{0%,40%,100%{transform:translateY(.12em)}60%,84%{transform:translate(-.44em,-.68em) rotate(-10deg)}}
@media(prefers-reduced-motion:reduce){.fg-paperghost *,.fg-paperghost *::before,.fg-paperghost *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
