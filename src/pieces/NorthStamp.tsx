import { ArrowLeft, TreePine } from "lucide-react"

export default function NorthStamp({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-northstamp">
      <div className="art">
        <div className="mail">
          <div className="mark">
            <TreePine />
            25
          </div>
          <small>NORTH POLE POST</small>
          <strong>404</strong>
          <b>Page not found</b>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
      </div>
      <style>{`
.fg-northstamp{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#17544d;color:#143738;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .mail{position:relative;width:27em;padding:1.55em 2em 1.4em;display:grid;justify-items:start;background:linear-gradient(#fff7df,#fff7df) padding-box,repeating-linear-gradient(135deg,#c53732 0 1em,#fff7df 1em 2em,#235669 2em 3em,#fff7df 3em 4em) border-box;border:.59em solid transparent;transform:rotate(-4deg);box-shadow:0 .7em 1.4em #062e33aa}
& small{letter-spacing:.18em;font-weight:830;font-size:.82em}
& .mark{position:absolute;top:1.5em;right:1.5em;background:#c63432;padding:.6em;display:grid;place-items:center;color:#fff6d9;outline:.22em dotted #c63432;animation:fgPostal calc(.54s / var(--rate)) ease-out}
& .mark svg.lucide{width:2.4em;height:2.4em}
& strong{font:900 9.1em/.95 var(--fg-serif, Georgia,serif);letter-spacing:-.07em;color:#c63432}
& b{font:italic bold 1.55em var(--fg-serif, Georgia,serif)}
& a{position:absolute;bottom:1.55em;right:1.5em;border-bottom:.12em solid;padding:.48em .1em;font-size:.97em;font-weight:bold}
& a:hover{color:#c63432}
}
@keyframes fgPostal{from{transform:scale(1.6) rotate(18deg);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-northstamp *,.fg-northstamp *::before,.fg-northstamp *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
