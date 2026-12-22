import { ArrowLeft } from "lucide-react"

export default function DeadAir({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-deadair">
      <div className="art">
        <div className="broadcast">
          <div className="testcard" aria-hidden="true" />
          <div className="channel">
            <strong>404</strong>
            <b>Page not found</b>
          </div>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-deadair{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#101112;color:#fbffee;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .broadcast{width:100%;height:100%;display:grid;justify-items:center;align-content:center;gap:1.12em;isolation:isolate}
& .testcard{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#efe8cf 14.28%,#ffde24 14.28% 28.56%,#30edd8 28.56% 42.84%,#53ce4b 42.84% 57.12%,#ee4eac 57.12% 71.4%,#ed4830 71.4% 85.68%,#174ea7 85.68%)}
& .testcard:after{content:"";position:absolute;inset:74% 0 0;background:linear-gradient(90deg,#183765 20%,#f8f1dd 20% 40%,#20232f 40% 60%,#080808 60% 80%,#68388f 80%)}
& .broadcast:before{content:"";position:absolute;z-index:1;pointer-events:none;inset:0;background:repeating-linear-gradient(#10101a1a 0 1px,transparent 1px 4px),radial-gradient(ellipse,transparent 53%,#03031757)}
& .broadcast:after{content:"";position:absolute;inset:0 0 auto;height:16%;background:linear-gradient(transparent,#ffffff32,transparent);animation:deadAirSweep calc(5s / var(--rate)) linear infinite;pointer-events:none}
& .channel{padding:.2em 1.55em 1.15em;text-align:center;background:#121119;box-shadow:.3em .3em #1115}
& strong{display:block;font:900 11em/.98 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.085em;padding-right:.08em;text-shadow:.026em 0 #ea3449,-.025em 0 #1cf6ff}
& b{font:650 1.05em/1.5 var(--fg-mono, Consolas,monospace);letter-spacing:.15em;text-transform:uppercase}
& a{color:#13131c;background:#fffdf2;padding:.75em 1.2em;font-weight:720;box-shadow:.19em .19em #130e20}
& a:hover{background:#ffef69}
}
@keyframes deadAirSweep{from{transform:translateY(-100%)}to{transform:translateY(630%)}}
@media(prefers-reduced-motion:reduce){.fg-deadair *,.fg-deadair *::before,.fg-deadair *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
