import { ArrowLeft } from "lucide-react"

export default function StoneGate({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-stonegate">
      <div className="art">
        <div className="eclipse" aria-hidden="true" />
        <svg className="stones" viewBox="0 0 480 260" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#3c3742" d="M0 185L104 165L167 193L257 171L301 188L400 156L480 161V260H0Z" />
          <path
            fill="#131921"
            d="M0 219L44 217L38 114L70 101L95 113L88 216L127 212L111 60L139 44L162 51L155 208L318 208L314 65L336 53L363 70L355 215L393 216L391 112L412 102L441 110L435 220L480 216V260H0Z"
          />
          <path fill="#202635" d="M93 38L190 31L293 29L385 37L376 61L321 64L114 60L94 56Z" />
          <path fill="#9c7363" d="M151 206L151 76L162 61L155 206ZM318 206L314 64L326 80L322 206Z" />
        </svg>
        <div className="portal">
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-stonegate{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(#111a32 1%,#667692 45%,#ffb574 76%,#2b3443 90%);color:#fff6d5;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .eclipse{position:absolute;width:17em;aspect-ratio:1;border-radius:50%;background:linear-gradient(#1d2034,#472d34);box-shadow:0 0 0 .13em #fff4bc,0 0 2.8em 1.3em #ffbb65;animation:fgSolstice calc(5s / var(--rate)) ease-in-out infinite alternate}
& .stones{position:absolute;inset:0;width:100%;height:100%}
& .portal{position:relative;display:grid;justify-items:center;margin-top:1.5em;gap:.45em}
& strong{font:600 5.4em/1 var(--fg-serif, Georgia,serif);letter-spacing:-.04em}
& b{font:.95em var(--fg-serif, Georgia,serif)}
& a{font-size:.88em;padding:.5em .8em;border-bottom:1px solid}
& a:hover{color:#ffb26a}
}
@keyframes fgSolstice{to{transform:translateY(-1.6em)}}
@media(prefers-reduced-motion:reduce){.fg-stonegate *,.fg-stonegate *::before,.fg-stonegate *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
