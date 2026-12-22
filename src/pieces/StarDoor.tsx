import { ArrowLeft } from "lucide-react"

const defaultLabels = { message: "Page not found", back: "Back home", scene: "BEYOND THE VEIL" }

export default function StarDoor({
  homeHref = "/",
  labels = defaultLabels,
}: { homeHref?: string; labels?: typeof defaultLabels } = {}) {
  return (
    <div className="fg-stardoor">
      <div className="art">
        <div className="door" aria-hidden="true">
          <i />
          <i />
          <i />
          <u />
        </div>
        <div className="passage">
          <small>{labels.scene}</small>
          <strong>404</strong>
          <b>{labels.message}</b>
          <a href={homeHref}>
            <ArrowLeft />
            {labels.back}
          </a>
        </div>
      </div>
      <style>{`
.fg-stardoor{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(#0d0826,#4c226e 59%,#e289ac 73%,#140b26 74%);color:#fff5ff;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,#fff9 .046em,transparent .09em) .25em 0/4.7em 3.2em,radial-gradient(circle,#fff6 .026em,transparent .075em) 2em 1.7em/3.1em 4.9em,radial-gradient(circle,#fff7 .028em,transparent .09em) 1em 4em/6.3em 7.1em}
& .door{position:absolute;bottom:26%;right:12%;width:10em;height:14em;border-radius:6em 6em 0 0;background:linear-gradient(#350769,#c381ed 58%,#ffefbd);box-shadow:0 0 .32em white,0 0 2em .22em #ff95ff80}
& .door:after{position:absolute;content:"";inset:100% -48% -52%;background:linear-gradient(#ffb6ec66,transparent);clip-path:polygon(25% 0,75% 0,100% 100%,0 100%)}
& .door i{position:absolute;inset:0;border-radius:inherit;border:.09em solid #fffffb;transform-origin:center bottom;animation:fgDoor calc(4.5s / var(--rate)) ease-out infinite}
& .door i+i{animation-delay:calc(-1.5s / var(--rate))}& .door i+i+i{animation-delay:calc(-3s / var(--rate))}
& u{position:absolute;width:.72em;height:2.2em;background:#1d0f33;bottom:0;left:47%;border-radius:50% 50% 0 0}
& u:after{content:"";position:absolute;left:.05em;width:.62em;height:.7em;top:-.6em;background:#1d0f33;border-radius:50%}
& .passage{position:absolute;left:7%;bottom:15%;display:grid;justify-items:start}
& small{letter-spacing:.16em;font-size:.72em}
& strong{font:600 8.3em/1.08 var(--fg-serif, Georgia,serif);letter-spacing:-.08em}
& b{font:italic bold 1.45em var(--fg-serif, Georgia,serif);text-shadow:0 .12em .25em #280435}
& b:lang(vi),& b:lang(ko),& b:lang(ja){max-width:47cqw;font:680 1.12em/1.4 var(--fg-sans,system-ui,sans-serif);text-wrap:balance;word-break:keep-all}
& a{background:#fff2f7;color:#321843;border-radius:3em;padding:.7em 1.25em;margin-top:1.7em}
& a:hover{background:#ffc0dc}
@container (aspect-ratio < 1/1){& .passage{top:8%;bottom:auto}& .door{right:7%;font-size:.88em}}
}
@keyframes fgDoor{0%{transform:scale(.6);opacity:0}40%{opacity:.91}100%{transform:scale(1.36);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-stardoor *,.fg-stardoor *::before,.fg-stardoor *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
