import { ArrowLeft } from "lucide-react"

const defaultLabels = { message: "Page not found", back: "Back home" }

export default function VoidWake({
  homeHref = "/",
  labels = defaultLabels,
}: { homeHref?: string; labels?: typeof defaultLabels } = {}) {
  return (
    <div className="fg-voidwake">
      <div className="art">
        <div className="singularity" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="lost">
          <strong>404</strong>
          <b>{labels.message}</b>
          <a href={homeHref}>
            <ArrowLeft />
            {labels.back}
          </a>
        </div>
      </div>
      <style>{`
.fg-voidwake{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 46%,#78200f,#240a0b 35%,#07050a 76%);color:#fff5e1;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,#fff9 .046em,transparent .09em) .25em 0/4.7em 3.2em,radial-gradient(circle,#fff6 .026em,transparent .075em) 2em 1.7em/3.1em 4.9em,radial-gradient(circle,#fff7 .028em,transparent .09em) 1em 4em/6.3em 7.1em}
& .singularity{position:absolute;top:42%;left:50%;width:14em;aspect-ratio:1;transform:translate(-50%,-50%) rotate(-14deg);background:#07050a;box-shadow:0 0 .13em white,0 0 .6em #ffcb73,0 0 2.2em #ff5e07,inset 0 0 .8em #ff5e07;border-radius:50%}
& i{position:absolute;width:245%;height:43%;top:34%;left:-72.5%;border:.14em solid #ffdfa2;border-radius:50%;box-shadow:0 0 .8em #ff6116,inset 0 .13em 1.1em #ff6216;clip-path:inset(48% 0 0);animation:fgGravity calc(4.1s / var(--rate)) ease-in-out infinite alternate}
& i+i{clip-path:polygon(0 0,29% 0,29% 50%,71% 50%,71% 0,100% 0,100% 100%,0 100%);animation-delay:-2s;opacity:.72}
& .lost{position:relative;text-align:center;display:grid;justify-items:center;gap:.8em;transform:translateY(1.7em)}
& strong{font:830 8.9em/1.1 var(--fg-sans, "Inter Variable",sans-serif);letter-spacing:-.09em;padding-right:.09em;text-shadow:0 .035em .1em #060409}
& b{margin-top:.96em;text-transform:uppercase;letter-spacing:.23em;font-size:.87em}
& a{padding:.58em 1.1em;border:1px solid #ff9a55;color:#ffce9d;border-radius:3em}
& a:hover{background:#742302}
}
@keyframes fgGravity{to{transform:scale(.88,1.16)}}
@media(prefers-reduced-motion:reduce){.fg-voidwake *,.fg-voidwake *::before,.fg-voidwake *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
