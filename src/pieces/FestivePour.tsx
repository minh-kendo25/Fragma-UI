import { useEffect, useState, useRef } from "react"
import { Beer, Maximize, Minimize, Pause, Play, RotateCcw } from "lucide-react"

// Pass progress from 0 to 100 and navigate from onComplete.
// Without progress the buttons run a local, replayable preview.
export default function FestivePour({
  progress,
  onComplete,
  fullscreen = false,
  paused = false,
  speed = 1,
}: {
  progress?: number
  onComplete?: () => void
  fullscreen?: boolean
  paused?: boolean
  speed?: number
} = {}) {
  const panel = useRef<HTMLDivElement>(null)
  const [expanded, expand] = useState(false)
  const [available, allow] = useState(false)
  useEffect(() => {
    const sync = () => expand(document.fullscreenElement === panel.current)
    allow(!!document.fullscreenEnabled)
    document.addEventListener("fullscreenchange", sync)
    return () => document.removeEventListener("fullscreenchange", sync)
  }, [])
  async function toggleScreen() {
    try {
      if (document.fullscreenElement === panel.current) await document.exitFullscreen()
      else await panel.current?.requestFullscreen()
    } catch {
      allow(false)
    }
  }
  const [level, fill] = useState(24)
  const [playing, play] = useState(false)
  const [ready, reveal] = useState(false)
  const callback = useRef(onComplete)
  useEffect(() => {
    callback.current = onComplete
  }, [onComplete])
  const demo = progress === undefined
  const amount = demo ? level : Math.max(0, Math.min(100, Number.isFinite(progress) ? progress : 0))
  const full = amount >= 100
  const moving = (demo ? playing : true) && !paused && !full
  useEffect(() => {
    if (!demo || !moving) return
    const timer = setInterval(() => fill((v) => Math.min(100, v + 2)), 100 / Math.max(0.1, speed))
    return () => clearInterval(timer)
  }, [demo, moving, speed])
  useEffect(() => {
    if (!full) {
      reveal(false)
      return
    }
    if (ready || paused) return
    const timer = setTimeout(() => {
      reveal(true)
      callback.current?.()
    }, 570)
    return () => clearTimeout(timer)
  }, [full, paused, ready])
  return (
    <div
      className="fg-festivepour"
      ref={panel}
      data-screen={fullscreen}
      data-pouring={moving}
      data-frozen={paused || (demo && !playing && level !== 24)}
    >
      <div className="art">
        {ready && full ? (
          <div className="arrival" role="status">
            <Beer aria-hidden="true" />
            <b>Cheers!</b>
            <span>Winter taproom</span>
            {demo && (
              <button
                type="button"
                onClick={() => {
                  fill(0)
                  reveal(false)
                  play(true)
                }}
              >
                <RotateCcw />
                Replay
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="ale" style={{ transform: "translateY(" + (100 - amount) + "%)" }}>
              <div className="tide" aria-hidden="true">
                {["back", "foam", "front"].map((layer) => (
                  <svg
                    className={layer}
                    key={layer}
                    viewBox="0 0 400 60"
                    preserveAspectRatio="none"
                  >
                    <path
                      fill="currentColor"
                      d="M0 25 Q50 0 100 25 T200 25 T300 25 T400 25 V60 H0Z"
                    />
                  </svg>
                ))}
              </div>
              {Array.from({ length: 18 }, (_, i) => (
                <i
                  aria-hidden="true"
                  key={i}
                  style={{
                    left: ((i * 37) % 99) + "%",
                    animationDelay: -(i * 0.43) + "s",
                    fontSize: 0.4 + (i % 4) * 0.28 + "em",
                  }}
                />
              ))}
              <strong
                style={{
                  color: amount < 12 ? "#fff4cf" : undefined,
                  textShadow: amount < 12 ? "0 1px 2px #361409,0 0 4px #361409" : undefined,
                  top: "min(" + amount / 2 + "%, calc(" + amount + "% - .62em))",
                  fontSize: "clamp(1.55em, " + amount * 0.64 + "cqh, 4.5em)",
                }}
                role="progressbar"
                aria-label="Pouring beer"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.floor(amount)}
              >
                {Math.floor(amount)}
                <small>%</small>
              </strong>
            </div>
            {demo && (
              <button
                className="control"
                aria-label={
                  full ? "Cheers!" : playing ? "Pause" : level === 24 ? "Pour beer" : "Continue"
                }
                title={playing ? "Pause" : "Play"}
                type="button"
                disabled={paused || full}
                onClick={() => play((v) => !v)}
              >
                {playing ? <Pause /> : <Play />}
              </button>
            )}
          </>
        )}
      </div>
      {available && demo && !fullscreen && (
        <button
          type="button"
          className="expand"
          onClick={toggleScreen}
          aria-label={expanded ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {expanded ? <Minimize /> : <Maximize />}
        </button>
      )}
      <style>{`
.fg-festivepour{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 50% 135%,#b74b0d,#42180c 50%,#180b0b);color:#fff4cc;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

&[data-screen=true]{position:fixed;inset:0;z-index:1000}

& .ale{position:absolute;inset:0;background:linear-gradient(90deg,#88330344,#ffeda42e 15%,transparent 32% 76%,#fff8bb35 92%,#7f320320),linear-gradient(#ffcb36 0%,#f28a08 34%,#9e3700 100%);transition:transform .14s linear}
& .tide{position:absolute;inset:-9.5cqh 0 auto;height:11cqh;overflow:hidden}
& .tide svg{position:absolute;left:0;bottom:0;width:200%;height:100%;animation:fgAleSurge calc(4.4s / var(--rate)) linear infinite}
& svg.back{color:#ffa329;opacity:.75;animation-duration:calc(6.7s / var(--rate));animation-delay:-2s}
& svg.foam{color:#fff4cf;height:90%;animation-direction:reverse;animation-delay:-1s}
& svg.front{color:#ffcb36;height:62%;animation-duration:calc(3.6s / var(--rate))}
& .ale i{position:absolute;bottom:0;width:.48em;height:.48em;border-radius:50%;border:1px solid #fffacd99;box-shadow:inset .1em .1em #fffad18a;animation:fgFizz calc(4.1s / var(--rate)) linear infinite}
&[data-frozen=true] .ale :is(i,svg){animation-play-state:paused}
& strong{display:block;position:absolute;left:50%;transform:translate(-50%,-50%);transition:top .14s linear;color:#562006;letter-spacing:-.075em;font-weight:850;line-height:1;font-variant-numeric:tabular-nums;text-shadow:0 1px #ffdb69,0 0 .24em #ffc629}
& small{font-size:.53em;letter-spacing:-.04em;margin-left:.11em}
& button{background:#ffce62;color:#341717;font-weight:800;border-radius:2em;padding:.65em 1.1em}
& button:hover{background:#ffecaf}
& button.control{position:absolute;left:1em;top:1em;width:2.6em;height:2.6em;padding:0;background:#24100985;color:#fff2ce;border:1px solid #fff2ce80;border-radius:.8em}
& button.control:hover{background:#59260b}
& .arrival{position:relative;display:grid;place-items:center;gap:.65em;text-align:center;width:100%;height:100%;align-content:center;background:radial-gradient(ellipse at 50% 20%,#176251,#082f2a);animation:fgTap .45s ease-out}
& .arrival>svg.lucide{width:3.3em;height:3.3em;color:#ffcc5e}
& b{font:italic 700 4.2em/1 var(--fg-serif, Georgia,serif)}
& button.expand{border-radius:.8em;padding:0;cursor:pointer;position:absolute;top:1em;right:1em;width:2.6em;height:2.6em;font-size:min(3.125cqw,4.6cqh);color:#fff2ce;background:#351917;border:1px solid #fff2ce80}
& button.expand:hover{background:#6a2b1d}
& .arrival button{margin-top:1em}
}
@keyframes fgTap{from{transform:translateY(100%)}}@keyframes fgAleSurge{to{transform:translateX(-50%)}}@keyframes fgFizz{from{transform:translateY(0)}to{transform:translateY(-100cqh);opacity:.24}}
@media(prefers-reduced-motion:reduce){.fg-festivepour *,.fg-festivepour *::before,.fg-festivepour *::after{animation:none!important;transition:none!important}}

.fg-festivepour .ale strong{white-space:nowrap;z-index:2;pointer-events:none}
.fg-festivepour button.control{min-width:28px;min-height:28px}
`}</style>
    </div>
  )
}
