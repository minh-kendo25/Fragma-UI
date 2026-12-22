import { ArrowLeft } from "lucide-react"

const defaultLabels = { message: "Page not found", back: "Back home" }

export default function CookieCrumb({
  homeHref = "/",
  labels = defaultLabels,
}: { homeHref?: string; labels?: typeof defaultLabels } = {}) {
  return (
    <div className="fg-cookiecrumb">
      <div className="art">
        <div className="biscuit">
          <span aria-hidden="true">✳</span>
          <strong>404</strong>
          <b>{labels.message}</b>
          <a href={homeHref}>
            <ArrowLeft />
            {labels.back}
          </a>
        </div>
      </div>
      <style>{`
.fg-cookiecrumb{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:repeating-linear-gradient(45deg,#b62436 0 1.1em,#af1a2d 1.1em 2.2em);color:#fff9df;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .biscuit{display:grid;justify-items:center;align-content:center;width:25em;height:18em;border-radius:4.5em;background:radial-gradient(#80300940 .065em,transparent .09em) 0 0/.64em .64em,radial-gradient(#ca7231,#9b4119);outline:.29em dashed #fff4d8;outline-offset:-1.02em;box-shadow:inset 0 .18em .2em #ffc782,inset 0 -.28em .3em #7c2f12,0 .42em #63240d,0 1em 1em #680420a1;transform:rotate(3deg)}
& span{position:absolute;top:-.05em;font-size:2.85em;line-height:1;color:#fff2d5;background:#18815d;border-radius:50%;padding:.13em;box-shadow:0 .09em #093e2f;animation:fgCandyHop calc(2.6s / var(--rate)) ease-in-out infinite}
& strong{font:1000 9em/1 var(--fg-sans, ui-rounded,"Arial Rounded MT Bold",system-ui,sans-serif);letter-spacing:-.06em;text-shadow:0 .04em #edc194,0 .075em #66220999;padding-right:.06em}
& b{text-shadow:0 .12em #7b3616;font-size:1.2em}
& a{margin-top:.7em;background:#0a593d;padding:.58em 1.14em;border-radius:1.8em;box-shadow:0 .16em #522909;font-weight:730}
& a:hover{background:#053c2c}
}
@keyframes fgCandyHop{40%,65%{transform:rotate(30deg)}}
@media(prefers-reduced-motion:reduce){.fg-cookiecrumb *,.fg-cookiecrumb *::before,.fg-cookiecrumb *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
