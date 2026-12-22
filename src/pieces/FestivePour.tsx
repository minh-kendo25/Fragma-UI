import { useEffect, useState, useRef } from "react"
import { Beer, Maximize, Minimize, Pause, Play, RotateCcw, Snowflake } from "lucide-react"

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
    <div className="fg-festivepour" ref={panel} data-screen={fullscreen} data-pouring={moving}>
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
            <div className="spout" aria-hidden="true" />
            <div
              className="ale"
              aria-hidden="true"
              style={{ transform: "translateY(" + (100 - amount) + "%)" }}
            >
              {Array.from({ length: 18 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: ((i * 37) % 99) + "%",
                    animationDelay: -(i * 0.43) + "s",
                    fontSize: 0.4 + (i % 4) * 0.28 + "em",
                  }}
                />
              ))}
              <div className="head" />
            </div>
            <div className="sign">
              <span className="tap">
                <Snowflake /> WINTER ALE <Snowflake />
              </span>
              <strong
                role="progressbar"
                aria-label="Pouring beer"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.floor(amount)}
              >
                {Math.floor(amount)}
                <small>%</small>
              </strong>
              {demo ? (
                <button type="button" disabled={paused || full} onClick={() => play((v) => !v)}>
                  {playing ? <Pause /> : <Play />}
                  {full ? "Cheers!" : playing ? "Pause" : level === 24 ? "Pour beer" : "Continue"}
                </button>
              ) : (
                <span>Pouring…</span>
              )}
            </div>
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
  background:radial-gradient(ellipse,#803820,#341312 80%);color:#fff4cc;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

&[data-screen=true]{position:fixed;inset:0;z-index:1000}
& .ale{position:absolute;inset:0;background:linear-gradient(90deg,#6629002a,transparent 8%,#fff6b147 15%,transparent 28% 86%,#fff3bc40 91%,transparent),linear-gradient(#ffe14a,#f2990a 53%,#bd5100);transition:transform .14s linear}
& .head{position:absolute;left:-20%;right:-20%;height:1.6em;top:-.82em;background:radial-gradient(ellipse at 50% 100%,#fffdf1 70%,transparent 72%) 0 0/2.4em 1em repeat-x,linear-gradient(transparent 52%,#fffdf1 54%,#ffe2a7);box-shadow:0 .19em .21em #c8640038;animation:fgFoam 2.4s ease-in-out infinite alternate}
& .head:after{content:"";position:absolute;inset:.6em 0 0;background:radial-gradient(circle,#d7964259 11%,transparent 14%) 0 0/.52em .52em}
& .ale i{position:absolute;bottom:0;width:.58em;height:.58em;border-radius:50%;border:1px solid #fffad1bb;box-shadow:inset .12em .09em #fff7c5;animation:fgFizz 3.4s linear infinite}
& .spout{position:absolute;left:13%;top:0;bottom:0;width:1.32em;background:linear-gradient(90deg,#e69719,#fff097 22%,#ffc732 50%,#d98506);opacity:0;transition:opacity .14s}
&[data-pouring=true] .spout{opacity:1}
&[data-pouring=false] :is(.ale i,.head){animation-play-state:paused}
& .spout:after{content:"";position:absolute;top:-.3em;left:-.52em;width:2.36em;height:2.7em;background:linear-gradient(90deg,#5c4544,#ebd7c2 20%,#9d7c5e 61%,#56423e);box-shadow:inset 0 -.3em #3119166b;border-radius:0 0 .46em .46em}
& .sign,& .arrival{position:relative;display:grid;place-items:center;gap:.65em;text-align:center}
& .sign{background:#351917;border-radius:50%;width:14em;aspect-ratio:1;align-content:center;border:.19em solid #ffdfa0;box-shadow:0 0 0 .24em #351917,0 .65em 1em #51200c55}
& .tap{display:flex;align-items:center;gap:.6em;font-size:.73em;letter-spacing:.19em;font-weight:800}
& strong{font:900 4.4em/1 Georgia,serif;font-variant-numeric:tabular-nums;letter-spacing:-.08em}
& small{font-size:.48em;margin-left:.15em}
& button{background:#ffce62;color:#341717;font-weight:800;border-radius:2em;padding:.65em 1.1em}
& button:hover{background:#ffecaf}
& .arrival{width:100%;height:100%;align-content:center;background:radial-gradient(ellipse at 50% 20%,#176251,#082f2a);animation:fgTap .45s ease-out}
& .arrival>svg.lucide{width:3.3em;height:3.3em;color:#ffcc5e}
& b{font:italic 700 4.2em/1 Georgia,serif}
& button.expand{position:absolute;top:1em;right:1em;width:2.6em;height:2.6em;font-size:min(3.125cqw,4.6cqh);color:#fff2ce;background:#351917;border:1px solid #fff2ce80}
& button.expand:hover{background:#6a2b1d}
& .arrival button{margin-top:1em}
}
@keyframes fgTap{from{transform:translateY(100%)}}@keyframes fgFoam{to{transform:translateX(1.22em) scaleY(1.2)}}@keyframes fgFizz{from{transform:translateY(0)}to{transform:translateY(-100cqh)}}
@media(prefers-reduced-motion:reduce){.fg-festivepour *,.fg-festivepour *::before,.fg-festivepour *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
