import { Search } from "lucide-react"

export default function TangledLights({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-tangledlights">
      <div className="art">
        <svg className="string" viewBox="0 0 320 58" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0Q160 65 320 0" stroke="#615678" strokeWidth="2" fill="none" />
          {Array.from({ length: 11 }, (_, i) => {
            const t = (i + 1) / 12
            return (
              <g
                key={i}
                transform={
                  "translate(" + 320 * t + " " + 130 * t * (1 - t) + ") rotate(" + (i - 5) * 5 + ")"
                }
              >
                <rect x="-3" y="-1" width="6" height="7" fill="#877c93" />
                <ellipse
                  cy="11"
                  rx="4"
                  ry="7"
                  fill="currentColor"
                  style={{
                    color: ["#ff536d", "#fadc74", "#67eee1", "#a28cff"][i % 4],
                    animationDelay: -i * 0.42 + "s",
                  }}
                />
              </g>
            )
          })}
        </svg>
        <div className="neon">
          <strong>404</strong>
          <b>Page not found</b>
          <form
            action={searchPath}
            role="search"
            onSubmit={(e) => {
              const q = String(new FormData(e.currentTarget).get("q") ?? "").trim()
              if (!q || onSearch) e.preventDefault()
              if (q) onSearch?.(q)
            }}
          >
            <input
              type="search"
              name="q"
              aria-label="Search site"
              placeholder="Search the site"
              required
              pattern=".*\S.*"
            />
            <button type="submit" aria-label="Submit search">
              <Search />
            </button>
          </form>
        </div>
      </div>
      <style>{`
.fg-tangledlights{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#100d28;color:#fff7d8;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .string{position:absolute;inset:0 0 auto;width:100%;height:24%}
& ellipse{filter:drop-shadow(0 0 5px currentColor);animation:fgBulbs calc(2s / var(--rate)) ease-in-out infinite alternate}
& .neon{display:grid;justify-items:center;margin-top:3.7em}
& strong{font:830 9.7em/1 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.055em;padding-right:.055em;color:#24132d;-webkit-text-stroke:.024em #ffedef;text-shadow:0 0 .045em #fe828d,0 0 .18em #ff316d}
& b{font-size:1.25em}
& form{display:flex;width:20em;align-items:center;border:1px solid #c7adea88;border-radius:2em;background:#312645;margin-top:1.25em;padding:.27em}
& input{padding:0 .8em;flex:1}
& input::placeholder{color:#d8cce5}
& button{background:#ffde80;color:#22132c;border-radius:50%;width:2.55em;height:2.55em}
& button:hover{background:white}
}
@keyframes fgBulbs{to{opacity:.44}}
@media(prefers-reduced-motion:reduce){.fg-tangledlights *,.fg-tangledlights *::before,.fg-tangledlights *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
