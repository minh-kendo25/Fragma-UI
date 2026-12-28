import { useEffect, useState, useId } from "react"
import { Check, ShoppingCart } from "lucide-react"

export default function LoomRug({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, notify] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => notify(0), 1320)
    return () => window.clearTimeout(t)
  }, [added])

  const id = useId().replace(/:/g, "")
  const [cm, cut] = useState(180)
  const x = 46 + (cm - 120) * 0.36
  const price = 7000 * cm
  const paint = (label: string) => "url(#" + id + label + ")"
  return (
    <div className="fg-loomrug">
      <div className="pc-surface">
        <div className="lr-room">
          <svg viewBox="0 0 360 262" aria-hidden="true">
            <defs>
              <pattern
                id={id + "planks"}
                patternUnits="userSpaceOnUse"
                width="188"
                height="44"
                patternTransform="rotate(-14)"
              >
                <rect width="188" height="44" fill="#dbb78c" />
                <path d="M0 0H188V22H0Z" fill="#f1cca3" />
                <path d="M0 0H188M0 22H188M60 22V44M147 0V22" stroke="#947354" strokeWidth="1.4" fill="none" />
                {Array.from({ length: 12 }, (_, j) => (
                  <path
                    key={j}
                    fill="none"
                    stroke={j % 2 ? "#83502c" : "#fff8d9"}
                    opacity=".22"
                    strokeWidth=".6"
                    d={`M0 ${j * 3.7}q44 ${j % 2 ? 6 : -3} 90 0t98 0`}
                  />
                ))}
              </pattern>
              <pattern id={id + "cotton"} patternUnits="userSpaceOnUse" width="4" height="4">
                <path stroke="#fffaf1" opacity=".24" d="M1 0V4M0 3H4" />
                <path stroke="#190f09" opacity=".25" d="M3 0V4M0 1H4" />
              </pattern>
              <pattern id={id + "cloth"} patternUnits="userSpaceOnUse" width="136" height="144" x="20" y="58">
                <rect width="136" height="144" fill="#9e3927" />
                {[0, 1].map((i) => (
                  <g key={i} transform={i ? "translate(136 144) rotate(180)" : ""}>
                    <rect width="136" height="3" y="4" fill="#211d22" />
                    <path fill="#e9b764" d="M0 20 22 6 44 20 68 6 92 20 114 6 136 20Z" />
                    <path fill="#121e22" d="M0 30 24 52 48 30 68 47 88 30 112 52 136 30V72H0" />
                    <path fill="#f5d8ac" d="M0 40 30 72H0" />
                    <path fill="#de7342" d="M0 51 20 72H0" />
                    <path fill="#e9b764" d="M26 72 68 25 110 72Z" />
                    <path fill="#2d433a" d="M34 72 68 38 102 72Z" />
                    <path fill="#faf0d8" d="M44 72 68 45 92 72Z" />
                    <path fill="#bd4531" d="M54 72 68 55 82 72Z" />
                    <rect width="136" height="2" y="22" fill="#fff1c5" />
                  </g>
                ))}
                <rect width="136" height="144" fill={paint("cotton")} />
              </pattern>
              <linearGradient id={id + "roll"}>
                <stop stopColor="#1e0c05" stopOpacity=".7" />
                <stop offset=".24" stopColor="white" stopOpacity=".05" />
                <stop offset=".62" stopColor="#fffcd7" stopOpacity=".52" />
                <stop offset="1" stopColor="#2e150b" stopOpacity=".68" />
              </linearGradient>
              <linearGradient id={id + "light"} x2=".28" y2="1">
                <stop stopColor="#2f200b" stopOpacity=".3" />
                <stop offset=".36" stopColor="#fffbdc" stopOpacity=".12" />
                <stop offset="1" stopColor="#241300" stopOpacity=".15" />
              </linearGradient>
            </defs>
            <rect width="360" height="262" fill={paint("planks")} />
            <path d="M0 42 360 185V202L0 59ZM83 0 360 110V122L51 0" fill="#664a36" opacity=".15" />
            <rect
              className="lr-fabric"
              x="28"
              y="65"
              width={x * 3.6 - 28}
              height="145"
              fill="#512a13"
              opacity=".48"
            />
            <path stroke="#fff3cc" strokeWidth="9" strokeDasharray="2.5 1" d="M22 59V202" />
            <rect className="lr-fabric" x="26" y="58" width={x * 3.6 - 26} height="144" fill={paint("cloth")} />
            <g className="lr-roll" style={{ transform: `translateX(${x * 3.6}px)` }}>
              <rect x="-14" width="43" y="56" height="155" rx="10" fill="#351d0f" opacity=".5" />
              <rect x="-18" width="36" y="52" height="147" rx="6" fill={paint("cloth")} />
              <rect x="-18" width="36" y="52" height="147" rx="6" fill={paint("roll")} />
              <ellipse cy="198" rx="18" ry="6" fill="#ad5134" stroke="#502619" />
              {[14, 10, 6, 3].map((r) => (
                <ellipse key={r} cy="198" rx={r} ry={r * 0.3} fill="none" stroke="#401f12" />
              ))}
            </g>
            <rect width="360" height="262" fill={paint("light")} />
            <g transform="translate(334 -18) rotate(14)">
              {Array.from({ length: 14 }, (_, j) => (
                <path
                  key={j}
                  d="M0 0 Q-20 36 0 88 Q21 36 0 0"
                  fill={["#4b6437", "#33512a", "#253f2c"][j % 3]}
                  transform={`rotate(${j * 26}) scale(${0.77 + (j % 4) / 9})`}
                />
              ))}
            </g>
            <path stroke="#4d2b19" fill="none" d={`M26 230v10m0 -5H${x * 3.6}m0 -5v10`} />
          </svg>
        </div>
        <div className="lr-content">
          <div className="lr-head">
            <strong>Thảm Mộc</strong>
            <small>DỆT TAY</small>
          </div>
          <label>
            Khổ thảm <output>80 × {cm} cm</output>
          </label>
          <input
            type="range"
            min="120"
            max="240"
            step="10"
            value={cm}
            onChange={(e) => {
              cut(+e.target.value)
              notify(0)
            }}
            aria-label="Chiều dài thảm"
            aria-valuetext={cm + " cm"}
          />
          <div className="lr-foot">
            <span>{price.toLocaleString("vi-VN")} ₫</span>
            <button
              type="button"
              className="buy"
              aria-live="polite"
              onClick={() => {
                onAdd?.("Thảm Mộc", "80 × " + cm + " cm", price)
                notify((i) => i + 1)
              }}
            >
              {added ? (
                <>
                  <Check />
                  Đã thêm
                </>
              ) : (
                <>
                  <ShoppingCart />
                  Thêm vào giỏ
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-loomrug{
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

 background:#f3ece3;color:#332519;
 & .lr-room svg{display:block;width:100%}
 & .lr-content{margin:3cqw 6cqw 0}
 & .lr-head,& .lr-foot,& label{display:flex;align-items:center;justify-content:space-between}
 & strong{font:600 8.6cqw/1.15 var(--fg-serif,serif);letter-spacing:-.045em}
 & small{font:700 3.1cqw var(--fg-mono,monospace);color:#94422c;letter-spacing:.09em;border:1px solid currentColor;padding:1.2cqw}
 & label{font-size:4cqw;margin-top:2.5cqw}
 & output{font-weight:650;font-variant-numeric:tabular-nums}
 & .lr-fabric{transition:width .28s ease-out}
 & .lr-roll{transition:transform .28s ease-out}
 &:has(input:active) .lr-roll,&:has(input:active) .lr-fabric{transition:none}
 & input{display:block;width:100%;height:10cqw;margin:0;appearance:none;cursor:ew-resize;border:none;
 background:linear-gradient(#724237,#724237) center / 100% 1px no-repeat,
 repeating-linear-gradient(90deg,#94613c 0 1px,transparent 1px calc(100% / 12)) center / calc(100% - 6cqw) 4cqw no-repeat}
 & input::-webkit-slider-thumb{appearance:none;width:6cqw;height:8cqw;border-radius:1cqw;background:linear-gradient(90deg,#973c25 43%,#ffeac5 43% 57%,#973c25 57%);border:1cqw solid #973c25;box-shadow:0 1px 2px #40140044}
 & input::-moz-range-thumb{width:5cqw;height:7cqw;background:#973c25;border-radius:1cqw;border:none}
 & .lr-foot{margin-top:1.8cqw;font-size:5.7cqw;font-weight:700;letter-spacing:-.04em}
 & .buy{gap:1.7cqw;width:43cqw;height:12cqw;background:#973c25;color:white;font-size:4cqw;border-radius:6cqw}
 & .buy:hover{background:#6e291d}
 @container product (aspect-ratio > 1) {
   & .lr-room{position:absolute;top:50%;left:3%;width:50%;translate:0 -50%;overflow:hidden;border-radius:1.4cqw;box-shadow:0 1.5cqw 2.5cqw #46200e2b}
   & .lr-content{position:absolute;inset:0 4% 0 auto;margin:0;width:39%;container-type:inline-size;display:flex;flex-direction:column;justify-content:center}
   & .lr-head{flex-direction:column-reverse;gap:3cqw;align-items:flex-start}
   & strong{font-size:17cqw}
   & small{font-size:5.75cqw;padding:1.7cqw 2.5cqw}
   & label{font-size:6.2cqw;margin-top:9cqw}
   & input{height:15cqw}
   & input::-webkit-slider-thumb{width:8cqw;height:11cqw}
   & input::-moz-range-thumb{width:8cqw;height:11cqw}
   & .lr-foot{flex-direction:column;align-items:stretch;gap:4cqw;margin-top:4cqw;font-size:10cqw}
   & .buy{width:100%;height:18cqw;font-size:7.5cqw;gap:3cqw}
   & .buy>svg:not([viewBox^="0 0 3"]){width:8cqw;height:8cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-loomrug *,.fg-loomrug *::before,.fg-loomrug *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
