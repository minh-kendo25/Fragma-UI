import { Search, Plane } from "lucide-react"

export default function GateClosed({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-gateclosed">
      <div className="art">
        <div className="ticket404">
          <div className="boarding">
            <Plane />
            Boarding pass<span>ONE WAY</span>
          </div>
          <div className="destination">
            <strong>404</strong>
            <div className="stub">
              <b>Page not found</b>
              <i aria-hidden="true" />
            </div>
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
.fg-gateclosed{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:repeating-linear-gradient(-42deg,#fffae618 0 .1em,transparent .1em 1.2em),#ff6a32;color:#101f3c;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .ticket404{width:27.5em;position:relative;border-radius:1.15em;background:#fff9e7;overflow:hidden;box-shadow:0 1em 2em #6c210844}
& .boarding{background:#102344;color:#fff7df;padding:.93em 1.45em;display:flex;align-items:center;gap:.75em;font-weight:720}
& .boarding span{font:600 .83em var(--fg-mono, monospace);letter-spacing:.12em;margin-left:auto}
& .boarding svg{animation:gateFly calc(5s / var(--rate)) ease-in-out infinite}
& .destination{display:flex;align-items:center;text-align:left;gap:1.3em;padding:.75em 1.15em;border-bottom:.12em dashed #9b9382}
& strong{font-weight:870;font-size:8.15em;line-height:1.02;letter-spacing:-.095em}
& .stub{flex:1;display:grid;gap:.75em}
& b{font-size:1.48em;line-height:1.04;letter-spacing:-.055em}
& i{height:1.8em;background:repeating-linear-gradient(90deg,#152342 0 .09em,transparent .09em .21em,#152342 .21em .43em,transparent .43em .55em,#152342 .55em .63em,transparent .63em .88em)}
& form{display:flex;margin:1.1em 1.45em;gap:.5em}
& input{background:#f2e9cf;padding:0 .95em;border-radius:.48em;flex:1}
& input::placeholder{color:#4a5362}
& button{background:#102344;color:white;padding:.85em 1.25em;border-radius:.48em}
& button:hover{background:#854121}
& button:focus-visible{outline-color:#102344}
}
@keyframes gateFly{0%,70%,100%{transform:rotate(45deg)}80%{transform:translate(1.3em,-.35em) rotate(22deg);opacity:0}81%{transform:translate(-1.3em,.3em) rotate(22deg);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-gateclosed *,.fg-gateclosed *::before,.fg-gateclosed *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
