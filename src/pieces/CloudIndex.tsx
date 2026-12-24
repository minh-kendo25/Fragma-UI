import { Search } from "lucide-react"

export default function CloudIndex({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-cloudindex">
      <div className="art">
        <div className="cloudVeil" aria-hidden="true" />
        <div className="window">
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
.fg-cloudindex{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(125deg,#0718264d,#07182621),url(/images/1470770841072-f978cf4d019e.webp) center/cover;color:white;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .window{width:24em;text-align:center;padding:1.2em 1.6em 1.6em;border-radius:1.7em;background:linear-gradient(130deg,#173551b5,#102c487a);backdrop-filter:blur(var(--fg-frost,16px)) saturate(130%);box-shadow:inset 0 .08em .11em #fff9,0 .85em 2.2em #06193055;border:1px solid #ffffff75}
& strong{display:block;font-weight:820;font-size:9.7em;line-height:1;letter-spacing:-.085em;padding-right:.085em;text-shadow:0 .03em .1em #07182644}
& b{display:block;font:italic 600 1.75em/1.25 var(--fg-serif, Georgia);letter-spacing:-.025em;margin:.12em 0 .7em}
& form{display:flex;border-radius:2em;background:#fff;color:#15263f;padding:.34em;align-items:center}
& input{flex:1;padding:0 .87em}
& input::placeholder{color:#4e5d68}
& button{background:#134c55;color:#fff;border-radius:50%;width:2.8em;height:2.8em}
& button:hover{background:#237584}
& button:focus-visible{outline-color:#142d30}
& .cloudVeil{position:absolute;inset:0 -40%;background:radial-gradient(ellipse at 22% 75%,#f5fdffb0,transparent 42%),radial-gradient(ellipse at 77% 31%,#dbf8ff85,transparent 45%);animation:cloudDrift calc(11s / var(--rate)) ease-in-out alternate infinite}
}
@keyframes cloudDrift{from{transform:translateX(-20%)}to{transform:translateX(19%)}}
@media(prefers-reduced-motion:reduce){.fg-cloudindex *,.fg-cloudindex *::before,.fg-cloudindex *::after{animation:none!important;transition:none!important}}

.fg-cloudindex .art form{box-shadow:0 .5em 1.6em #050b1f4d;border:1px solid #fffaa;background:#fff;font-size:1.06em}
.fg-cloudindex .art form:focus-within{outline:2px solid #fff;outline-offset:.3em}
.fg-cloudindex .art form input::placeholder{opacity:1;color:#3d4d61}
.fg-cloudindex .art form button{min-width:28px;min-height:28px;}
.fg-cloudindex .window{text-shadow:0 .1em .6em #102235,0 1px 2px #0d1935} .fg-cloudindex .cloudVeil{opacity:.48}
`}</style>
    </div>
  )
}
