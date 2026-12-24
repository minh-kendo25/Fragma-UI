import { useState } from "react"
import { ArrowUp, RotateCcw } from "lucide-react"

export default function TidalFill({ progress }: { progress?: number } = {}) {
  const [sample, setSample] = useState(60)
  const value = Math.min(
    100,
    Math.max(
      0,
      Math.round(progress === undefined ? sample : Number.isFinite(progress) ? progress : 0),
    ),
  )
  return (
    <div className="fg-tidalfill">
      <div className="art">
        <div
          className="tank"
          role="progressbar"
          aria-label="Upload"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
        >
          <div className="water" style={{ height: value + "%", opacity: value === 0 ? 0 : 1 }}>
            <svg aria-hidden="true" viewBox="0 0 400 32" preserveAspectRatio="none">
              <path d="M0 16 Q50 -10 100 16 T200 16 T300 16 T400 16 V32 H0Z" />
            </svg>
            {[15, 39, 60, 70, 82].map((x, i) => (
              <i key={x} style={{ left: x + "%", animationDelay: -i * 0.46 + "s" }} />
            ))}
          </div>
          <strong>
            {value}
            <span>%</span>
          </strong>
        </div>
        {progress === undefined && (
          <button type="button" onClick={() => setSample(value === 100 ? 0 : value + 20)}>
            {value === 100 ? (
              <>
                <RotateCcw />
                Restart
              </>
            ) : (
              <>
                <ArrowUp />
                Upload next part
              </>
            )}
          </button>
        )}
      </div>
      <style>{`
.fg-tidalfill{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 80%,#1554a3,transparent 60%),radial-gradient(ellipse at top right,#374598,transparent 64%),#070e2f;color:white;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .art{align-content:center;gap:1.5em}
& .tank{position:relative;isolation:isolate;overflow:hidden;display:grid;place-items:center;border-radius:50%;width:13em;aspect-ratio:1;background:linear-gradient(145deg,#b8faff58,#7485e51a 52%,#21ebff52);box-shadow:inset .12em .15em .25em #d3ffff,inset -.14em -.13em .3em #6592ff,0 1em 3em #030929a6,0 0 2.5em #6cb6ff42}
& .tank:after{content:"";position:absolute;inset:.2em;border-radius:50%;box-shadow:inset 0 -.25em .6em #84fff9,inset -.45em -.65em 1.2em #01136166,inset .3em .45em .9em #b0f8ff36;background:radial-gradient(ellipse 46% 21% at 50% 12%,#fff6,transparent 88%);transform:rotate(-31deg)}
& .water{position:absolute;bottom:0;width:100%;background:linear-gradient(#49faff,#0081ff 42%,#2d30e4);transition:height calc(.6s / var(--rate))}
& .water svg{position:absolute;left:0;bottom:calc(100% - .04em);width:200%;height:min(1.8em,40%);fill:#49faff;animation:tidalCurrent calc(3s / var(--rate)) linear infinite}
& .water i{width:.48em;height:.48em;position:absolute;bottom:0;box-shadow:inset .06em .08em .1em #fff,inset 0 -.08em .15em #9fffff;border-radius:50%;animation:tidalAir calc(2.5s / var(--rate)) ease-in infinite}
& .water i:nth-child(even){scale:.5}
& strong{position:relative;font-size:3.6em;letter-spacing:-.075em;text-shadow:0 .04em .15em #08287878}
& strong span{font-size:.55em;letter-spacing:-.03em;padding-left:.1em}
& button{border:1px solid #b7eeff70;background:#e8ffff1c;border-radius:2em;padding:.7em 1.25em;font-size:.94em}
& button:hover{background:#ecffff32}
}
@keyframes tidalCurrent{to{transform:translateX(-50%)}}
@keyframes tidalAir{from{opacity:0}40%{opacity:.8}to{bottom:95%;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-tidalfill *,.fg-tidalfill *::before,.fg-tidalfill *::after{animation:none!important;transition:none!important}}

.fg-tidalfill .art strong{color:white;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #001439,0 0 .28em #001439cc}
.fg-tidalfill .art button{background:#0b224d;color:white;border-color:#95defe}
`}</style>
    </div>
  )
}
