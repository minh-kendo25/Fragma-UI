import { useState } from "react"
import { Download, Check } from "lucide-react"

export default function PixelTransfer({ progress }: { progress?: number } = {}) {
  const [demo, setDemo] = useState(68)
  const value = Math.min(100, Math.max(0, Math.round(progress ?? demo)))
  return (
    <div className="fg-pixeltransfer">
      <div className="art">
        <section>
          <div className="label">
            <b>{value === 100 ? "Downloaded" : "Downloading"}</b>
            <strong>{value}%</strong>
          </div>
          <div className="track">
            <div className="ship" style={{ left: value + "%" }} aria-hidden="true">
              <svg viewBox="0 0 22 15" shapeRendering="crispEdges">
                <path fill="#fb5446" d="M4 6V4H7V2H5V0H10V2H12V4H16V11H12V13H10V15H5V13H7V11H4Z" />
                <path fill="#fffed8" d="M6 5H16V6H19V7H21V9H19V10H16V11H6Z" />
                <path fill="#6e89ff" d="M13 6H16V9H13ZM6 9H12V11H6Z" />
                <path className="jet" fill="#ffbe33" d="M0 7H3V6H5V10H3V9H0Z" />
              </svg>
            </div>
            <div className="meter" role="progressbar" aria-label="Download" aria-valuenow={value}>
              <i style={{ width: value + "%" }} />
            </div>
          </div>
          <div className="label">
            <span>ARCADE.ZIP</span>
            {progress === undefined && (
              <button
                type="button"
                onClick={() => setDemo(value === 100 ? 0 : Math.min(value + 16, 100))}
              >
                {value === 100 ? (
                  <>
                    <Check />
                    Replay
                  </>
                ) : (
                  <>
                    <Download />
                    Next chunk
                  </>
                )}
              </button>
            )}
          </div>
        </section>
      </div>
      <style>{`
.fg-pixeltransfer{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  color:#fffddc;background:radial-gradient(#ffffff6b 1px,transparent 1.3px) 0 0/3.1em 3.1em,linear-gradient(#170f48,#4045bb);
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& section{width:26em;position:relative;background:#100e34;box-shadow:.34em .42em #080722,0 0 0 .17em #aaadff,inset 0 0 0 .28em #343875;padding:1.55em;font-family:var(--fg-mono, Consolas,monospace)}
& .label{display:flex;justify-content:space-between;align-items:center}
& .label strong{font-size:2.3em;color:#ffce42;letter-spacing:-.065em}
& .label b{font-size:1.3em}
& .label span{color:#bbbcff;font-size:.92em;letter-spacing:.08em}
& .track{position:relative;margin:4.4em 0 1.15em}
& .meter{background:#343565;mask:repeating-linear-gradient(to right,black 0 4%,transparent 4% 5%);height:1.5em}
& i{display:block;height:100%;background:linear-gradient(#fffba4 20%,#ffcd43 20% 77%,#ea7648 77%);transition:width calc(.55s / var(--rate))}
& .ship{position:absolute;bottom:100%;width:4.8em;translate:-50% 0;transition:left calc(.55s / var(--rate))}
& .ship svg{width:100%;display:block}
& .jet{animation:pixelJet calc(.23s / var(--rate)) steps(2) infinite}
& button{background:#eeedff;color:#151544;font-weight:bold;font-size:.9em;padding:.6em .9em;box-shadow:0 .25em #8086fb}
& button:hover{background:#ffdc6c}
}
@keyframes pixelJet{50%{transform:translateX(1px);fill:#ff5739}}
@media(prefers-reduced-motion:reduce){.fg-pixeltransfer *,.fg-pixeltransfer *::before,.fg-pixeltransfer *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
