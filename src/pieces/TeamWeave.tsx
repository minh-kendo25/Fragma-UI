import { useState } from "react"
import { MoveLeft, MoveRight, CalendarRange } from "lucide-react"
const dates = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const jobs = [
  { name: "Elliot", title: "Concept", days: 3, color: "#f5c181" },
  { name: "Jade", title: "Prototype", days: 3, color: "#c8bcff" },
  { name: "Nora", title: "Copy", days: 2, color: "#97d9ae" },
  { name: "Leo", title: "QA", days: 2, color: "#ffabab" },
  { name: "Cam", title: "Ship", days: 1, color: "#a4d8f8" },
]
export default function TeamWeave() {
  const [starts, schedule] = useState([0, 1, 2, 2, 4]),
    [active, select] = useState(2)
  const item = jobs[active]
  const last = starts[active] + item.days
  function shift(delta: number) {
    schedule(starts.map((n, i) => (i === active ? n + delta : n)))
  }
  const load = dates.map(
    (_, i) => jobs.filter((j, k) => starts[k] <= i && starts[k] + j.days > i).length,
  )
  const overloaded = load.filter((n) => n > 3).length
  return (
    <div className="fg-teamweave">
      <div className="db" lang="en">
        <div className="tw-head">
          <b>
            <CalendarRange /> Sprint 14
          </b>
          <span>June 15 – 19</span>
          <strong style={{ color: overloaded ? "#bb3608" : "#295540" }}>
            {overloaded ? overloaded + " over capacity" : "On track"}
          </strong>
        </div>
        <div className="tw-plan">
          <div className="tw-dates">
            <b>Team</b>
            {dates.map((d, i) => (
              <span key={d} style={{ color: load[i] > 3 ? "#af3000" : undefined }}>
                {d}
                <small>{load[i]} / 3</small>
              </span>
            ))}
          </div>
          {jobs.map(({ name, title, days, color }, i) => (
            <div className="tw-row" key={name}>
              <b>{name}</b>
              <div>
                <button
                  type="button"
                  aria-label={name + " " + title + " from " + dates[starts[i]]}
                  aria-pressed={active === i}
                  style={{ left: starts[i] * 20 + "%", width: days * 20 + "%", background: color }}
                  onClick={() => select(i)}
                >
                  {title}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="tw-foot">
          <span aria-live="polite">
            {item.name} · {dates[starts[active]]}
            {item.days > 1 ? " – " + dates[last - 1] : ""}
          </span>
          <button
            type="button"
            disabled={!starts[active]}
            aria-label="Move earlier"
            onClick={() => shift(-1)}
          >
            <MoveLeft /> Earlier
          </button>
          <button
            type="button"
            disabled={last === 5}
            aria-label="Move later"
            onClick={() => shift(1)}
          >
            Later <MoveRight />
          </button>
        </div>
      </div>
      <style>{`.fg-teamweave{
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
background:#faf9f5;color:#241e3b;
& .db{padding:.85em 1.15em;gap:.55em}
& .tw-head,& .tw-foot,& .tw-row,& .tw-dates{display:flex;align-items:center}
& .tw-head{gap:1em}
& .tw-head span,& .tw-head strong{font-size:.83em}
& .tw-head strong{margin-left:auto}
& .tw-plan{display:flex;flex:1;flex-direction:column;min-height:0}
& .tw-dates{text-align:center;font-size:.85em}
& .tw-dates span{flex:1;font-weight:700}
& .tw-dates small{display:block;font-size:.8em;font-weight:500}
& .tw-dates b,& .tw-row b{width:17%;text-align:left}
& .tw-row{flex:1;border-bottom:1px solid #28163a19}
& .tw-row b{font-size:.85em}
& .tw-row>div{background:linear-gradient(to right,#28163a24 1px,transparent 1px) 0 0/20% 100%;height:100%;flex:1;position:relative}
& .tw-row button{position:absolute;top:12%;height:76%;font-weight:700;font-size:.79em;border-radius:.55em;transition:left calc(.33s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.8,.3,1.15));border:1px solid #0001}
& .tw-row button[aria-pressed=true]{box-shadow:0 0 0 2px #241e3b,inset .65em 0 #0002}
& .tw-foot{gap:.6em;font-weight:700;font-size:.83em}
& .tw-foot span{margin-right:auto}
& .tw-foot button{padding:.6em 1em;background:#241e3b;color:white;border-radius:2em}
@container (aspect-ratio < 1){& .db{padding:1em .8em;gap:1em}& .tw-foot{flex-wrap:wrap}& .tw-foot span{width:100%}& .tw-foot button{flex:1;font-size:1.2em}& .tw-row button{height:58%;top:21%}}
}
@media(prefers-reduced-motion:reduce){.fg-teamweave *,.fg-teamweave *::before,.fg-teamweave *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
