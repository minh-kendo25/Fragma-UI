import { ArrowLeft } from "lucide-react"

export default function IceAge({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-iceage">
      <div className="art">
        <div className="ice">
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
        <svg className="tundra" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#89b2c6" d="M0 140L76 68L140 125L196 88L240 131L352 63L400 99V200H0Z" />
          <path fill="#effaff" d="M0 153Q80 123 174 148T400 141V200H0Z" />
          <g className="mammoth">
            <path
              fill="#694132"
              d="M232 80 Q237 26 296 41Q336 21 346 64 L350 119 Q373 152 378 93 L385 96 Q377 168 338 139L324 104L321 151H298L287 112L263 115L256 151H234Z"
            />
            <path d="M302 55 Q288 38 279 61T302 94 Q319 90 302 55" fill="#986149" />
            <path d="M327 92 Q383 140 388 64 Q398 148 321 106Z" fill="#fff7d8" />
            <circle cx="330" cy="75" r="3" fill="#241b21" />
          </g>
          <path fill="#cae1ed" d="M0 180L400 147V200H0Z" />
        </svg>
      </div>
      <style>{`
.fg-iceage{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(175deg,#96c7ce,#e6f4eb 74%,#a5c5d7);color:#133345;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .ice{position:absolute;left:7%;top:11%;display:grid;justify-items:start;z-index:1}
& .tundra{position:absolute;width:100%;height:74%;bottom:0}
& strong{font:1000 8.6em/.98 var(--fg-sans, system-ui,sans-serif);letter-spacing:-.1em}
& b{font-weight:770;font-size:1.25em}
& a{background:#173748;color:white;border-radius:.6em;margin-top:.9em;padding:.75em 1em}
& a:hover{background:#375f72}
& .mammoth{animation:fgTusk calc(3s / var(--rate)) ease-in-out infinite alternate}
& .art:after{content:"";position:absolute;inset:-4em 0 0;pointer-events:none;background:radial-gradient(circle,#fff9 .09em,transparent .12em) 0 0/3.2em 4em;animation:fgTundra calc(5s / var(--rate)) linear infinite}
@container (aspect-ratio < 1/1){& .tundra{height:58cqw}& .ice{font-size:1.3em}}
}
@keyframes fgTusk{to{transform:translate(-6px,3px)}}@keyframes fgTundra{to{transform:translateY(4em)}}
@media(prefers-reduced-motion:reduce){.fg-iceage *,.fg-iceage *::before,.fg-iceage *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
