import { ArrowLeft } from "lucide-react"

export default function FirTrail({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-firtrail">
      <div className="art">
        <div className="forest" aria-hidden="true">
          <i />
          {Array.from({ length: 17 }, (_, i) => (
            <span
              key={i}
              style={{
                left: i * 6.6 - 7 + "%",
                height: (i % 2 ? 15 : 24) + Math.abs(i - 8) * 4 + "%",
                background: i % 2 ? "#0a403d" : "#092f36",
              }}
            />
          ))}
        </div>
        <div className="night">
          <small>✦</small>
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-firtrail{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(#05223b,#116465 68%,#9ee6c8);color:#fffee8;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .forest{position:absolute;inset:0;overflow:hidden}
& .forest:before,& .forest:after{content:"";position:absolute;inset:-6em 0 0;background:radial-gradient(circle,#fff9 .09em,transparent .13em) 0 0/3em 4em,radial-gradient(circle,#fffa .045em,transparent .09em) 1em 1em/2em 2em;animation:fgPineSnow calc(6s / var(--rate)) linear infinite}
& .forest:after{left:2.34em;opacity:.48;animation-duration:calc(10s / var(--rate))}
& .forest i{position:absolute;top:10%;right:10%;width:4em;aspect-ratio:1;border-radius:50%;background:#ffe9b2;box-shadow:0 0 3.3em #fbe19c88}
& .forest span{position:absolute;bottom:-9%;width:10%;clip-path:polygon(50% 0,79% 38%,65% 35%,93% 67%,74% 63%,100% 100%,0 100%,26% 63%,7% 67%,35% 35%,21% 38%)}
& .night{position:relative;text-align:center;display:grid;justify-items:center}
& small{font-size:2.3em;color:#ffe081;line-height:1;text-shadow:0 0 .7em #ffe081}
& strong{font:850 10.7em/1 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.08em;padding-right:.08em;text-shadow:0 .05em #063737}
& b{font-size:1.32em}
& a{margin-top:1.25em;background:#ffdf89;color:#053635;border-radius:2em;padding:.7em 1.3em;font-weight:740}
& a:hover{background:white}
}
@keyframes fgPineSnow{to{transform:translateY(4em)}}
@media(prefers-reduced-motion:reduce){.fg-firtrail *,.fg-firtrail *::before,.fg-firtrail *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
