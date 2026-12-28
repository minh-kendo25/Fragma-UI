import { useState, useId, useRef, useEffect } from "react"
import { Lightbulb, CarFront, Rotate3D } from "lucide-react"
type Point = [number, number, number]
export default function ApexGarage({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const uid = useId()
  const [angle, rotate] = useState(33),
    [doors, open] = useState(false),
    [beam, light] = useState(true)
  const drag = useRef<{ origin: number; angle: number; pointer: number } | null>(null)
  const [swing, setSwing] = useState(0)
  const position = useRef(0)
  useEffect(() => {
    const target = Number(doors),
      from = position.current
    if (target === from) return
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position.current = target
      setSwing(target)
      return
    }
    let id = 0
    const start = performance.now()
    function tick(now: number) {
      const t = Math.min(1, (Math.max(0, now - start) * speed) / 360)
      position.current = from + (target - from) * t * t * (3 - 2 * t)
      setSwing(position.current)
      if (t < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [doors, paused, speed])
  const a = (angle * Math.PI) / 180,
    s = Math.sin(a),
    c = Math.cos(a)
  const project = ([x, y, z]: Point) =>
    [160 + c * x + s * z, 112 - 0.94 * y + (-s * x + c * z) * 0.34].join(",")
  const paint = (color: string, ...points: Point[]) => (
    <polygon
      stroke="#172125"
      strokeOpacity=".24"
      strokeWidth=".45"
      fill={color}
      points={points.map(project).join(" ")}
    />
  )
  const silver = "url(#" + uid + "s)",
    tint = "url(#" + uid + "t)"
  function side(q: number) {
    // Pivot each door around its front hinge, projecting the free edge at the current yaw.
    const sin = Math.sin(swing * 0.75),
      cos = Math.cos(swing * 0.75)
    function door(color: string, ...points: Point[]) {
      return paint(
        color,
        ...points.map(([x, y, z]): Point => [
          -51 + (x + 51) * cos - (z - 41) * sin,
          y,
          q * (41 + (x + 51) * sin + (z - 41) * cos),
        ]),
      )
    }
    return (
      <g>
        {paint(
          "#293235",
          [-131, 10, q * 38],
          [123, 10, q * 38],
          [127, 27, q * 41],
          [-130, 24, q * 41],
        )}
        {paint(
          silver,
          [-130, 13, 39 * q],
          [-130, 30, 39 * q],
          [-95, 44, 39 * q],
          [-51, 44, 39 * q],
          [77, 46, 39 * q],
          [124, 45, 39 * q],
          [132, 38, 39 * q],
          [129, 21, 39 * q],
          [75, 16, 39 * q],
          [-35, 13, 39 * q],
        )}
        {paint("#949fa2", [-51, 44, 39 * q], [1, 67, 33 * q], [57, 65, 32 * q], [99, 45, 39 * q])}
        {paint(tint, [-42, 42, 40 * q], [3, 64, 34 * q], [54, 62, 33 * q], [79, 45, 40 * q])}
        {[-83, 84].map((x) => (
          <g key={x}>
            {paint(
              "#161f25",
              [x - 9, 2, q * 29],
              [x - 9, 2, q * 42],
              [x - 9, 20, q * 42],
              [x - 9, 20, q * 29],
            )}
            {paint(
              "#161f25",
              [x + 9, 2, q * 29],
              [x + 9, 2, q * 42],
              [x + 9, 20, q * 42],
              [x + 9, 20, q * 29],
            )}
            <g
              transform={
                "translate(" +
                project([x, 22, 42 * q]) +
                ") matrix(" +
                c +
                " " +
                -0.34 * s +
                " 0 .94 0 0)"
              }
            >
              <circle r="21.5" fill="#151d24" />
              <circle r="17.5" fill="#343e4c" stroke="#cbd9dd" strokeWidth="1.8" />
              <circle r="12.5" stroke="#111922" strokeWidth="4" fill="#7e8987" />
              <rect x="8" y="-7" width="5" height="14" rx="2" fill="#ff5a29" />
              {Array.from({ length: 10 }, (_, i) => (
                <path
                  key={i}
                  d="M-2 0L-4 16 0 16 2 2Z"
                  fill="#bac9ca"
                  transform={"rotate(" + i * 36 + ")"}
                />
              ))}
              <circle r="4.6" stroke="#ebf5f8" fill="#112329" />
            </g>
          </g>
        ))}
        {paint("#1f2930", [-51, 44, 41 * q], [-49, 15, 41 * q], [34, 16, 41 * q], [43, 44, 41 * q])}
        {door(silver, [-51, 44, 41], [-49, 15, 41], [34, 16, 41], [43, 44, 41])}
        {door(tint, [-42, 44, 41], [3, 64, 35], [40, 63, 35], [43, 44, 41])}
        {door("#37404a", [21, 38, 41], [34, 38, 41], [34, 36, 41], [21, 36, 41])}
        {door("#43505b", [-36, 44, 42], [-30, 50, 49], [-22, 49, 49], [-23, 43, 43])}
      </g>
    )
  }
  const face = s > 0 ? -1 : 1
  const back = Math.sign(c) || 1
  const end = face * 130
  return (
    <div className="fg-apexgarage">
      <div className="db" lang="en">
        <div className="ag-head">
          <b>
            APEX<span> / 01</span>
          </b>
          <span className="code">EV • 82% ▰▰▰▰▱</span>
        </div>
        <svg
          className="ag-stage"
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { origin: e.clientX, angle, pointer: e.pointerId }
          }}
          onPointerMove={(e) => {
            const start = drag.current
            if (!start || start.pointer !== e.pointerId) return
            const delta =
              ((e.clientX - start.origin) * 360) / e.currentTarget.getBoundingClientRect().width
            rotate(((Math.round(start.angle + delta) % 360) + 360) % 360)
          }}
          onLostPointerCapture={(e) => {
            if (e.pointerId === drag.current?.pointer) drag.current = null
          }}
          viewBox="0 0 320 177"
          role="img"
          aria-label="Rotating silver sports coupe"
        >
          <defs>
            <linearGradient id={uid + "s"} x2=".2" y2="1">
              <stop stopColor="#b0c3ce" />
              <stop offset=".26" stopColor="#fff" />
              <stop offset=".48" stopColor="#a7b5bf" />
              <stop offset=".79" stopColor="#627584" />
              <stop offset="1" stopColor="#cbdce5" />
            </linearGradient>
            <linearGradient id={uid + "t"} x2=".3" y2="1">
              <stop stopColor="#16242e" />
              <stop offset=".56" stopColor="#516b7d" />
              <stop offset=".59" stopColor="#273541" />
              <stop offset="1" stopColor="#10202e" />
            </linearGradient>
            <linearGradient
              id={uid + "beam"}
              gradientUnits="userSpaceOnUse"
              x1={160 - 130 * c}
              y1={87 + 44 * s}
              x2={160 - 222 * c}
              y2={112 + 75 * s}
            >
              <stop stopColor="#ffffde" stopOpacity=".96" />
              <stop offset="1" stopColor="#fffce0" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={uid + "d"}>
              <stop stopColor="#111b2f" stopOpacity=".8" />
              <stop offset="1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse
            cx="160"
            cy="111"
            rx={24 + 127 * Math.hypot(c, 0.34 * s)}
            ry="42"
            transform={"rotate(" + (-Math.atan2(0.34 * s, c) * 180) / Math.PI + " 160 111)"}
            fill={"url(#" + uid + "d)"}
          />
          {beam &&
            [-1, 1].map((q) => (
              <polygon
                key={q}
                points={(
                  [
                    [-130, 27, 31 * q],
                    [-220, 0, q * 68],
                    [-220, 0, 2 * q],
                  ] as Point[]
                )
                  .map(project)
                  .join(" ")}
                fill={"url(#" + uid + "beam)"}
              />
            ))}
          {side(-back)}
          {paint(
            silver,
            [-130, 30, -39],
            [-130, 30, 39],
            [-95, 44, 39],
            [-51, 44, 39],
            [-51, 44, -39],
            [-95, 44, -39],
          )}
          {paint(
            silver,
            [57, 65, -32],
            [57, 65, 32],
            [99, 45, 39],
            [131, 39, 39],
            [131, 39, -39],
            [99, 45, -39],
          )}
          {paint(tint, [57, 65, -29], [57, 65, 29], [96, 46, 33], [96, 46, -33])}
          {paint(tint, [-51, 44, -39], [-51, 44, 39], [1, 67, 33], [1, 67, -33])}
          {paint(silver, [1, 67, -33], [1, 67, 33], [57, 65, 32], [57, 65, -32])}
          {[-1, 1].map((q) => (
            <g key={q}>
              {paint("#ffffff85", [-127, 31, 29 * q], [-51, 45, 20 * q], [-94, 45, 22 * q])}
            </g>
          ))}
          {paint(
            silver,
            [end, 12, -38],
            [end, 12, 38],
            [end, s > 0 ? 30 : 40, 39],
            [end, s > 0 ? 30 : 40, -39],
          )}
          {paint("#142332", [end, 12, -37], [end, 12, 37], [end, 23, 31], [end, 23, -31])}
          {[-1, 1].map((q) => (
            <g key={q}>
              {paint(
                s > 0 ? (beam ? "#fffece" : "#243448") : "#ec3e18",
                [end, 25, q * 18],
                [end, 29, q * 39],
                [end, 24, q * 38],
                [end, 23, q * 21],
              )}
            </g>
          ))}
          {side(back)}
        </svg>
        <div className="ag-bottom">
          <button type="button" aria-pressed={doors} onClick={() => open(!doors)}>
            <CarFront /> {doors ? "Close" : "Open"} doors
          </button>
          <label>
            <Rotate3D />
            <input
              aria-label="Rotate car"
              type="range"
              min="0"
              max="360"
              value={angle}
              onChange={(e) => rotate(Number(e.target.value))}
            />
            <span style={{ width: "2.6em" }}>{angle}°</span>
          </label>
          <button type="button" aria-pressed={beam} onClick={() => light(!beam)}>
            <Lightbulb /> Lights
          </button>
        </div>
      </div>
      <style>{`.fg-apexgarage{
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
background:radial-gradient(ellipse at center,#f3f8fd,#9bb6c7);color:#182c37;
& .db{padding:1em}
& .ag-head,& .ag-bottom,& label{display:flex;align-items:center;justify-content:space-between}
& .ag-head b{font:italic 1000 1.55em/.9 Arial,sans-serif;letter-spacing:-.07em}
& .ag-head b span{font-size:.65em;font-weight:500}
& .ag-stage{width:100%;flex:1;min-height:0;overflow:visible;touch-action:pan-y;cursor:grab;user-select:none}
& .ag-stage:active{cursor:grabbing}
& .ag-head span{margin-left:.3em}
@container (aspect-ratio > 1.9){& .ag-stage{transform:scale(1.13)}}
& .ag-bottom{gap:.8em;font-weight:700}
& button{padding:.7em .9em;background:#ffffff91;border-radius:5em;font-size:.86em;transition:background calc(.22s / var(--fg-rate,1))}
& button[aria-pressed=true]{background:#162936;color:white}
& label{gap:.4em;flex:1;font-size:.85em;justify-content:center;font-variant-numeric:tabular-nums}
& input{accent-color:#1b3547;min-width:0;width:50%;height:2.2em;cursor:ew-resize}
@container (aspect-ratio < 1){& .ag-bottom{display:grid;grid-template-columns:1fr 1fr}& label{grid-area:1 / 1 / 2 / 3}& .ag-head{padding-top:1em}& button{font-size:1em}}
}
@media(prefers-reduced-motion:reduce){.fg-apexgarage *,.fg-apexgarage *::before,.fg-apexgarage *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
