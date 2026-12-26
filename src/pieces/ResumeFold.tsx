import { useState, useRef } from "react"

const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  email: "hello@example.com",
}
export default function ResumeFold({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, email } = { ...identity, ...profile }

  const [open, expand] = useState(true)
  const [tearing, tear] = useState(false)
  const download = useRef<HTMLAnchorElement>(null)
  const text = [name, role, "2022 – 26 · Studio North", email].join("\n")
  function save() {
    if (tearing) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) download.current?.click()
    else tear(true)
  }

  return (
    <div className="fg-resumefold">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <button
          type="button"
          className="head"
          aria-expanded={open}
          onClick={() => {
            if (!tearing) expand(!open)
          }}
        >
          <small>CURRICULUM VITAE　{open ? "−" : "+"}</small>
          <strong>{name}</strong>
          {role}
        </button>
        {open && (
          <div className="fold">
            <button
              type="button"
              className="slip"
              data-tear={tearing}
              aria-disabled={tearing}
              onClick={save}
              onAnimationEnd={(e) => {
                if (e.animationName === "ResumeFoldCurl") {
                  tear(false)
                  download.current?.click()
                }
              }}
            >
              <span>2022 – 26 · Studio North</span>
              <span>{email}</span>
              <b>Tear & save CV ↓</b>
            </button>
            <i aria-hidden="true" />
          </div>
        )}
        <a
          ref={download}
          download="resume.txt"
          hidden
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
        >
          CV
        </a>
      </section>
      <style>{`.fg-resumefold{--paper:#ffffff;--ink:#141417;--a:var(--fg-accent,#203bd9);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(33deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:ResumeFoldSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .scenery i{background:radial-gradient(ellipse at 20% 25%,#fff9df78,transparent 48%),radial-gradient(ellipse at 65% 92%,#b490df4d,transparent 55%);mask-image:none}
& .scenery i:before,& .scenery i:after{content:"";position:absolute;inset:-30% 50% 20% -20%;border-radius:50%;box-shadow:1cqw 1cqw 4cqw #411d4510,inset -1cqw -1cqw 4cqw #fff8e744}
& .scenery i:after{inset:40% -22% -30% 52%}
& *{box-sizing:border-box;min-width:0}
& section{position:relative;width:28em;height:18em;font:540 min(3.33cqw,5.1cqh,32px)/1.22 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em;overflow-wrap:anywhere}
& button,& a{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
& :focus-visible{outline:.16em solid currentColor;outline-offset:.12em;box-shadow:0 0 0 .16em #888}
& small{font:700 .8em/1.2 monospace;letter-spacing:.06em}
& strong{display:block;font-weight:800;line-height:1.02;letter-spacing:-.055em}

background:#dce4f1;& section{display:grid;width:22em;align-content:center;perspective:50em}
& .head,& .slip{display:grid;gap:.32em;width:100%;padding:1em 1.4em;background:white;box-shadow:0 .7em 1.4em #223e6a20}
& .head{border-top:.36em solid var(--a);border-radius:.4em .4em 0 0;position:relative;z-index:1}
& strong{font-size:2.2em}
& .fold{position:relative;transform-origin:top;animation:ResumeFoldOpen calc(500ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}
& .slip{transform-origin:100% 0;background:linear-gradient(#e1e5ee,white 30%);border-top:1px dashed #47536c;position:relative;border-radius:0 0 .35em .35em}
& b{color:var(--a);margin-top:.24em}
& .slip:after{content:"";position:absolute;bottom:0;right:0;width:2em;height:2em;background:linear-gradient(135deg,#fff0 42%,#c6cbd6 50%,#fff 66%,#dce4f1 68%);transition:transform calc(300ms / var(--fg-rate,1));transform-origin:bottom right}
& .slip:hover:after{transform:scale(1.45)}
& i{position:absolute;top:0;left:0;width:100%;height:.35em;background:linear-gradient(135deg,white 50%,transparent 51%) 0 0/.45em .4em;transform:scaleX(0);transform-origin:left;pointer-events:none}
& .slip[data-tear=true]{animation:ResumeFoldCurl calc(1050ms / var(--fg-rate,1)) ease-in both}
& .slip[data-tear=true]+i{animation:ResumeFoldRip calc(410ms / var(--fg-rate,1)) linear forwards}
& .slip[data-tear=true]:before{content:"";position:absolute;inset:auto 0 0;height:2.6em;background:linear-gradient(transparent,#8691ab55 18%,#fff 36%,#c5ccdf 88%,#7e8caa);border-radius:.5em;animation:ResumeFoldRoll calc(1050ms / var(--fg-rate,1)) ease-in both}

}
@keyframes ResumeFoldOpen{from{transform:rotateX(-88deg)}72%{transform:rotateX(7deg)}}
@keyframes ResumeFoldRip{to{transform:scaleX(1)}}
@keyframes ResumeFoldRoll{0%,35%{opacity:0}48%{opacity:1}80%,100%{transform:translateY(-3.5em)}}
@keyframes ResumeFoldCurl{0%{transform:rotate(0)}12%{transform:rotate(-1deg)}24%{transform:rotate(-.7deg)}40%{transform:rotate(-6deg)}55%{transform:translateY(1.2em) rotate(-4deg)}78%{transform:translateY(2.8em) rotate(3deg);clip-path:inset(0 0 52%)}100%{transform:translateY(9em) scale(.7) rotate(10deg);opacity:0;clip-path:inset(0 0 60%)}}
@keyframes ResumeFoldSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-resumefold *,.fg-resumefold *::before,.fg-resumefold *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
