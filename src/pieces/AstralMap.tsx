import { ArrowLeft } from "lucide-react"

export default function AstralMap({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-astralmap">
      <div className="art">
        <svg
          className="chart"
          viewBox="0 0 320 210"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
        >
          <g className="dial">
            <circle cx="160" cy="105" r="134" strokeDasharray="1 5" />
            <circle cx="160" cy="105" r="128" opacity=".52" />
            <path d="M42 46L272 164M43 164L270 46" strokeDasharray="1 6" />
            <circle cx="160" cy="105" r="106" opacity=".4" />
          </g>
          <path d="M13 147L40 91L24 65L65 15 M249 18L285 64L267 141L302 173" opacity=".6" />
          {[
            [13, 147],
            [40, 91],
            [24, 65],
            [65, 15],
            [249, 18],
            [285, 64],
            [267, 141],
            [302, 173],
          ].map(([x, y]) => (
            <path
              key={x}
              transform={"translate(" + x + " " + y + ")"}
              fill="currentColor"
              d="M0 -6L1 -1L5 0L1 1L0 6L-1 1L-5 0L-1 -1Z"
            />
          ))}
        </svg>
        <div className="zodiac">
          <i aria-hidden="true" />
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-astralmap{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 105%,#174456,#11182c 56%,#101021);color:#ffde98;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,#fff9 .046em,transparent .09em) .25em 0/4.7em 3.2em,radial-gradient(circle,#fff6 .026em,transparent .075em) 2em 1.7em/3.1em 4.9em,radial-gradient(circle,#fff7 .028em,transparent .09em) 1em 4em/6.3em 7.1em}
& .chart{position:absolute;width:100%;height:100%}
& .dial{transform-origin:160px 105px;animation:fgEphemeris calc(65s / var(--rate)) linear infinite}
& .zodiac{position:relative;display:grid;justify-items:center;gap:.64em;background:radial-gradient(ellipse,#12182a 35%,transparent 72%)}
& i{width:2.35em;aspect-ratio:1;border-radius:50%;box-shadow:-.65em .3em #ffe49a;transform:rotate(-31deg)}
& strong{font:400 9.6em/.94 var(--fg-serif, Georgia,serif);letter-spacing:-.075em;padding-right:.075em}
& b{font:.89em var(--fg-serif, Georgia,serif);text-transform:uppercase;letter-spacing:.22em}
& a{font:italic 1.1em var(--fg-serif, Georgia,serif);border-bottom:1px solid #eac98773;margin-top:.5em;padding-bottom:.3em}
& a:hover{color:white}
}
@keyframes fgEphemeris{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-astralmap *,.fg-astralmap *::before,.fg-astralmap *::after{animation:none!important;transition:none!important}}

.fg-astralmap .art a{padding:.82em 1.4em;font-weight:750;background:#ffe4b3;color:#101323;min-height:30px;transition:transform .2s}
.fg-astralmap .art a:hover{transform:translateY(-.16em)}
.fg-astralmap .art a:focus-visible{outline:2px solid white;outline-offset:3px}
.fg-astralmap .art strong{font-size:9em}
`}</style>
    </div>
  )
}
