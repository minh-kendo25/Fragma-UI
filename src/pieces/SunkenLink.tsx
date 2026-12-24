import { Search } from "lucide-react"

export default function SunkenLink({
  searchPath = "/search",
  onSearch,
}: { searchPath?: string; onSearch?: (query: string) => void } = {}) {
  return (
    <div className="fg-sunkenlink">
      <div className="art">
        <div className="rays" aria-hidden="true" />
        <div className="bubbles" aria-hidden="true">
          {[8, 17, 24, 44, 57, 71, 83, 90, 94].map((x, i) => (
            <i
              key={x}
              style={{
                left: x + "%",
                top: ((i * 31) % 91) + 5 + "%",
                animationDelay: "calc(-" + i * 1.13 + "s / var(--rate))",
              }}
            />
          ))}
        </div>
        <div className="dive">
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
.fg-sunkenlink{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse 69% 117% at 43% -20%,#86fff1 0%,#0796ae 39%,#074673 77%,#021938 120%);color:white;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .rays{position:absolute;inset:-5%;background:repeating-conic-gradient(from 143deg at 42% -28%,#acfff12b 0deg,transparent 6deg 16deg);mask:linear-gradient(black,transparent 95%);animation:sunkLight calc(7s / var(--rate)) ease-in-out alternate infinite}
& .bubbles{position:absolute;inset:0;pointer-events:none}
& .bubbles i{position:absolute;width:.82em;aspect-ratio:1;border-radius:50%;box-shadow:inset .07em .08em .12em #fff9,inset 0 -.11em .07em #8decff80;animation:sunkBubbles calc(7s / var(--rate)) linear infinite}
& .bubbles i:nth-child(even){width:1.65em}
& .dive{position:relative;text-align:center}
& strong{display:block;font:800 11.5em/.99 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.08em;padding-right:.08em;color:#f1ffff;text-shadow:0 .024em #66d8ea,0 .048em #0e88b4,0 .088em .14em #00264880}
& b{display:block;font-size:1.7em;letter-spacing:-.035em;margin:.35em 0 .8em}
& form{display:flex;width:22em;margin:auto;border:1px solid #b4f3ffad;border-radius:2em;padding:.28em;background:#031c42a8;box-shadow:inset 0 0 .55em #ffffff26}
& input{flex:1;padding:0 1em}
& input::placeholder{color:#e0f6ff}
& button{background:#b8fff2;color:#082849;border-radius:50%;width:2.66em;height:2.66em}
& button:hover{background:white}
& button:focus-visible{outline-color:#fff}
}
@keyframes sunkLight{to{transform:translateX(4%) skewX(-6deg)}}
@keyframes sunkBubbles{0%{opacity:0;transform:translateY(5em)}25%,68%{opacity:.9}100%{opacity:0;transform:translate(1em,-9em)}}
@media(prefers-reduced-motion:reduce){.fg-sunkenlink *,.fg-sunkenlink *::before,.fg-sunkenlink *::after{animation:none!important;transition:none!important}}

.fg-sunkenlink .art form{box-shadow:0 .5em 1.6em #050b1f4d;border:1px solid #93ffe1aa;background:#09152ee8;font-size:1.06em}
.fg-sunkenlink .art form:focus-within{outline:2px solid #93ffe1;outline-offset:.3em}
.fg-sunkenlink .art form input::placeholder{opacity:1;color:#e7f1ff}
.fg-sunkenlink .art form button{min-width:28px;min-height:28px;background:#93ffe1;color:#071c27}

`}</style>
    </div>
  )
}
