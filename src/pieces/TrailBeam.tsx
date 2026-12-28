import { useState, useEffect, useId } from "react"
import { Check, Plus, Power } from "lucide-react"
export default function TrailBeam({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, ack] = useState(0)
  useEffect(() => {
    if (!added) return
    const timeout = window.setTimeout(() => ack(0), 1400)
    return () => window.clearTimeout(timeout)
  }, [added])

  const uid = useId(),
    p = (k: string) => `url(#${uid + k})`
  const [on, power] = useState(true),
    [angle, aim] = useState(42)
  return (
    <div className="fg-trailbeam" data-on={on}>
      <div className="pc-surface">
        <svg className="tb-scene" viewBox="0 0 360 360" aria-hidden>
          <defs>
            <linearGradient id={uid + "night"} x2="0" y2="1">
              <stop stopColor="#091720" />
              <stop offset=".55" stopColor="#245362" />
              <stop offset="1" stopColor="#0f3240" />
            </linearGradient>
            <linearGradient id={uid + "mist"} x2="0" y2="1">
              <stop stopColor="#e3ffc4" stopOpacity="0" />
              <stop offset=".5" stopColor="#eaffcd" stopOpacity=".25" />
              <stop offset=".95" stopColor="#fbffcd" stopOpacity=".93" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <linearGradient id={uid + "body"}>
              <stop stopColor="#19292d" />
              <stop offset=".09" stopColor="#445359" />
              <stop offset=".27" stopColor="#778d94" />
              <stop offset=".36" stopColor="#455056" />
              <stop offset=".42" stopColor="#252e30" />
              <stop offset=".7" stopColor="#111a20" />
              <stop offset=".96" stopColor="#35444c" />
              <stop offset="1" stopColor="#58767b" />
            </linearGradient>
            <linearGradient id={uid + "brass"}>
              <stop stopColor="#b96014" />
              <stop offset=".28" stopColor="#fff6b3" />
              <stop offset=".47" stopColor="#f1a132" />
              <stop offset=".88" stopColor="#94411c" />
              <stop offset="1" stopColor="#efa342" />
            </linearGradient>
            <pattern width="5" height="5" patternUnits="userSpaceOnUse" id={uid + "grip"}>
              <path d="M0 0L5 5M0 5L5 0" stroke="#091421" strokeWidth="1.2" opacity=".68" />
            </pattern>
            <radialGradient id={uid + "glow"}>
              <stop stopColor="#ffffc8" />
              <stop offset="1" stopColor="#c6ff68" stopOpacity="0" />
            </radialGradient>
            <path
              id={uid + "tree"}
              d="M0 0L-5 17L-2 16L-9 28L-4 27L-13 40L-7 39L-16 55H-2V64H2V55H16L7 39L13 40L4 27L9 28L2 16L5 17Z"
            />
            <g id={uid + "wild"}>
              {Array.from({ length: 29 }, (_, i) => (
                <use
                  href={"#" + uid + "tree"}
                  key={i}
                  transform={`translate(${i * 13},${175 + ((i * 31) % 36)}) scale(${0.46 + ((i * 7) % 10) / 18})`}
                />
              ))}
              <path d="M0 200Q56 224 135 205T260 212L360 170V360H0Z" />
              <g transform="translate(213 179)">
                <path d="M-24 3L-29 -3L-21 -1Q-7 -4 4 1L13 -9L16 -18L24 -16L29 -10L19 -10L15 1L8 11L9 27L6 27L3 12L-13 12L-18 21L-17 29H-20L-23 20L-20 11Z" />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  d="M18 -16L10 -24L9 -31M11 -23L4 -25L1 -30M20 -17L24 -26L24 -34M24 -25L29 -29L31 -33M24 -27L20 -31"
                />
              </g>
              {[3, 32, 58, 102, 148, 278, 301, 320, 354].map((x, i) => (
                <use
                  key={x}
                  href={"#" + uid + "tree"}
                  transform={`translate(${x},${[100, 129, 157, 196, 188, 133, 92, 139, 107][i]}) scale(${[2.2, 2, 1.35, 1, 1.2, 1.8, 2.4, 1.7, 1.9][i]})`}
                />
              ))}
            </g>
            <clipPath id={uid + "cone"}>
              <path d="M-72 -265L72 -265L24 0H-24Z" transform={`translate(123 259) rotate(${angle})`} />
            </clipPath>
          </defs>
          <path fill={p("night")} d="M0 0H360V360H0Z" />
          {Array.from({ length: 72 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 61) % 360}
              cy={(i * i * 37) % 152}
              r={i % 8 === 0 ? 1.35 : 0.65}
              fill="#fff"
              opacity=".72"
            />
          ))}
          <circle cx="275" cy="103" r="29" fill="#fffbcf" />
          <path d="M0 153L42 126L84 154L155 102L184 131L205 118L254 157L306 91L360 143V265H0Z" fill="#3c6872" />
          <path
            d="M107 137L155 102L184 131L161 119L164 132L145 119L146 125Z M272 134L306 91L338 121L316 113L308 117L303 111Z"
            fill="#9bb5b7"
          />
          <path d="M0 137L68 172L108 152L146 175L173 154L240 190L287 162L360 128V267H0Z" fill="#184151" />
          <g color="#091e27" fill="currentColor">
            <use href={"#" + uid + "wild"} />
          </g>
          <g className="tb-light" clipPath={p("cone")}>
            <path
              d="M-72 -265L72 -265L24 0H-24Z"
              fill={p("mist")}
              transform={`translate(123 259) rotate(${angle})`}
            />
            <g color="#a9c679" fill="currentColor">
              <use href={"#" + uid + "wild"} />
            </g>
            {Array.from({ length: 45 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 37) % 360}
                cy={120 + ((i * 59) % 144)}
                r={i % 4 ? 0.8 : 1.5}
                fill="#fff4a8"
              />
            ))}
          </g>
          <g transform={`translate(123 259) rotate(${angle})`}>
            <ellipse className="tb-light" rx="76" ry="45" fill={p("glow")} />
            <rect x="-18" y="31" width="36" height="103" rx="5" fill={p("body")} stroke="#081214" />
            <rect x="-18" y="72" width="36" height="53" rx="4" fill={p("grip")} />
            <path d="M-31 4H31V24L19 44H-19L-31 24Z" fill={p("body")} stroke="#102328" />
            <rect x="-32" y="-3" width="64" height="10" rx="3" fill={p("brass")} />
            <ellipse rx="29" ry="3" cy="-2" fill={on ? "#fcffd4" : "#99a0a4"} />
            {[10, 16, 22, 63, 68, 123, 128].map((y) => (
              <rect
                key={y}
                x={y < 30 ? -32 : -19}
                y={y}
                width={y < 30 ? 64 : 38}
                height="4"
                rx="2"
                fill={p("body")}
                stroke="#0b1215"
                strokeWidth=".9"
              />
            ))}
            <circle cy="48" r="11" fill={p("brass")} />
            <circle cy="48" r="8" fill="#172228" />
            <circle cy="48" r="4" fill={on ? "#c0fd7c" : "#506963"} />
          </g>
        </svg>
        <header>
          <small>ĐÈN PIN DÃ NGOẠI</small>
          <div>TrailBeam</div>
        </header>
        <button
          type="button"
          className="tb-power"
          aria-label="Bật đèn"
          aria-pressed={on}
          onClick={() => power(!on)}
        >
          <Power />
        </button>
        <label>
          Hướng chiếu <output>{angle}°</output>
          <input
            aria-label="Hướng chiếu"
            type="range"
            min="-9"
            max="63"
            value={angle}
            onChange={(e) => {
              aim(Number(e.target.value))
              power(true)
            }}
          />
        </label>
        <footer>
          <div>
            <small>1.200 LM / IP67</small>
            <strong>1.250.000 ₫</strong>
          </div>
          <button
            type="button"
            className="buy"
            onClick={() => {
              onAdd?.("TrailBeam", "1.200 lm", 1250000)
              ack((v) => v + 1)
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
                <Plus />
                Thêm vào giỏ
              </>
            )}
          </button>
        </footer>
      </div>
      <style>{`
.fg-trailbeam{
position:relative;overflow:hidden;isolation:isolate;container-type:inline-size;width:100%;height:auto;box-sizing:border-box;border-radius:var(--fg-radius,20px);font:500 16px/1.25 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *, & *:before, & *:after{box-sizing:border-box}
& button{border:none;cursor:pointer;padding:0;appearance:none;font:inherit;color:inherit;background:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
& button:focus-visible,& input:focus-visible{outline:2px solid #ffe958;outline-offset:1px;box-shadow:0 0 0 5px #1c1c1c;z-index:5}
& button:active{scale:.97}
& .buy{display:flex;align-items:center;justify-content:center;gap:1.9cqw;font-weight:670;letter-spacing:-.04em;white-space:nowrap}
& .buy svg{width:5cqw;height:5cqw}
background:#091e27;color:#f7ffed;
& .tb-scene{position:absolute;top:0;left:0;width:100%;height:auto;z-index:-1}
& .tb-light{transition:opacity .16s}
&[data-on=false] .tb-light{opacity:0}
& header{position:absolute;top:5cqw;left:6cqw;font:bold 9cqw/1.1 var(--fg-sans,Arial);letter-spacing:-.06em}
& small{display:block;font:600 3.2cqw var(--fg-mono,monospace);color:#caff80;letter-spacing:.05em;margin-bottom:1cqw}
& .tb-power{position:absolute;right:6cqw;top:6cqw;background:#152933;color:white;border-radius:50%;border:1px solid #fff7;width:13cqw;height:13cqw;display:grid;place-items:center;transition:box-shadow .22s}
& .tb-power svg{width:6cqw;height:6cqw}
& .tb-power[aria-pressed=true]{background:#caff80;color:#091e27;box-shadow:0 0 9cqw #caff8055}
& label{position:absolute;top:77cqw;right:6cqw;width:50cqw;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;font-size:3.7cqw}
& output{font:500 3.75cqw var(--fg-mono,monospace);color:#caff80}
& input{width:100%;margin:0;height:12cqw;accent-color:#caff80;cursor:ew-resize}
& footer{position:absolute;bottom:0;height:26cqw;width:88%;left:6%;border-top:1px solid #ffffff42;display:flex;align-items:center;justify-content:space-between}
& footer small{color:#aad0ce;font-size:3.1cqw}
& strong{font-size:5.6cqw;letter-spacing:-.05em;display:block}
& .buy{background:#caff80;color:#081920;width:45cqw;height:15cqw;border-radius:2.6cqw;font-size:4cqw}
& .buy:hover{background:#ddffa4}
 @container product (aspect-ratio > 1) {
   & .tb-scene{top:auto;bottom:0;width:min(59cqw,118cqh);mask-image:linear-gradient(to top,#000 81%,transparent),linear-gradient(90deg,#000 80%,transparent);mask-composite:intersect}
   & header{left:57%;top:10%;font-size:7.4cqw}
   & small{font-size:2.45cqw}
   & .tb-power{top:6%;right:auto;left:4%;width:9cqw;height:9cqw}
   & .tb-power svg{width:4.2cqw;height:4.2cqw}
   & label{top:40%;width:39%;right:4%;font-size:2.7cqw}
   & output{font-size:2.7cqw}
   & input{height:8cqw}
   & footer{inset:auto 4% 6% auto;height:31%;width:39%;flex-direction:column;align-items:stretch;justify-content:space-evenly}
   & footer div{display:flex;align-items:center;justify-content:space-between}
   & footer small{margin:0;font-size:2.05cqw}
   & strong{font-size:3.45cqw}
   & .buy{width:100%;height:7.5cqw;border-radius:1.4cqw;font-size:3cqw}
   & .buy svg{width:3.5cqw;height:3.5cqw}
 }
}

@media(prefers-reduced-motion:reduce){.fg-trailbeam *,.fg-trailbeam *::before,.fg-trailbeam *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
