import { useEffect, useId, useState } from "react"
import { Check, Plus, Power, Sun } from "lucide-react"

export default function FoldLight({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = useId()
  const paint = (n: string) => "url(#" + id + n + ")"
  const [level, setLevel] = useState(76)
  const [on, setOn] = useState(true)
  const [done, setDone] = useState(0)
  const shine = on ? level / 100 : 0
  useEffect(() => {
    if (!done) return
    const timer = window.setTimeout(() => setDone(0), 1300)
    return () => window.clearTimeout(timer)
  }, [done])
  function fill(n: string, colors: string[], kind: "x" | "y" | "rad" = "x") {
    const stops = colors.map((c, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />)
    if (kind === "rad") return <radialGradient id={id + n}>{stops}</radialGradient>
    return (
      <linearGradient id={id + n} x2={kind === "y" ? "0%" : "100%"} y2={kind === "y" ? "100%" : "0%"}>
        {stops}
      </linearGradient>
    )
  }
  // Shade ribs share an elliptical contour. Alternating faces fold towards or away from the bulb.
  function rib(a: number) {
    const x = Math.cos(a),
      y = Math.sin(a)
    return [
      [242 + x * 32, 76 + y * 6],
      [242 + x * 136, 166 + y * 23],
      [242 + x * 116, 201 + y * 22],
      [242 + x * 57, 253 + y * 13],
    ]
  }
  const folds = Array.from({ length: 66 }, (_, i) => {
    const left = rib((i * Math.PI) / 66),
      right = rib(((i + 1) * Math.PI) / 66)
    const path = left
      .concat(right.reverse())
      .map((p) => p.join(","))
      .join(" ")
    const opacity = (i % 2 ? 0.22 : 0.04) + 0.09 * Math.cos((i * Math.PI) / 66)
    return (
      <polygon key={i} points={path} opacity={Math.max(0.02, opacity)} fill={i % 2 ? "#552711" : "#fffef1"} />
    )
  })

  return (
    <div className="fg-foldlight">
      <div className="pc-surface">
        <svg aria-hidden="true" className="room" viewBox="0 0 400 500">
          <defs>
            {fill("wall", ["#e2d5c4", "#cbb79d", "#ad9175", "#9d795d"])}
            {fill("ledge", ["#b29a81", "#ccb598", "#ebd4b3", "#c0a180"])}
            {fill("metal", ["#231b17", "#896545", "#e9c38b", "#6d4a2f", "#2b1913"])}
            {fill("paper", ["#897868", "#d6c8b7", "#f5e8d1", "#c2ad91", "#82644e"])}
            {fill("cove", ["#ffefd2", "#ffeabda8", "#ffd68911", "#fcc88700"], "rad")}
            {fill("shine", ["#fffff4", "#fff4bf", "#ffdc8d", "#ffb862", "#da7431"], "rad")}
            {fill("pool", ["#fffedc", "#ffdd97d2", "#ffb06055", "#f9ad6500"], "rad")}
            {fill("down", ["#fb972200", "#f8962433", "#b4510e44", "#783b1350"], "y")}
            {fill("book", ["#ede0c8", "#c7ad8e", "#90765e"], "y")}
            <filter id={id + "soft"} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <filter id={id + "blur"} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="15" />
            </filter>
            <clipPath id={id + "cone"}>
              <path d="M210 76Q242 70 274 76L378 166L358 201L299 253Q242 279 185 253L126 201L106 166Z" />
            </clipPath>
            <clipPath id={id + "plaster"}>
              <path d="M0 0H400V325H0Z" />
            </clipPath>
          </defs>
          <rect width="400" height="500" fill={paint("wall")} />
          <g clipPath={paint("plaster")}>
            <path d="M0 0H115V325H0Z" fill="#fff6e0" opacity=".11" />
            <path d="M115 0V325" stroke="#fff8e9" opacity=".33" />
            <g filter={paint("soft")} fill="#493526" opacity=".24">
              <path d="M-25 204L425 -20V-95L-25 128Z M-25 236L425 12V30L-25 254Z M-25 298L425 74V84L-25 308Z M-25 356L425 132V185L-25 409Z" />
            </g>
            <path d="M-10 340L305 43L394 57L100 350Z" fill="#3d2213" opacity=".27" filter={paint("blur")} />
            <ellipse className="beam" cx="239" cy="194" rx="310" ry="329" fill={paint("cove")} opacity={shine} />
            <path
              className="beam"
              d="M192 237L72 358H399L292 237Z"
              fill="#ffd989"
              opacity={shine * 0.58}
              filter={paint("blur")}
            />
          </g>
          <rect y="325" width="400" height="113" fill={paint("ledge")} />
          <path d="M0 325H400" stroke="#fff8d6" opacity=".42" />
          <ellipse className="beam" cx="253" cy="357" rx="174" ry="53" fill={paint("pool")} opacity={shine} />
          <g transform="translate(-15 303) rotate(4)">
            <path d="M0 33H171L116 66H0Z" fill="#3f210f" opacity=".66" filter={paint("soft")} />
            <path d="M0 20H147V41L104 53H0Z" fill="#713c28" />
            <path d="M0 36H104L147 21V39L104 51H0Z" fill={paint("book")} />
            <path d="M0 21H147L104 36H0Z" fill="#ab5330" />
            <path d="M0 34H104L147 20M0 53H104L147 41" fill="none" stroke="#77351b" strokeWidth="2" />
            <path d="M0 -6H129V19L96 31H0Z" fill="#363629" />
            <path d="M96 8L128 -5V17L96 28Z" fill={paint("book")} />
            <path d="M0 -7H129L96 8H0Z" fill="#535643" />
            <text x="26" y="23" fill="#ead5ae" fontSize="12" letterSpacing="2" fontFamily="Georgia,serif">
              FORMA
            </text>
          </g>

          <path d="M242 -2V77" stroke="#362b24" strokeWidth="3.3" />
          <path d="M241 -2V77" stroke="#ab8566" strokeWidth=".9" />
          <path d="M234 75V54Q242 51 250 54V75Z" fill={paint("metal")} />
          <ellipse cx="242" cy="75" rx="29" ry="6" fill="#604a32" />
          <ellipse cx="242" cy="252" rx="57" ry="14" fill="#694935" />
          <ellipse className="beam" cx="242" cy="252" rx="55" ry="13" fill="#fffbce" opacity={shine} />
          <g clipPath={paint("cone")}>
            <rect x="105" y="66" width="275" height="210" fill={paint("paper")} />
            <ellipse
              className="beam"
              cx="243"
              cy="177"
              rx="176"
              ry="144"
              fill={paint("shine")}
              opacity={Math.sqrt(shine)}
            />
            <path d="M105 166Q242 212 379 166V280H105Z" fill={paint("down")} />
            <path d="M125 201Q242 246 359 201V277H125Z" fill="#703417" opacity=".12" />
            <path
              d="M106 166Q242 212 378 166M126 201Q242 245 358 201"
              stroke="#fff9dd"
              strokeWidth="1.5"
              fill="none"
            />
            {folds}
            <ellipse
              className="beam"
              cx="249"
              cy="161"
              rx="133"
              ry="130"
              fill={paint("pool")}
              opacity={shine * 0.78}
            />
          </g>
          <path d="M185 253Q242 279 299 253" fill="none" stroke="#84603d" strokeWidth=".8" />
          <rect width="400" height="410" fill="#3b271f" className="beam" opacity={(1 - shine) * 0.22} />
        </svg>

        <div className="label">
          <strong>Nếp</strong>
          <span>Đèn thả giấy dó</span>
        </div>
        <div className="control">
          <button
            type="button"
            className="power"
            aria-pressed={on}
            aria-label="Nguồn đèn"
            onClick={() => setOn(!on)}
          >
            <Power />
          </button>
          <input
            aria-label="Độ sáng"
            aria-valuetext={on ? level + "%" : "Tắt"}
            type="range"
            min="0"
            max="100"
            value={on ? level : 0}
            style={{ backgroundSize: 100 * shine + "% 100%" }}
            onChange={(e) => {
              const v = Number(e.target.value)
              if (v) setLevel(v)
              setOn(v > 0)
            }}
          />
          <Sun aria-hidden="true" />
          <output>{on ? level + "%" : "Tắt"}</output>
        </div>
        <div className="order">
          <div>
            <small>Ø 45 cm · E27</small>
            <div>1.450.000 ₫</div>
          </div>
          <button
            type="button"
            className="buy"
            onClick={() => {
              onAdd?.("Nếp", "Giấy dó · Ø 45 cm", 1450000)
              setDone((n) => n + 1)
            }}
          >
            <span aria-live="polite" key={done}>
              {done ? (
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
            </span>
          </button>
        </div>
      </div>
      <style>{`
.fg-foldlight{
  position:relative;width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;isolation:isolate;overflow:hidden;container-type:inline-size;color:#322215;background:#f3eadb;font-family:var(--fg-sans,Inter,system-ui,sans-serif);
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
  & .room{display:block;position:absolute;inset:0;width:100%;height:100%}
  & .beam{transition:opacity calc(.24s / var(--fg-rate,1)) ease}
  &:has(input:active) .beam{transition-duration:50ms}
  & .label{position:absolute;left:6cqw;top:6cqw;display:grid;gap:2cqw}
  & .label strong{font:500 15cqw/1 var(--fg-serif,"Fraunces Variable",Fraunces,"Times New Roman",serif);letter-spacing:-.07em;margin-left:-.4cqw}
  & .label span{font:560 3.9cqw/1.3 var(--fg-sans,Inter,sans-serif);letter-spacing:-.04em}
  & button{background:none;border:0;color:inherit;padding:0;cursor:pointer;display:grid;place-items:center;font:inherit;transition:transform .15s}
  & button:active{transform:scale(.93)}
  & :focus-visible{outline:2px solid #83360c;outline-offset:2px}
  & .order{position:absolute;bottom:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:5cqw 6cqw;background:#f6efe2;border-top:1px solid #3b2d1b33;font:600 5.4cqw/1.15 var(--fg-sans,Inter,sans-serif);letter-spacing:-.04em}
  & .order small{display:block;font:500 3.3cqw/1.4 var(--fg-sans,Inter,sans-serif);letter-spacing:.025em;margin-bottom:.4cqw}
  & .buy{width:42cqw;height:12.5cqw;color:#fff9e8;border-radius:9cqw;background:#38271b;font:610 3.7cqw/1 var(--fg-sans,Inter,sans-serif);letter-spacing:-.03em}
  & .buy span{display:flex;gap:1.6cqw;align-items:center;animation:FoldLightConfirm calc(.32s / var(--fg-rate,1)) ease-out both}
  & .buy svg{width:4.6cqw;height:4.6cqw}
  & .control{position:absolute;right:5.5cqw;bottom:28cqw;display:flex;gap:2.6cqw;align-items:center;border-radius:8cqw;padding:1.4cqw 3.6cqw 1.4cqw 1.4cqw;background:#fff9ecee;box-shadow:0 .8cqw 3cqw #5934192b;font:610 3.35cqw/1 var(--fg-sans,Inter,sans-serif);font-variant-numeric:tabular-nums}
  & .control output{width:9.5cqw;text-align:right}
  & .power{border-radius:50%;width:10cqw;height:10cqw;box-shadow:0 0 0 1px #33271940}
  & .power[aria-pressed=true]{background:#362314;color:#ffefd4}
  & .control svg{width:4.55cqw;height:4.55cqw}
  & input[type=range]{margin:0;width:27cqw;appearance:none;height:1cqw;border:0;padding:0;cursor:pointer;background:#d5c7b2 linear-gradient(#a14d16,#a14d16) no-repeat;border-radius:9cqw;box-sizing:content-box;border-block:4.1cqw solid transparent;background-clip:padding-box}
  & input::-webkit-slider-thumb{appearance:none;border-radius:50%;background:#fffdf7;border:.45cqw solid #944d21;box-shadow:0 .3cqw .8cqw #8d602d50;width:4.6cqw;height:4.6cqw}
  & input::-moz-range-thumb{border-radius:50%;background:#fffdf7;border:.45cqw solid #944d21;width:4cqw;height:4cqw}
 @container product (aspect-ratio > 1) {
  & .room{width:max(54%,96cqh);height:auto;left:min(0px,54% - 96cqh)}
  & .label{left:59%;top:6%;gap:.8cqw}
  & .label strong{font-size:min(12cqw,21cqh)}
  & .label span{font-size:2.7cqw}
  & .control{right:5%;bottom:44%;padding:.85cqw 1.5cqw .85cqw .85cqw;gap:1.5cqw;width:36%;font-size:2.3cqw}
  & .power{width:6.6cqw;height:6.6cqw;flex:none}
  & .control svg{width:3.1cqw;height:3.1cqw}
  & input[type=range]{min-width:0;flex:1;width:auto;border-block-width:2cqw}
  & input::-webkit-slider-thumb{width:3.4cqw;height:3.4cqw}
  & input::-moz-range-thumb{width:3.4cqw;height:3.4cqw}
  & .control output{width:7.2cqw}
  & .order{inset:60% 5% 6% 59%;padding:2.5cqh 0 0;flex-direction:column;align-items:stretch;background:none;font-size:3.35cqw}
  & .order small{font-size:2cqw;margin:0}
  & .buy{width:100%;height:14cqh;font-size:2.55cqw}
  & .buy svg{width:3cqw;height:3cqw}
 }
}
@keyframes FoldLightConfirm{from{opacity:.1;transform:translateY(.5em)}to{opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.fg-foldlight *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
