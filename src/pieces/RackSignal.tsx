import { useState } from "react"
import { Power, Server } from "lucide-react"
const loads = [42, 29, 83, 52, 60, 37]
export default function RackSignal({ glyph }: { glyph?: React.ReactNode } = {}) {
  const [unit, inspect] = useState(2),
    [online, switchOn] = useState([true, true, true, false, true, true])
  const running = online[unit]
  const use = running ? loads[unit] : 0
  const history = Array.from({ length: 28 }, (_, i) =>
    running
      ? Math.round(use * (0.75 + 0.2 * Math.sin(i / 4 + unit) + 0.11 * Math.sin(i * 17 + unit)))
      : 0,
  )
  history[history.length - 1] = use
  return (
    <div className="fg-racksignal">
      <div className="db" lang="en">
        <div className="rs-head code">
          <b>
            {glyph ?? <Server />} AMS-03 / EDGE
          </b>
          <span>{online.filter(Boolean).length} OF 06 ONLINE</span>
        </div>
        <div className="rs-body">
          <div className="rs-tower">
            {online.map((on, i) => (
              <button
                type="button"
                key={i}
                aria-label={"Node 0" + (i + 1) + (on ? " online" : " offline")}
                aria-pressed={unit === i}
                onClick={() => inspect(i)}
              >
                <i style={{ color: on ? "#90fa72" : "#e68668" }} />
                <span className="code">0{i + 1}</span>
                <em />
                {[0, 1, 2, 3].map((k) => (
                  <u key={k} style={{ color: on && k <= i % 4 ? "#b7fb98" : "#181b1c" }} />
                ))}
              </button>
            ))}
          </div>
          <div className="rs-monitor">
            <div className="code">
              NODE 0{unit + 1} · {running ? "RUNNING" : "OFFLINE"}
            </div>
            <strong>
              {use}% <span>CPU</span>
            </strong>
            <div className="rs-bars" key={unit}>
              {history.map((value, i) => (
                <i
                  key={i}
                  style={{ height: value + "%", background: value > 75 ? "#ffb370" : "#bafa85" }}
                />
              ))}
            </div>
            <div className="code">
              {running ? Math.round(use * 0.55 + 25) : "—"} °C /{" "}
              {running ? Math.round(use * 1.3 + 60) : 0} W
            </div>
            <button
              type="button"
              onClick={() => switchOn(online.map((v, i) => (unit === i ? !v : v)))}
            >
              <Power /> {running ? "Stop node" : "Start node"}
            </button>
          </div>
        </div>
      </div>
      <style>{`.fg-racksignal{
position:relative;width:100%;height:100%;container-type:size;contain-intrinsic-height:440px;isolation:isolate;overflow:hidden;text-align:left;font-variant-numeric:tabular-nums;
& *{box-sizing:border-box}
& .db{position:relative;height:100%;display:flex;flex-direction:column;font:520 min(3.5cqw,6.15cqh,32px)/1.22 var(--fg-sans,Inter,Arial,sans-serif);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
& button{font:inherit;letter-spacing:inherit;border:0;padding:0;background:none;color:inherit;cursor:pointer;touch-action:manipulation}
& button:disabled{opacity:.45;cursor:default}
& button:active:enabled{scale:.97}
& :focus-visible{outline:2px solid currentColor;outline-offset:-2px;box-shadow:0 0 0 2px #808080}
& .lucide{width:1.15em;height:1.15em;flex:none;vertical-align:middle}
& .code{font:600 .76em/1.35 var(--fg-mono,ui-monospace,monospace);letter-spacing:.04em}
@container (aspect-ratio < 1){& .db{font-size:min(4cqw,3.72cqh,27px)}}
background:#121516;color:#e9eded;
& .db{padding:1em;gap:1em}
& .rs-head{display:flex;align-items:center;justify-content:space-between}
& .rs-head span{color:#bafa85}
& .rs-body{display:flex;flex:1;gap:1.4em;min-height:0}
& .rs-tower{display:grid;flex:1;grid-template-rows:repeat(6,1fr);gap:.19em;border-radius:.32em;border:.34em solid #464b4f;background:#070a0a;padding:.22em;box-shadow:0 .5em 1em #0009}
& .rs-tower button{background:linear-gradient(#484e50,#212628);border:1px solid #606568;display:flex;align-items:center;gap:.36em;padding:0 .55em;border-radius:.15em;transition:transform calc(.25s / var(--fg-rate,1))}
& .rs-tower button[aria-pressed=true]{transform:translateX(.57em);border-color:#bafa85;box-shadow:-.55em .3em .5em #000b}
& .rs-tower i{width:.32em;height:.32em;background:currentColor;border-radius:50%;box-shadow:0 0 .5em}
& .rs-tower em{height:72%;flex:1;background:radial-gradient(#101516 45%,transparent 49%) 0 0/.29em .29em}
& .rs-tower u{width:.55em;height:74%;border:1px solid #141719;background:#252a2d;border-bottom:.16em solid currentColor}
& .rs-monitor{width:39%;display:flex;flex-direction:column;gap:.55em;justify-content:space-between}
& .rs-monitor strong{font-size:2.7em;line-height:1;letter-spacing:-.07em}
& .rs-monitor strong span{font-size:.35em;letter-spacing:0}
& .rs-bars{flex:1;display:flex;align-items:end;gap:2px;background:linear-gradient(#fff2 1px,transparent 1px) 0 0/100% 25%}
& .rs-bars i{flex:1;transform-origin:bottom;animation:rsBoot .28s ease-out;transition:height .32s}
@keyframes rsBoot{from{transform:scaleY(.07)}}
& .rs-monitor button{border-radius:.3em;font-size:.88em;padding:.74em;background:#d5e1e3;color:#111817;font-weight:700}
@container (aspect-ratio < 1){& .rs-body{flex-direction:column}& .rs-monitor{display:grid;width:100%;grid-template-columns:1fr 1fr;align-items:center}& .rs-bars{grid-area:1 / 2 / 3 / 3;height:100%}& .rs-tower button{gap:.75em}}
}
@media(prefers-reduced-motion:reduce){.fg-racksignal *,.fg-racksignal *::before,.fg-racksignal *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
