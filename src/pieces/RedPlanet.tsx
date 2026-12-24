import { Search } from "lucide-react"

export default function RedPlanet({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-redplanet">
      <div className="art">
        <div aria-hidden="true" className="planet">
          <i />
        </div>
        <svg className="crags" aria-hidden="true" viewBox="0 0 400 140" preserveAspectRatio="none">
          <path
            fill="#913046"
            d="M0 88L55 59L81 69L137 45L202 83L245 73L290 87L351 52L400 38V140H0Z"
          />
          <path
            d="M0 51L58 107L118 96L179 113L284 107L325 83L367 94L400 61V140H0Z"
            fill="#3a1b35"
          />
          <path fill="#21122c" d="M0 98L104 124L230 139L349 107L400 103V140H0Z" />
        </svg>
        <div className="flight">
          <small>MARS &nbsp; / &nbsp; SOL 108</small>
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
.fg-redplanet{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(#190f29,#733348 49%,#ff8357 85%);color:#fff4de;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .art:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,#fff9 .046em,transparent .09em) .25em 0/4.7em 3.2em,radial-gradient(circle,#fff6 .026em,transparent .075em) 2em 1.7em/3.1em 4.9em,radial-gradient(circle,#fff7 .028em,transparent .09em) 1em 4em/6.3em 7.1em}
& .planet{position:absolute;width:13em;aspect-ratio:1;right:4%;top:8%;border-radius:50%;background:radial-gradient(circle at 20% 16%,#ffd99d,#ec7154 28%,#ad3740 49%,#471637 74%);box-shadow:0 0 2.2em #ff76685c;overflow:hidden}
& i{position:absolute;inset:-10%;background:repeating-linear-gradient(-18deg,transparent 0 .32em,#ffbe6b29 .34em .55em,transparent .68em 1.05em);animation:fgMars calc(10s / var(--rate)) ease-in-out infinite alternate}
& .crags{position:absolute;bottom:0;width:100%;height:52%}
& .flight{position:absolute;left:8%;top:13%;display:grid;justify-items:start}
& small{font:bold .83em var(--fg-mono, monospace);letter-spacing:.16em}
& strong{font:900 8.3em/1.1 var(--fg-sans, "Inter Variable",sans-serif);letter-spacing:-.08em}
& b{font-size:1.34em}
& form{position:relative;display:flex;align-items:center;margin-top:1.1em;max-width:100%;width:19em;background:#060716a3;border:1px solid #ffffff73;padding:.22em;border-radius:3em}
& input{flex:1;width:0;padding:.5em .95em}
& input::placeholder{color:#e7e3f6}
& button{width:2.5em;height:2.5em;border-radius:50%;background:#f2eaff;color:#101022}
& button:hover{background:#a9fcfd}
& form{background:#200f26e8}
@container (aspect-ratio < 1/1){& .planet{top:35%;right:0}& .flight{top:10%}}
}
@keyframes fgMars{to{transform:translateX(7%) translateY(5%)}}
@media(prefers-reduced-motion:reduce){.fg-redplanet *,.fg-redplanet *::before,.fg-redplanet *::after{animation:none!important;transition:none!important}}

.fg-redplanet .art form{box-shadow:0 .5em 1.6em #050b1f4d;border:1px solid #ffc897aa;background:#09152ee8;font-size:1.06em}
.fg-redplanet .art form:focus-within{outline:2px solid #ffc897;outline-offset:.3em}
.fg-redplanet .art form input::placeholder{opacity:1;color:#e7f1ff}
.fg-redplanet .art form button{min-width:28px;min-height:28px;background:#ffc897;color:#071c27}

`}</style>
    </div>
  )
}
