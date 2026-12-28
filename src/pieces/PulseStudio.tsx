import { useState } from "react"
import { Heart, Timer, Activity } from "lucide-react"
const samples = [
  92, 101, 104, 112, 125, 128, 134, 148, 157, 162, 147, 132, 139, 151, 168, 170, 150, 132, 130, 142,
  157, 140, 128, 116, 103,
]
export default function PulseStudio() {
  const [minute, scrub] = useState(14)
  const bpm = samples[minute]
  const zone = bpm < 115 ? "Warm-up" : bpm < 148 ? "Steady" : bpm < 160 ? "Tempo" : "Peak"
  const color = bpm < 115 ? "#f9d97b" : bpm < 148 ? "#d6fd7d" : bpm < 160 ? "#ffb95a" : "#ff705e"
  const point = (v: number, i: number) => i * 10 + "," + (88 - (v - 90) * 0.91)
  const points = samples.map(point).join(" ")
  return (
    <div className="fg-pulsestudio">
      <div className="db" lang="en">
        <div className="ps-head">
          <b>
            <Activity /> Run log
          </b>
          <span className="code">
            <Timer /> 24 MIN · DEMO
          </span>
        </div>
        <div className="ps-main">
          <div className="ps-ring" style={{ color }}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              {Array.from({ length: 60 }, (_, i) => (
                <path
                  key={i}
                  d={i % 5 ? "M60 5V11" : "M60 3V14"}
                  stroke={i < bpm / 3.2 ? "currentColor" : "#ffffff32"}
                  strokeWidth="2.8"
                  transform={"rotate(" + i * 6 + " 60 60)"}
                />
              ))}
            </svg>
            <div>
              <Heart key={zone} fill="currentColor" />
              <strong>{bpm}</strong>
              <span className="code">BPM</span>
            </div>
          </div>
          <div className="ps-plot">
            <b>
              <span style={{ color }}>{zone}</span>
              <time>{String(minute).padStart(2, "0")}:00</time>
            </b>
            <div className="ps-track">
              <svg viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true">
                <polygon points={"0,100 " + points + " 240,100"} fill={color} opacity=".16" />
                <polyline
                  points={points}
                  stroke={color}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
              <i style={{ left: (minute / 24) * 100 + "%" }}>
                <u style={{ top: 88 - (bpm - 90) * 0.91 + "%", background: color }} />
              </i>
              <input
                type="range"
                min="0"
                max="24"
                aria-label="Minute of run"
                aria-valuetext={minute + " min, " + bpm + " bpm, " + zone}
                value={minute}
                onChange={(e) => scrub(Number(e.target.value))}
              />
            </div>
            <div className="code">
              {[0, 6, 12, 18, 24].map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-label={"Jump to minute " + t}
                  onClick={() => scrub(t)}
                >
                  {t}m
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ps-foot">
          <span>
            Avg <b>{Math.round(samples.reduce((n, i) => n + i, 0) / samples.length)} bpm</b>
          </span>
          <span>
            Max <b>{Math.max(...samples)} bpm</b>
          </span>
          <span>
            Total <b>4.2 km</b>
          </span>
        </div>
      </div>
      <style>{`.fg-pulsestudio{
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
background:#231632;color:#fff3e9;
& .db{padding:1em 1.25em;gap:.7em}
& .ps-head,& .ps-foot,& .ps-main,& .ps-plot>b,& .ps-plot .code{display:flex;justify-content:space-between;align-items:center}
& .ps-foot{border-top:1px solid #fff3;padding-top:.8em;font-size:.8em;color:#dbbbd7}
& .ps-foot b{color:#fff}
& .ps-main{flex:1;min-height:0;gap:1.1em}
& .ps-ring{width:42%;height:100%;display:grid;place-items:center;position:relative;container-type:size;text-align:center}
& .ps-ring>svg{position:absolute;width:100%;height:100%}
& .ps-ring>div{font-size:min(10cqw,10cqh)}
& .ps-ring strong{display:block;letter-spacing:-.07em;font-size:2.8em;line-height:1}
& .ps-ring .lucide{animation:psBeat calc(.45s / var(--fg-rate,1))}
@keyframes psBeat{40%{scale:1.4}}
& .ps-plot{flex:1;height:90%;display:flex;flex-direction:column;gap:.4em}
& .ps-track{flex:1;position:relative;background:linear-gradient(#fff3 1px,transparent 1px) 0 0/100% 25%}
& .ps-track svg,& input{width:100%;height:100%;position:absolute;inset:0}
& .ps-track i{position:absolute;top:0;bottom:0;border-left:1px solid}
& .ps-track u{position:absolute;width:.8em;height:.8em;border-radius:50%;border:2px solid #fff;translate:-50% -50%}
& input{opacity:0;cursor:ew-resize;margin:0}
& .ps-track:focus-within{outline:2px solid white}
& .ps-plot button{padding:.45em .21em}
@container (aspect-ratio < 1){& .ps-main{flex-direction:column}& .ps-ring{width:100%;height:50%}& .ps-plot{width:100%}& .ps-foot b{display:block}}
}
@media(prefers-reduced-motion:reduce){.fg-pulsestudio *,.fg-pulsestudio *::before,.fg-pulsestudio *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
