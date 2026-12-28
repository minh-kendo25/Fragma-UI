import { useState } from "react"
import { Globe2, ArrowUpRight } from "lucide-react"
const colors = ["#cbdffa", "#a6cdfb", "#80aaf6", "#517ce2", "#2e4bbb", "#152d74"]
const channels = ["Search", "Social", "Direct"]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const visits = channels.map((_, k) =>
  days.map((_, i) =>
    Array.from({ length: 6 }, (_, j) =>
      Math.round(
        12 +
          (1 + Math.cos(i * 1.12 - j * 1.6 + k * 3)) * 35 +
          (j < 2 ? 0 : 130 * Math.abs(Math.sin(i * 1.4 + k + j * 0.7))),
      ),
    ),
  ),
)
export default function VisitorTides() {
  const [channel, filter] = useState(0),
    [day, choose] = useState(3)
  const matrix = visits[channel]
  const totals = matrix.map((row) => row.reduce((n, i) => n + i, 0))
  const peak = matrix[day].indexOf(Math.max(...matrix[day]))
  const total = totals.reduce((n, i) => n + i, 0)
  return (
    <div className="fg-visitortides">
      <div className="db" lang="en">
        <div className="vt-heading">
          <span>
            <Globe2 /> Audience
          </span>
          <b>
            Weekly report <ArrowUpRight />
          </b>
        </div>
        <div className="vt-content">
          <div className="vt-summary">
            <div>
              <strong>{total.toLocaleString("en-US")}</strong>
              <div>visits this week</div>
            </div>
            <div className="vt-sources">
              {channels.map((name, i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={i === channel}
                  onClick={() => filter(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="vt-peak" aria-live="polite">
              <b>
                {days[day]} · {totals[day]} visits
              </b>
              <small>
                Peak {peak * 4}:00 – {(peak + 1) * 4}:00
              </small>
            </div>
          </div>
          <div className="vt-matrix">
            <div className="code">
              {["00", "04", "08", "12", "16", "20"].map((t) => (
                <span key={t}>{t}h</span>
              ))}
              <i />
            </div>
            {days.map((d, i) => (
              <button
                type="button"
                key={d}
                aria-label={d + " " + totals[i] + " visits"}
                aria-pressed={i === day}
                onClick={() => choose(i)}
              >
                {matrix[i].map((v, k) => (
                  <span
                    key={k}
                    style={{
                      background: colors[Math.min(5, Math.floor(v / 38))],
                      transitionDelay: (i + k) * 12 + "ms",
                    }}
                    title={v + " visits"}
                  >
                    {i === day && k === peak && <i />}
                  </span>
                ))}
                <b>{d[0]}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`.fg-visitortides{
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
background:#e9f3ff;color:#172e72;
& .db{padding:1.05em 1.2em;gap:.8em}
& .vt-heading{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #172e7250;padding-bottom:.75em;font-weight:bold}
& .vt-heading b{font:italic 1.05em Georgia,serif}
& .vt-content{display:flex;gap:1em;flex:1;min-height:0}
& .vt-summary{width:39%;display:flex;flex-direction:column;justify-content:space-between}
& .vt-summary strong{font:normal 3.35em/1.15 Georgia,serif;display:block;margin-bottom:.07em;letter-spacing:-.065em}
& .vt-sources{display:flex;flex-wrap:wrap;gap:.32em}
& .vt-sources button{border:1px solid #1e3e8f60;border-radius:1.6em;font-size:.79em;padding:.52em .88em}
& .vt-sources button[aria-pressed=true]{background:#183078;color:white}
& .vt-peak{font-size:.9em}
& .vt-peak small{display:block;margin-top:.33em}
& .vt-matrix{flex:1;display:flex;gap:.3em}
& .vt-matrix>*{display:grid;grid-template-rows:repeat(6,1fr) 1.4em;gap:.28em}
& .vt-matrix .code{font-size:.7em;grid-template-rows:repeat(6,1fr) 2em}
& .vt-matrix button{flex:1;min-width:0}
& .vt-matrix span{border-radius:.3em;display:grid;place-items:center;transition:background calc(.29s / var(--fg-rate,1))}
& .vt-matrix button[aria-pressed=true] span{box-shadow:inset 0 0 0 1.5px #08204e}
& .vt-matrix span i{width:.56em;height:.56em;border-radius:100%;background:#ffde6b;border:1px solid #172e72}
& .vt-matrix button b{font-size:.79em;align-self:end}
@container (aspect-ratio < 1){& .vt-content{flex-direction:column}& .vt-summary{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:.8em;align-items:center}& .vt-sources{grid-row:2;grid-column:span 2}& .vt-sources button{flex:1;font-size:.93em}}
}
@media(prefers-reduced-motion:reduce){.fg-visitortides *,.fg-visitortides *::before,.fg-visitortides *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
