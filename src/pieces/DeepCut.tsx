import { ArrowUpRight } from "lucide-react"

export default function DeepCut({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-deepcut">
      <div className="art">
        <svg
          className="terrain"
          aria-hidden="true"
          viewBox="0 0 480 320"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {Array.from({ length: 22 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + i * 6 + " " + i * 3 + ")"}
              d="M110 -100C105 17 375 2 300 128S450 252 493 216 565 272 534 372"
              stroke={i % 5 === 0 ? "#c1f89c" : "#476258"}
              strokeWidth={i % 5 === 0 ? 1.15 : 0.8}
            />
          ))}
          <circle cx="406" cy="154" r="6" fill="#d6ff58" />
          <circle className="ping" cx="406" cy="154" r="20" stroke="#d6ff58" />
        </svg>
        <div className="copy404">
          <small>TRAIL　/　END OF ROUTE</small>
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            Go home
            <ArrowUpRight />
          </a>
        </div>
      </div>
      <style>{`
.fg-deepcut{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#0b211f;color:#f5fbe9;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .terrain{position:absolute;inset:0;width:100%;height:100%}
& .ping{transform-origin:406px 154px;animation:trailPing calc(2.4s / var(--rate)) ease-out infinite}
& .copy404{position:relative;justify-self:start;margin-left:2.65em}
& small{font:600 .83em var(--fg-mono, monospace);letter-spacing:.14em}
& strong{display:block;color:#daff6d;font-weight:850;font-size:10.6em;line-height:1.03;letter-spacing:-.1em;text-shadow:.016em .02em #0b211f}
& b{display:block;font-size:1.82em;line-height:1.1;letter-spacing:-.055em}
& a{margin-top:1.35em;padding:.68em 1.14em;border-radius:20em;border:.09em solid #efffea;font-weight:620}
& a:hover{background:#daff6d;color:#0b211f}
@container (aspect-ratio < 1){& .terrain{opacity:.48}}
}
@keyframes trailPing{from{transform:scale(.45);opacity:1}to{transform:scale(1.85);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-deepcut *,.fg-deepcut *::before,.fg-deepcut *::after{animation:none!important;transition:none!important}}

.fg-deepcut .art a{padding:.82em 1.4em;font-weight:750;background:#daff6d;color:#101323;min-height:30px;transition:transform .2s}
.fg-deepcut .art a:hover{transform:translateY(-.16em)}
.fg-deepcut .art a:focus-visible{outline:2px solid white;outline-offset:3px}
.fg-deepcut .art strong{font-size:9.6em}
`}</style>
    </div>
  )
}
