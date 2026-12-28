import { useState, useId } from "react"
import { Lightbulb, House, Minus, Plus } from "lucide-react"
const watts = [42, 12, 28]
// Project the three exposed faces of each furnishing in the same axonometric space.
function box(x: number, y: number, z: number, w: number, d: number, h: number, fill: string) {
  const p = (i: number, j: number, k: number) =>
    x + i - y - j - 12 + "," + ((x + i + y + j) * 0.51 - z - k)
  const a = p(0, 0, h),
    b = p(w, 0, h),
    c = p(w, d, h),
    e = p(0, d, h)
  return (
    <g fill={fill}>
      <path d={"M" + a + "L" + b + " " + c + " " + e + "Z"} />
      <path
        d={"M" + e + "L" + c + " " + p(w, d, 0) + " " + p(0, d, 0) + "Z"}
        style={{ filter: "brightness(.84)" }}
      />
      <path
        d={"M" + c + "L" + b + " " + p(w, 0, 0) + " " + p(w, d, 0) + "Z"}
        style={{ filter: "brightness(.65)" }}
      />
    </g>
  )
}
export default function LanternHouse() {
  const uid = useId()
  const [room, focusRoom] = useState(0),
    [lit, setLit] = useState([true, false, true]),
    [temps, adjust] = useState([23, 20, 22])
  const power = lit.reduce((sum, on, i) => sum + (on ? watts[i] : 0), 0)
  const change = (d: number) => adjust(temps.map((t, i) => (i === room ? t + d : t)))
  const toggleLight = (index: number) => {
    focusRoom(index)
    setLit((old) => old.map((on, i) => (i === index ? !on : on)))
  }
  const wall = "#e8dac8",
    linen = "#fff6e2"
  const areas = ["Lounge", "Bedroom", "Kitchen"]
  return (
    <div className="fg-lanternhouse">
      <div className="db" lang="en">
        <div className="lh-visual">
          <div className="lh-head">
            <b>
              <House /> Loft 04
            </b>
            <span className="code">{power} W · LIGHTS</span>
          </div>
          <svg
            viewBox="-165 -85 330 270"
            aria-label="Cutaway apartment with three lighting zones"
            role="group"
          >
            <defs>
              <radialGradient id={uid}>
                <stop stopColor="#fff3ad" />
                <stop offset="1" stopColor="#ffb833" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="0" cy="82" rx="139" ry="60" fill="#071b15" opacity=".22" />
            <g
              className="lh-floor"
              style={{
                transform: ["translate(4px,-5px)", "translate(5px,4px)", "translate(-5px,3px)"][
                  room
                ],
              }}
            >
              {box(0, 0, -10, 160, 135, 10, "#765539")}
              {Array.from({ length: 18 }, (_, i) => (
                <g key={i}>{box(0, 7.5 * i, -1, 160, 7.32, 1, i % 2 ? "#dcb488" : "#e5be90")}</g>
              ))}
              {box(0, 0, 0, 160, 4, 53, wall)}
              {box(0, 0, 0, 4, 135, 53, wall)}
              {Array.from({ length: 5 }, (_, i) => (
                <g key={i}>
                  {box(4, 10 + i * 21, 12, 1, 19, 36, "#86a9a6")}
                  {box(5, 10 + i * 21, 26, 1, 19, 1, wall)}
                  {box(5, 10 + i * 21, 12, 2, 19, 1, linen)}
                </g>
              ))}
              {box(5, 4, 0, 70, 5, 24, "#76442a")}
              {box(9, 10, 0, 46, 47, 9, "#a3794e")}
              {box(9, 10, 9, 46, 47, 5, linen)}
              {box(10, 24, 14, 44, 33, 2, "#8b9876")}
              {[12, 33].map((i) => (
                <g key={i}>{box(i, 12, 14, 18, 10, 4, linen)}</g>
              ))}
              {box(59, 10, 0, 13, 13, 13, "#c68b54")}
              {box(64, 15, 13, 3, 3, 8, "#402615")}
              {box(61, 12, 19, 9, 9, 7, "#ffcf71")}
              {box(79, 4, 0, 3, 51, 42, wall)}
              {[85, 103, 121, 139].map((i) => (
                <g key={i}>
                  {box(i, 5, 0, 17, 15, 19, "#35655a")}
                  {box(i, 5, 31, 17, 9, 16, "#b37a4f")}
                </g>
              ))}
              {box(84, 5, 19, 74, 16, 2, linen)}
              {box(111, 7, 21, 21, 12, 1, "#342f28")}
              {box(104, 38, 0, 47, 16, 18, "#a76540")}
              {box(102, 36, 18, 51, 20, 3, linen)}
              {[110, 133].map((i) => (
                <g key={i}>
                  {box(i, 60, 0, 8, 8, 12, "#5a3821")}
                  {box(i - 1, 59, 12, 10, 10, 2, "#f1a544")}
                </g>
              ))}
              {box(5, 65, 0, 53, 3, 32, wall)}
              {box(28, 78, 0, 90, 48, 1, "#fbefd5")}
              {box(16, 76, 0, 22, 51, 11, "#c7572c")}
              {box(15, 75, 3, 6, 53, 19, "#e47443")}
              {[77, 94, 111].map((i) => (
                <g key={i}>{box(21, i, 11, 17, 16, 4, "#ff9b60")}</g>
              ))}
              {box(38, 110, 0, 26, 17, 13, "#ed794a")}
              {box(59, 84, 1, 24, 17, 8, "#996548")}
              {box(57, 82, 9, 28, 21, 2, "#c98953")}
              {box(61, 85, 11, 8, 12, 2, linen)}
              {box(126, 77, 0, 9, 47, 13, "#8f5836")}
              {box(129, 81, 13, 2, 38, 24, "#282e2c")}
              {box(139, 117, 0, 12, 12, 12, linen)}
              {[0, 1, 2, 3, 4].map((i) => (
                <ellipse
                  key={i}
                  cx="22"
                  cy="97"
                  rx="4"
                  ry="13"
                  fill={i % 2 ? "#46715d" : "#254939"}
                  transform={"rotate(" + (i * 36 - 72) + " 22 105)"}
                />
              ))}
              {[
                [-48, 66],
                [0, 5],
                [86, 44],
              ].map(([x, y], i) => (
                <g key={x} className="lh-zone" style={{ opacity: lit[i] ? 1 : 0 }}>
                  <ellipse cx={x} cy={y} rx="68" ry="45" fill={"url(#" + uid + ")"} />
                </g>
              ))}
              {[
                [-44, 58],
                [0, 5],
                [80, 45],
              ].map(([x, y], i) => (
                <g
                  key={x}
                  transform={"translate(" + x + "," + y + ")"}
                  role="button"
                  aria-label={"Toggle " + areas[i] + " on floor plan"}
                  aria-pressed={lit[i]}
                  tabIndex={0}
                  onClick={() => toggleLight(i)}
                  onKeyDown={(e) => {
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault()
                      if (!e.repeat) toggleLight(i)
                    }
                  }}
                >
                  <circle r="24" fill="transparent" />
                  <circle
                    r="10"
                    opacity=".84"
                    fill={lit[i] ? "#ffca5b" : "#163b33"}
                    stroke={i === room ? "#fffcdd" : "transparent"}
                    strokeWidth="2"
                  />
                  <path
                    d="M-2 2Q-8-5 0-6Q8-5 2 2ZM-2 5H2"
                    fill="none"
                    strokeWidth="1.8"
                    stroke={lit[i] ? "#542f10" : "#f9f5d6"}
                  />
                </g>
              ))}
            </g>
          </svg>
        </div>
        <div className="lh-controls">
          <div className="lh-rooms">
            {areas.map((r, i) => (
              <button type="button" key={r} aria-pressed={room === i} onClick={() => focusRoom(i)}>
                {r}
              </button>
            ))}
          </div>
          <div className="lh-temp">
            <button
              type="button"
              aria-label="Cooler"
              disabled={temps[room] <= 16}
              onClick={() => change(-1)}
            >
              <Minus />
            </button>
            <div>
              <strong>{temps[room]}°</strong>
              <div className="code">TARGET °C</div>
            </div>
            <button
              type="button"
              aria-label="Warmer"
              disabled={temps[room] >= 30}
              onClick={() => change(1)}
            >
              <Plus />
            </button>
          </div>
          <button
            type="button"
            className="lh-light"
            aria-pressed={lit[room]}
            onClick={() => toggleLight(room)}
          >
            <Lightbulb /> {areas[room]} light <i />
          </button>
        </div>
      </div>
      <style>{`.fg-lanternhouse{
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
background:#163b33;color:#f9f4dd;
& .db{flex-direction:row}
& .lh-visual{position:relative;min-height:0;flex:1;background:radial-gradient(ellipse at 54% 70%,#406955,transparent 75%)}
& .lh-head{position:absolute;top:.85em;left:1em;right:1em;display:flex;align-items:center;justify-content:space-between}
& .lh-visual svg[viewBox^="-"]{position:absolute;inset:13% 0 0;width:100%;height:87%;overflow:visible}
& .lh-floor{transition:transform calc(.4s / var(--fg-rate,1))}
& .lh-floor [role=button]{cursor:pointer;touch-action:manipulation}& .lh-floor [role=button]:hover circle+circle{stroke:white}& .lh-zone{mix-blend-mode:soft-light;transition:opacity calc(.35s / var(--fg-rate,1))}
& .lh-controls{width:45%;background:#f5f0db;color:#173a31;display:flex;flex-direction:column;padding:1.1em .8em;justify-content:space-around}
& .lh-rooms{display:flex;justify-content:space-around;border-bottom:1px solid #163b3338}
& .lh-rooms button{font-size:.76em;padding:.8em .1em;border-bottom:2px solid transparent;opacity:.7}
& .lh-rooms button[aria-pressed=true]{border-color:currentColor;opacity:1;font-weight:800}
& .lh-temp{display:flex;align-items:center;justify-content:space-between;text-align:center}
& .lh-temp strong{font:500 3.5em/1.2 var(--fg-sans,Inter,Arial,sans-serif);letter-spacing:-.08em}
& .lh-temp button{border-radius:50%;width:2.1em;height:2.1em;border:1px solid #163b3366}
& .lh-light{padding:.8em;border-radius:.7em;display:flex;gap:.4em;align-items:center;font-size:.9em;background:#d8d4bf}
& .lh-light i{margin-left:auto;border:1px solid;border-radius:2em;width:2.1em;padding:.1em}
& .lh-light i:after{content:"";display:block;border-radius:50%;background:#163b33;width:.8em;height:.8em;transition:transform .22s}
& .lh-light[aria-pressed=true]{background:var(--fg-accent,#ffc05f)}
& .lh-light[aria-pressed=true] i:after{transform:translateX(100%)}
@container (aspect-ratio < 1){& .db{flex-direction:column}& .lh-controls{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:.8em;padding:.7em}& .lh-rooms{grid-column:span 2}& .lh-rooms button{font-size:.94em}& .lh-temp strong{font-size:2.5em}& .lh-temp .code{font-size:.6em}& .lh-light{font-size:.82em}}
}
@media(prefers-reduced-motion:reduce){.fg-lanternhouse *,.fg-lanternhouse *::before,.fg-lanternhouse *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
