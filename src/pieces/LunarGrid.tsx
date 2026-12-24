import { Search } from "lucide-react"

export default function LunarGrid({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-lunargrid">
      <div className="art">
        <div className="scope" aria-hidden="true">
          <i />
        </div>
        <div className="tracker">
          <small>+ &nbsp; SECTOR &nbsp; 08 / 21</small>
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
.fg-lunargrid{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:#060f18;color:#afeff3;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art{background:linear-gradient(#519eb71c 1px,transparent 1px) center/2.2em 2.2em,linear-gradient(90deg,#519eb71c 1px,transparent 1px) center/2.2em 2.2em}
& .scope{position:absolute;right:-5em;top:-1em;width:23em;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(transparent 0 2.16em,#5be2ea70 2.18em 2.22em),radial-gradient(circle at 34% 27%,#affff9 .15em,transparent .28em),radial-gradient(circle at 60% 64%,#affff9 .16em,transparent .29em)}
& i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(transparent 70%,#28e6df22 92%,#25f5ee77 99.5%,#9dffef);animation:fgSector calc(4.1s / var(--rate)) linear infinite}
& .tracker{position:relative;justify-self:start;margin-left:8%;display:grid;justify-items:start;font-family:var(--fg-mono, monospace)}
& small{letter-spacing:.14em}
& strong{font:bold 9em/1.04 var(--fg-mono, monospace);letter-spacing:-.09em;color:#fff;text-shadow:.04em .04em #0a5358}
& b{font-size:1.25em;letter-spacing:.065em}
& form{position:relative;display:flex;align-items:center;margin-top:1.1em;max-width:100%;width:19em;background:#060716a3;border:1px solid #ffffff73;padding:.22em;border-radius:3em}
& input{flex:1;width:0;padding:.5em .95em}
& input::placeholder{color:#e7e3f6}
& button{width:2.5em;height:2.5em;border-radius:50%;background:#f2eaff;color:#101022}
& button:hover{background:#a9fcfd}
& form{border-radius:.4em;background:#061623}
& button{border-radius:.25em;background:#a5fff6}
}
@keyframes fgSector{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){.fg-lunargrid *,.fg-lunargrid *::before,.fg-lunargrid *::after{animation:none!important;transition:none!important}}

.fg-lunargrid .art form{box-shadow:0 .5em 1.6em #050b1f4d;border:1px solid #9cfff1aa;background:#09152ee8;font-size:1.06em}
.fg-lunargrid .art form:focus-within{outline:2px solid #9cfff1;outline-offset:.3em}
.fg-lunargrid .art form input::placeholder{opacity:1;color:#e7f1ff}
.fg-lunargrid .art form button{min-width:28px;min-height:28px;background:#9cfff1;color:#071c27}

`}</style>
    </div>
  )
}
