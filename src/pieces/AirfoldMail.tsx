import { useState, useEffect } from "react"
import { Send, Undo2, MailCheck, PenLine } from "lucide-react"

export default function AirfoldMail({ speed = 1 }: { speed?: number } = {}) {
  const [text, edit] = useState("The sea is a different blue today.")
  const [phase, go] = useState("write")
  const ready = phase === "write"
  const sent = phase === "sent"
  useEffect(() => {
    if (phase !== "flight") return
    const timer = setTimeout(() => go("sent"), 2400 / speed)
    return () => clearTimeout(timer)
  }, [phase, speed])
  return (
    <div className="fg-airfoldmail">
      <div className="scene">
        <div className="airfield11" data-phase={phase}>
          <div className="spread">
            <b className="row">
              <Send /> Airfold
            </b>
            <span className="tiny">Local preview</span>
          </div>
          <div className="post">
            <div className="sheet" aria-hidden={!ready}>
              <div className="spread">
                <b>To · mai@example.com</b>
                <div className="stamp">✹</div>
              </div>
              <textarea
                aria-label="Postcard message"
                placeholder="Write a note…"
                maxLength={76}
                disabled={!ready}
                value={text}
                onChange={(e) => edit(e.target.value)}
              />
            </div>
            {phase === "flight" && (
              <div className="plane" aria-hidden="true">
                <div className="wing upper">
                  <i />
                  <b />
                </div>
                <div className="wing lower">
                  <i />
                  <b />
                </div>
              </div>
            )}
          </div>
          <div className="delivery" role="status">
            {sent ? (
              <>
                <MailCheck />
                Postcard delivered
              </>
            ) : ready ? (
              ""
            ) : (
              "In flight…"
            )}
          </div>
          <button disabled={ready && !text.trim()} onClick={() => go(ready ? "flight" : "write")}>
            {ready ? (
              <>
                <Send />
                Send preview
              </>
            ) : sent ? (
              <>
                <PenLine />
                Edit again
              </>
            ) : (
              <>
                <Undo2 />
                Undo
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-airfoldmail {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.15cqw,4.6cqh,28px)/1.32 var(--fg-sans, "Inter Variable",Inter,system-ui,sans-serif);letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 var(--fg-mono, ui-monospace,monospace);letter-spacing:.09em;text-transform:uppercase}

background:linear-gradient(#3985d1,#8ecdfa 68%,#ffe0b9);color:white;
& .scene{overflow:hidden}
& .scene::before,& .scene::after{content:"";position:absolute;width:11em;height:8em;border-radius:50%;background:#ffffff80;left:-6em;bottom:-2em;box-shadow:5em 3em 0 #fff9,10em 6em white}
& .scene::after{left:auto;right:-7em;bottom:1em;transform:scaleX(-1)}
& .airfield11{width:22em;position:relative;z-index:1;text-align:center}
& .post{height:11em;margin:1.3em auto;display:grid;place-items:center;perspective:30em}
& .sheet{width:100%;height:100%;border-radius:.6em;padding:1em 1.4em;position:relative;color:#254268;text-align:left;background:linear-gradient(#fffaf0 0 0) padding-box,repeating-linear-gradient(-45deg,#ff6652 0 .8em,#fff .8em 1.6em,#4677d8 1.6em 2.4em,#fff 2.4em 3.2em) border-box;border:.36em solid transparent;box-shadow:0 .6em 1em #12519c3d;transform:rotate(-3deg)}
& .sheet b{font-size:.9em}
& .stamp{background:#ff644a;color:white;display:grid;place-items:center;font-size:1.75em;width:1.35em;height:1.35em;outline:1px dashed #e86142;outline-offset:.1em;transform:rotate(9deg)}
& textarea{width:100%;height:4.6em;font:italic 1.18em/1.5 var(--fg-serif, Georgia,serif);margin-top:.46em;resize:none;background:repeating-linear-gradient(transparent 0 calc(1.5em - 1px),#22478536 calc(1.5em - 1px) 1.5em)}
& button{background:#123263;padding:.87em 1.7em;border-radius:5em}
& .post{position:relative}
& .plane{position:absolute;inset:0;pointer-events:none;transform-style:preserve-3d;animation:fgAirSend calc(2.25s / var(--fg-rate,1)) linear both}
& .wing{position:absolute;inset:0 0 50%;transform-origin:50% 100%;transform-style:preserve-3d;animation:fgWingLift calc(.62s / var(--fg-rate,1)) calc(.8s / var(--fg-rate,1)) both}
& .lower{inset:50% 0 0;transform-origin:50% 0;animation-name:fgWingDip}
& .wing i,& .wing b{position:absolute;inset:0;display:block}
& .wing i{clip-path:polygon(0 0,100% 100%,0 100%);background:linear-gradient(0deg,#244492 0 5%,#adc7ff 6%,#fffefa 28% 96%,#e55249 97%)}
& .lower i{clip-path:polygon(0 0,100% 0,0 100%);background:linear-gradient(#325ba3 0 7%,#77a0db 8%,#e5edff 28%,white)}
& .wing b{transform-origin:0 0;clip-path:polygon(0 0,100% 0,100% 100%);background:linear-gradient(8deg,#a3bde9,white 54%,#ffedcd);animation:fgAirFold calc(.68s / var(--fg-rate,1)) calc(.12s / var(--fg-rate,1)) both}
& .lower b{transform-origin:0 100%;clip-path:polygon(0 100%,100% 0,100% 100%);background:linear-gradient(-12deg,#fafcff 25%,#88afea);animation-name:fgAirFoldBottom;animation-delay:calc(.24s / var(--fg-rate,1))}
& [data-phase=flight] .sheet{z-index:1;animation:fgAirCrease calc(.25s / var(--fg-rate,1)) forwards}
& .upper b{background:linear-gradient(90deg,transparent 83%,#ee6255 83% 92%,transparent 92%) no-repeat 0 22%/100% 55%,linear-gradient(8deg,#a3bde9,white 54%,#ffedcd)}
& [data-phase=sent] .sheet{visibility:hidden}
& .delivery{position:absolute;inset:22% 0 30%;display:grid;align-content:center;justify-items:center;gap:.5em;pointer-events:none;color:#123263;font-weight:700;font-size:1.3em}
& .delivery svg{width:3em;height:3em}
& [data-phase=flight] .delivery{opacity:0}
@media(prefers-reduced-motion:reduce){& [data-phase=flight] .sheet{visibility:hidden}& [data-phase=flight] .delivery{opacity:1}}

}
@media(prefers-reduced-motion:reduce){.fg-airfoldmail *{animation:none!important;transition:none!important}}
@media(prefers-reduced-motion:reduce){.fg-airfoldmail .plane{display:none}}
@keyframes fgAirCrease{from{transform:rotate(-3deg);clip-path:inset(0)}99%{transform:rotate(0);clip-path:inset(45% 0)}to{transform:rotate(0);visibility:hidden}}
@keyframes fgAirFold{from{transform:rotate3d(4,1,0,0deg)}76%{clip-path:polygon(0 0,100% 0,100% 100%)}to{transform:rotate3d(4,1,0,179deg);clip-path:polygon(0 0,100% 75%,100% 100%)}}
@keyframes fgAirFoldBottom{from{transform:rotate3d(4,-1,0,0deg)}76%{clip-path:polygon(0 100%,100% 0,100% 100%)}to{transform:rotate3d(4,-1,0,-179deg);clip-path:polygon(0 100%,100% 0,100% 25%)}}
@keyframes fgWingLift{to{transform:rotateX(-46deg)}}
@keyframes fgWingDip{to{transform:rotateX(32deg)}}
@keyframes fgAirSend{
  0%{transform:rotate(-3deg)}
  14%{transform:none}
  42%{transform:scale(.74) rotate(-6deg)}
  58%{transform:translate(-1.6em,.9em) scale(.59) rotate(7deg) rotateX(-15deg);animation-timing-function:ease-in}
  74%{transform:translate(-3.3em,1.55em) scale(.53) rotate(-8deg) rotateX(-24deg);animation-timing-function:ease-in}
  100%{transform:translate(65cqw,-65cqh) scale(.25) rotate(-38deg) rotateX(-40deg);visibility:hidden}
}`}</style>
    </div>
  )
}
