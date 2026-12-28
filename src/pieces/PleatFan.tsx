import { useEffect, useState, useId } from "react"
import { Check, ShoppingBag } from "lucide-react"

export default function PleatFan({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, notify] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => notify(0), 1320)
    return () => window.clearTimeout(t)
  }, [added])

  const id = useId().replace(/:/g, "")
  const [angle, setAngle] = useState(154)
  const [last, setLast] = useState(154)
  const blades = Array.from({ length: 24 }, (_, i) => ((i - 11.5) * 154) / 24)
  const project = (a: number, r: number) =>
    [180 + Math.sin((a * Math.PI) / 180) * r, 194 - Math.cos((a * Math.PI) / 180) * r].join(",")
  const printed = (i: number) => "url(#" + id + "panel" + i + ")"
  return (
    <div className="fg-pleatfan">
      <div className="pc-surface">
        <div className="pf-top">
          <div>
            <small>GIẤY DÓ · NAN TRE</small>
            <strong>Quạt Vân Sơn</strong>
          </div>
          <span>
            26
            <br />
            cm
          </span>
        </div>
        <button
          type="button"
          className="pf-fan"
          aria-label={angle === 14 ? "Xòe quạt" : "Gấp quạt"}
          onClick={() => {
            if (angle === 14) setAngle(last)
            else {
              setLast(angle)
              setAngle(14)
            }
          }}
        >
          <svg viewBox="0 0 360 230" aria-hidden="true">
            <defs>
              <linearGradient id={id + "wood"}>
                <stop stopColor="#68301a" />
                <stop offset=".45" stopColor="#eda85d" />
                <stop offset=".75" stopColor="#ba6a2c" />
                <stop offset="1" stopColor="#643820" />
              </linearGradient>
              <g id={id + "land"}>
                <rect width="360" height="210" fill="#ffe8ba" />
                <circle cx="220" cy="72" r="32" fill="#ec512c" />
                <path
                  d="M0 128 51 98 76 102 121 74 137 76 157 58 171 69 182 68 220 99 265 71 290 90 360 108V205H0"
                  fill="#b6bb95"
                />
                <path
                  d="M0 125 57 113 78 91 89 99 131 69 150 91 167 94 226 125 302 103 360 124V205H0"
                  fill="#698980"
                />
                <path d="M0 119 Q106 137 200 116 T360 114V200H0" fill="#e0d9b3" />
                <path
                  d="M64 119 96 117 137 110 175 113 194 104 228 99 243 83 268 73 272 83 296 86 350 163 58 176"
                  fill="#34645d"
                />
                <path d="M130 80 95 109 111 95 82 113M265 78 256 99 222 109 250 95" fill="#d5d1a7" />
                <path d="M0 114 49 108 74 125 109 125 144 140 Q229 153 290 115L360 140V198H0" fill="#9db5a5" />
                <path d="M0 105 31 111 49 126 78 124 152 155 239 151 298 119 360 130V214H0" fill="#153e3a" />
                {Array.from({ length: 28 }, (_, i) => (
                  <path
                    key={i}
                    fill="#183b32"
                    transform={`translate(${14 + ((i * 41) % 328)} ${151 - 33 * Math.abs(Math.cos(((i * 41) / 328) * Math.PI))}) scale(${0.36 + (i % 5) * 0.1})`}
                    d="M0 -29 -6 -14 -3 -15 -10 -7 -5 -9 -13 1 H13L5 -9 10 -7 3 -15 6 -14Z"
                  />
                ))}
                <path
                  d="M196 69q6 -1 10 4 3 -7 9 -8M218 58q5 -1 8 3 2 -5 8 -7M221 82q2 -1 6 2 3 -5 8 -5M172 50q4 -1 6 2 1 -5 6 -5"
                  fill="none"
                  stroke="#2c2721"
                  strokeWidth="1.5"
                />
                <g fill="#243831" transform="translate(107 110)">
                  <path d="M0 -32 3 -24Q9 -20 15 -21L10 -18H6V-14Q14 -9 20 -10L14 -7H9V6H-9V-7H-14L-20 -10Q-14 -9 -6 -14V-18H-10L-15 -21Q-9 -20 -3 -24Z" />
                  <path d="M-5 4V-3H-2V4M2 4V-3H5V4" fill="#ffb762" />
                </g>
                <circle cx="180" cy="194" r="168" fill="none" stroke="#fff1b5" strokeWidth="2" />
                <circle cx="180" cy="194" r="162" fill="none" stroke="#966223" />
              </g>
              {blades.map((a, i) => (
                <clipPath key={i} id={id + "panel" + i}>
                  <polygon
                    points={[
                      project(a - 3.32, 173),
                      project(a + 3.32, 173),
                      project(a + 3.32, 59),
                      project(a - 3.32, 59),
                    ].join(" ")}
                  />
                </clipPath>
              ))}
            </defs>
            <path
              d="M180 195q-6 13 8 15l-2 14m2 -14 5 14m-5 -14 2 15"
              fill="none"
              stroke="#ffc860"
              strokeWidth="2"
            />
            {blades.map((a, i) => (
              <g key={i} className="pf-blade" style={{ transform: `rotate(${a * (angle / 154 - 1)}deg)` }}>
                <path d={`M180 194L${project(a, 66)}`} stroke="#d69151" strokeWidth="3" />
                <g clipPath={printed(i)}>
                  <use href={"#" + id + "land"} />
                  <rect
                    width="360"
                    height="200"
                    fill={i % 2 ? "#522008" : "#fffbdc"}
                    opacity={i % 2 ? 0.16 : 0.09}
                  />
                </g>
              </g>
            ))}
            {[-1, 1].map((side) => (
              <g key={side} className="pf-blade" style={{ transform: "rotate(" + (side * angle) / 2 + "deg)" }}>
                <rect x="176" y="18" width="8" height="184" rx="3" fill={"url(#" + id + "wood)"} />
                <path d="M180 30v120" stroke="#ffe8ad" opacity=".55" />
              </g>
            ))}
            <circle cx="180" cy="194" r="7" fill="#ffc45b" stroke="#5b2a09" strokeWidth="2" />
            <circle cx="180" cy="194" r="2" fill="#633116" />
          </svg>
        </button>
        <label>
          Độ mở
          <input
            type="range"
            min="14"
            max="154"
            value={angle}
            onChange={(e) => setAngle(+e.target.value)}
            aria-label="Độ mở quạt"
          />
          <output>{angle}°</output>
        </label>
        <div className="pf-bottom">
          385.000 ₫
          <button
            type="button"
            className="buy"
            onClick={() => {
              onAdd?.("Quạt Vân Sơn", "Tre · 26 cm", 385000)
              notify((i) => i + 1)
            }}
            aria-live="polite"
          >
            {added ? (
              <>
                <Check />
                Đã thêm
              </>
            ) : (
              <>
                <ShoppingBag />
                Thêm vào giỏ
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-pleatfan{
 width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;
 font:500 16px/1.15 var(--fg-sans,Inter,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *,& *:before,& *:after{box-sizing:border-box}
 & button{padding:0;border:none;color:inherit;font:inherit;background:none;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation}
 & button:active:not(:disabled){scale:.97}
 & button:focus-visible,& input:focus-visible{outline:2px solid #fff;box-shadow:0 0 0 4px #18202c;outline-offset:0;z-index:3}
 & button:disabled{opacity:.4;cursor:default}
 & button>svg:not([viewBox^="0 0 3"]){width:5cqw;height:5cqw;flex-shrink:0}

 background:radial-gradient(ellipse at 55% 35%,#a3322b,#661a1c 60%,#491416);color:#ffebc1;
 & .pf-top,& .pf-bottom,& label{display:flex;align-items:center;justify-content:space-between;margin-inline:6cqw}
 & .pf-top{margin-top:6cqw}
 & .pf-top small{font:600 3.35cqw var(--fg-mono,monospace);letter-spacing:.17em;color:#ffce81}
 & strong{display:block;font:500 8.65cqw/1.15 var(--fg-serif,serif);letter-spacing:-.045em;margin-top:1.5cqw}
 & .pf-top span{padding:1cqw;border:1px solid currentColor;border-radius:1cqw;font:600 5.2cqw/1.15 serif;color:#ffce81}
 & .pf-fan{width:96%;margin:2.3cqw auto 1cqw}
 & .pf-fan>svg{width:100%;display:block;filter:drop-shadow(0 2cqw 1cqw #340d1299)}
 & .pf-blade{transform-origin:180px 194px;transition:transform .55s cubic-bezier(.18,.74,.29,1.06)}
 &:has(input:active) .pf-blade{transition:none}
 & label{gap:4cqw;font-size:4cqw;height:10cqw}
 & output{font:500 4cqw var(--fg-mono,monospace);width:11cqw;text-align:right}
 & input{margin:0;min-width:0;flex:1;appearance:none;height:9cqw;border:none;cursor:ew-resize;background:linear-gradient(#ffcc80,#ffcc80) center / 100% 2px no-repeat}
 & input::-webkit-slider-thumb{appearance:none;width:6.6cqw;height:6.6cqw;background:radial-gradient(circle,#8f2513 18%,#fce2a2 21% 53%,#6c2118 57% 63%,#ffce81 68%);border-radius:50%;box-shadow:0 1px 4px #30000077}
 & input::-moz-range-thumb{width:6cqw;height:6cqw;background:#ffce81;border:2px solid #651611;border-radius:50%}
 & .pf-bottom{margin-top:3.5cqw;padding-top:4cqw;border-top:1px solid #ffce8155;font:500 6cqw var(--fg-serif,serif)}
 & .buy{border-radius:1.5cqw;height:11.8cqw;width:43cqw;gap:2cqw;background:#ffe4ab;color:#531315;font:650 4cqw var(--fg-sans,sans-serif)}
 & .buy:hover{background:#fff6da}
 @container product (aspect-ratio > 1) {
  & .pf-top,& label,& .pf-bottom{position:absolute;left:60%;right:5%;margin:0}
  & .pf-fan{position:absolute;left:1%;top:50%;width:56%;margin:0;translate:0 -50%;aspect-ratio:360/230}
  & .pf-fan::before{content:"";position:absolute;pointer-events:none;z-index:-1;width:min(46cqw,87cqh);aspect-ratio:1;border-radius:50%;border:1px solid #ffca7533;box-shadow:0 0 0 .8cqh #ffca750e,inset 0 0 0 3cqh #ffca7506;background:radial-gradient(#e092542b,#ffa06510)}
  & .pf-top{top:11%;align-items:flex-start}
  & .pf-top small{display:block;font-size:2cqw;letter-spacing:.1em}
  & strong{font-size:4.98cqw;margin-top:2.8cqh}
  & .pf-top span{padding:.55cqw;font-size:2.55cqw;border-radius:.55cqw}
  & label{top:39%;display:grid;grid-template-columns:1fr auto;gap:0;font-size:2.55cqw;height:auto}
  & output{grid-column:2;grid-row:1;font-size:2.55cqw;width:auto;color:#ffce81}
  & input{grid-column:1/-1;width:100%;height:10cqh}
  & input::-webkit-slider-thumb{width:4cqw;height:4cqw}
  & input::-moz-range-thumb{width:4cqw;height:4cqw}
  & .pf-bottom{bottom:8%;padding-top:3cqh;font-size:3.5cqw;flex-direction:column;align-items:stretch;gap:3cqh}
  & .buy{width:100%;height:14cqh;font-size:2.5cqw;gap:1.3cqw;border-radius:.85cqw}
  & .buy>svg:not([viewBox^="0 0 3"]){width:3cqw;height:3cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-pleatfan *,.fg-pleatfan *::before,.fg-pleatfan *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
