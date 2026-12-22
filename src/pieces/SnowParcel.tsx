import { ArrowLeft } from "lucide-react"

export default function SnowParcel({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-snowparcel">
      <div className="art">
        <div className="gift" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="tag">
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-snowparcel{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#f5b7bd;color:#7b162a;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art{background:radial-gradient(circle,#ffdfdc .135em,transparent .15em) 0 0/1.55em 1.55em}
& .gift{position:absolute;inset:0;background:linear-gradient(90deg,transparent 69%,#ad0e33 69%,#ea2147 73%,#bc0b34 79%,transparent 79%),linear-gradient(transparent 26%,#eb2742 26%,#bf0a32 41%,transparent 41%)}
& i{position:absolute;width:6em;height:3.8em;top:33%;left:74%;background:linear-gradient(#8c0029,#f32e50);border:.85em solid #d81439;border-radius:80% 40% 70% 30%;transform-origin:left center;transform:translateY(-50%) rotate(-37deg);box-shadow:0 .28em .35em #84082866}
& i+i{transform:translateY(-50%) rotate(217deg)}
& .gift:after{content:"";position:absolute;top:33%;left:74%;width:3.6em;height:3em;border-radius:30%;background:linear-gradient(90deg,#a2092c,#ff4961,#aa042d);transform:translate(-50%,-50%)}
& .tag{position:absolute;left:9%;top:18%;width:17em;max-width:55%;height:15em;background:#fff9e7;display:grid;align-content:center;justify-items:center;border-radius:1.5em;box-shadow:0 .65em .85em #8e0d3345;transform-origin:90% 12%;transform:rotate(-8deg);animation:fgGiftTag calc(.8s / var(--rate)) ease-out}
& .tag:after{content:"";position:absolute;width:.9em;height:.9em;top:.95em;right:.95em;border-radius:50%;background:#9e1431;border:.24em solid #f5be58}
& strong{font:900 7.65em/1 var(--fg-serif, Georgia,serif);letter-spacing:-.09em;padding-right:.09em}
& b{font-size:1.18em}
& a{margin-top:1em;border-radius:2em;background:#981334;color:#fff;padding:.58em 1.05em;font-weight:720}
& a:hover{background:#631128}
}
@keyframes fgGiftTag{0%{transform:rotate(3deg)}65%{transform:rotate(-13deg)}}
@media(prefers-reduced-motion:reduce){.fg-snowparcel *,.fg-snowparcel *::before,.fg-snowparcel *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
