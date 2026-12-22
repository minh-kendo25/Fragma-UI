import { House } from "lucide-react"

export default function WrongTurn({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-wrongturn">
      <div className="art">
        <div className="map" aria-hidden="true">
          <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice">
            <path
              fill="#c0dca1"
              d="M0 0H178L153 46 50 80 0 72ZM400 224L280 161 242 233 270 280H400Z"
            />
            <path
              stroke="#8bc8dd"
              strokeWidth="31"
              fill="none"
              d="M265 -35Q221 41 273 87T287 169 325 312"
            />
            <g fill="none" stroke="#fffdf1" strokeWidth="9">
              <path d="M-15 90L212 38 411 97M122 -20L199 302M300 -10L231 245M415 110L-5 207M420 238L5 154M0 275L392 162" />
              <path d="M288 110L392 137M360 0L294 280M202 -10L262 213M25 3L78 292M290 130L232 278M385 52L172 12" />
            </g>
            <path
              fill="none"
              stroke="#eab668"
              strokeWidth="7"
              d="M199 303L146 83 404 13M1 126L257 202 417 155"
            />
            <path
              className="route"
              d="M176 256L244 239 253 204 322 183 335 124"
              fill="none"
              stroke="#1a5556"
              strokeDasharray="6 6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <g className="pin">
              <path
                d="M335 127Q294 91 294 67A41 41 0 1 1 376 67Q376 91 335 127"
                fill="#ed4624"
                stroke="#fffdf1"
                strokeWidth="4"
              />
              <circle cx="335" cy="66" r="15" fill="#fff9d7" />
            </g>
          </svg>
        </div>
        <div className="ticket">
          <span>ROUTE ERROR</span>
          <strong>404</strong>
          <b>Page not found</b>
          <p>This route ends here.</p>
          <a href={homeHref}>
            <House />
            Go home
          </a>
        </div>
      </div>
      <style>{`
.fg-wrongturn{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#ebe8d8;color:#0c4039;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .map,& .map svg{position:absolute;inset:0;width:100%;height:100%}
& .map{background:repeating-linear-gradient(73deg,transparent 0 2.2em,#fff7 2.2em 2.45em),repeating-linear-gradient(-17deg,transparent 0 1.25em,#fffa 1.25em 1.45em)}
& .route{animation:wrongRoute calc(2s / var(--rate)) linear infinite}
& .pin{filter:drop-shadow(0 6px 4px #52230945)}
& .ticket{position:relative;justify-self:start;margin-left:1.7em;background:#fffdf2;padding:1.16em 1.4em 1.3em;border-radius:.55em;box-shadow:0 .6em 1.2em #38533a35;transform:rotate(-3deg);border-top:.38em solid #10453d}
& span{letter-spacing:.15em;font:750 .84em var(--fg-mono, monospace)}
& strong{display:block;font-size:8.5em;line-height:1;letter-spacing:-.09em;color:#d84522}
& b{font-size:1.52em;letter-spacing:-.06em}
& p{font:inherit;letter-spacing:inherit;color:#30514a;font-size:.96em;margin:.2em 0 1.15em}
& a{background:#0c4039;color:#fffbea;border-radius:.45em;padding:.72em 1.25em;font-weight:640}
& a:hover{background:#216457}
}
@keyframes wrongRoute{to{stroke-dashoffset:-36}}
@media(prefers-reduced-motion:reduce){.fg-wrongturn *,.fg-wrongturn *::before,.fg-wrongturn *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
