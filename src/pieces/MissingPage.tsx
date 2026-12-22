import { Search } from "lucide-react"

export default function MissingPage({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-missingpage">
      <div className="art">
        <div className="newsprint">
          <div className="mast">
            <b>The Index</b>
            <span>PAGE NOT FOUND</span>
          </div>
          <div className="print">
            <strong>404</strong>
            <span>
              Missing
              <br />
              page
            </span>
          </div>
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
.fg-missingpage{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(#7d513828 .055em,transparent .06em) 0 0/.38em .38em,#f8ebcd;color:#24211d;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .newsprint{width:26.8em}
& .mast{display:flex;align-items:center;justify-content:space-between;border-top:.29em solid;border-bottom:1px solid;padding:.45em 0}
& .mast b{font:900 1.85em var(--fg-serif, Georgia);letter-spacing:-.07em}
& .mast span{font:700 .83em var(--fg-mono, monospace);letter-spacing:.08em}
& .print{position:relative;border-bottom:1px solid;margin-bottom:1.1em}
& strong{font:900 10.2em/1.04 var(--fg-serif, Georgia);letter-spacing:-.1em}
& .print span{position:absolute;right:0;top:1.65em;font:italic bold 1.55em/.89 var(--fg-serif, Georgia);letter-spacing:-.05em;background:#c53921;color:#fff6df;border-radius:50%;padding:.73em .93em;text-align:center;transform:rotate(-12deg);animation:missingStamp calc(.58s / var(--rate)) cubic-bezier(.2,.7,.2,1.3) both}
& form{display:flex;background:#fff9e9;border:.13em solid;border-radius:.2em;overflow:hidden}
& input{flex:1;padding:.83em 1em}
& button{background:#24211d;color:#fff9e9;width:3.7em}
& button:hover{background:#c53921}
& :focus-visible{outline-offset:-4px}
}
@keyframes missingStamp{from{opacity:.08;transform:translateY(-.4em) rotate(18deg) scale(1.4)}}
@media(prefers-reduced-motion:reduce){.fg-missingpage *,.fg-missingpage *::before,.fg-missingpage *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
