import { Search } from "lucide-react"

export default function FossilFile({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-fossilfile">
      <div className="art">
        <div className="museum">
          <span>PALEO ARCHIVE &nbsp; / &nbsp; № 04</span>
          <div className="specimen">
            <strong>404</strong>
            <svg viewBox="-75 -75 150 150" aria-hidden="true" fill="none" stroke="currentColor">
              {Array.from({ length: 67 }, (_, i) => {
                const t = i * 0.231,
                  r = 2 + i * 0.79
                return (
                  <path
                    key={i}
                    transform={"rotate(" + (t * 180) / Math.PI + ")"}
                    d={
                      "M" + r + " -1q" + r * 0.26 + " " + r * 0.21 + " " + r * 0.35 + " " + r * 0.04
                    }
                    strokeWidth={0.7 + r * 0.037}
                  />
                )
              })}
              <circle r="72" strokeDasharray="1 4" />
            </svg>
          </div>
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
.fg-fossilfile{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#e9debe;color:#24382e;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art{background:repeating-linear-gradient(90deg,#2945330a 0 1px,transparent 1px 1.6em),repeating-linear-gradient(#2945330a 0 1px,transparent 1px 1.6em)}
& .museum{width:27em;border-block:2px solid;padding:1em 0;position:relative}
& span{font:700 .8em var(--fg-mono, monospace);letter-spacing:.14em}
& .specimen{display:flex;justify-content:space-between;align-items:center}
& .specimen svg{width:10em;color:#a14723;animation:fgExcavate calc(1.5s / var(--rate)) ease-out}
& strong{font:800 9em/1 var(--fg-serif, Georgia,serif);letter-spacing:-.09em}
& b{font:italic 1.5em var(--fg-serif, Georgia,serif)}
& form{margin-top:1em;background:#fffae7;display:flex;border:1px solid}
& input{flex:1;padding:.8em}
& button{background:#24382e;color:#fff8de;padding:0 1.1em}
& button:hover{background:#a14723}
}
@keyframes fgExcavate{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){.fg-fossilfile *,.fg-fossilfile *::before,.fg-fossilfile *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
