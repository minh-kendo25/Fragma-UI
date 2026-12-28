import { useEffect, useState, useId } from "react"
import { Check, Minus, Plus, ShoppingBag } from "lucide-react"

export default function BloomWrap({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, notify] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => notify(0), 1320)
    return () => window.clearTimeout(t)
  }, [added])

  const id = useId().replace(/:/g, "")
  const [qty, setQty] = useState(7)
  const price = qty * 45000
  function change(to: number) {
    setQty(to)
    notify(0)
  }
  const stems = [
    [157, 82, 0, 1.1],
    [233, 97, 1, 0.95],
    [123, 132, 2, 1.14],
    [194, 136, 0, 1],
    [92, 76, 3, 0.93],
    [257, 147, 3, 0.87],
    [207, 44, 2, 0.84],
    [274, 64, 0, 0.83],
    [143, 36, 1, 0.78],
    [71, 120, 1, 0.93],
    [172, 172, 3, 0.82],
    [296, 113, 2, 0.73],
  ]
  const flowers = [
    ["#ef5a24", "#ffae35", "#6d260f", 15],
    ["#5038ac", "#9376f9", "#ffb319", 8],
    ["#f6c22d", "#fffde3", "#af5313", 21],
    ["#a4163f", "#ff6383", "#330d26", 6],
  ] as const
  return (
    <div className="fg-bloomwrap">
      <div className="pc-surface">
        <header>
          <span>Bó hoa Nắng</span>
          <small>
            TIỆM
            <br />
            HOA
          </small>
        </header>
        <svg viewBox="0 0 360 258" className="bw-art" aria-hidden="true">
          <defs>
            {flowers.map(([base, light, core, num], s) => (
              <g key={s} id={id + "bloom" + s}>
                <linearGradient id={id + "petal" + s} x2="0" y2="1">
                  <stop stopColor={light} />
                  <stop offset=".84" stopColor={base} />
                </linearGradient>
                {Array.from({ length: num }, (_, i) => (
                  <g
                    transform={`rotate(${(i * 360) / num}) scale(${s === 3 ? 1.65 : s === 1 ? 1.55 : s === 2 ? 0.68 : 0.88} ${1 - Math.sin(i * 4) * 0.07})`}
                    key={i}
                  >
                    <path
                      fill={"url(#" + id + "petal" + s + ")"}
                      stroke={base}
                      strokeWidth=".65"
                      d={
                        s === 3
                          ? "M0 1C-8 -1 -24 -39 -5 -37Q0 -43 8 -37C23 -36 10 -1 0 1"
                          : "M0 1C-3 -4 -19 -42 -3 -36Q7 -44 9 -31Q10 -20 0 1"
                      }
                    />
                    <path
                      d="M0 -7Q-4 -25 1 -33M1 -10 6 -28"
                      stroke={base}
                      opacity=".6"
                      fill="none"
                      strokeWidth=".7"
                    />
                  </g>
                ))}
                <circle r={s === 0 ? 16 : 12} fill={core} />
                {Array.from({ length: 32 }, (_, i) => (
                  <circle
                    key={i}
                    cx={1 + Math.sqrt(i) * (s === 0 ? 2.55 : 1.9)}
                    r={i % 2 ? 1.6 : 1.15}
                    fill={i % 3 ? light : base}
                    transform={"rotate(" + i * 137.5 + ")"}
                  />
                ))}
              </g>
            ))}
            <g id={id + "leaf"}>
              <path d="M0 0Q-20 -12 1 -56Q21 -11 0 0" fill="#377452" />
              <path d="M0 0Q21 -11 1 -56Z" fill="#164938" />
              <path d="M0 0Q3 -16 1 -46" fill="none" stroke="#acc879" />
            </g>
            <pattern
              id={id + "stripes"}
              width="10"
              height="10"
              patternTransform="rotate(18)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="10" height="10" fill="#f5e7d1" />
              <rect width="3" height="10" fill="#e9c5ac" />
            </pattern>
          </defs>
          <path d="M109 89 190 36 262 90 200 218 169 215Z" fill="#be9270" />
          {stems.slice(0, qty).map(([x, y], j) => (
            <path
              key={j}
              d={`M${x} ${y} Q${x} ${y + 48} ${172 + j * 2} 218L${162 + j * 4} ${251 - Math.sin(j) * 7}`}
              fill="none"
              stroke={j % 2 ? "#3f7836" : "#1e4a30"}
              strokeWidth="4"
            />
          ))}
          {[
            [-58, 113, 116],
            [-88, 123, 96],
            [-21, 115, 63],
            [11, 179, 69],
            [49, 225, 87],
            [87, 245, 122],
            [113, 253, 156],
            [-75, 153, 149],
            [-48, 137, 164],
            [8, 226, 93],
            [113, 213, 180],
            [34, 161, 104],
            [-16, 253, 97],
          ].map(([a, x, y], j) => (
            <use
              key={j}
              href={"#" + id + "leaf"}
              transform={`translate(${x} ${y}) rotate(${a}) scale(${1 + (j % 3) * 0.15})`}
            />
          ))}
          <path d="M162 219 87 138 127 122 205 205 199 226Z" fill="#c6a386" />
          <path d="M187 203 92 140 125 123 198 198Z" fill="#f7e6d1" />
          <path d="M154 214 235 133 276 163 194 229Z" fill={"url(#" + id + "stripes)"} />
          <path d="M154 214 189 185 202 225Z" fill="#fef6de" />
          {stems.slice(0, qty).map(([x, y, type, scale], j) => (
            <g key={j} transform={`translate(${x} ${y}) rotate(${j * 43}) scale(${scale})`}>
              <use className="bw-spring" href={"#" + id + "bloom" + type} />
            </g>
          ))}
          <path d="M159 215 200 220 196 229 165 225Z" fill="#973853" />
          <path
            d="M179 222Q141 207 132 221Q130 238 179 222Q206 203 222 216Q231 236 179 222M179 222Q152 232 138 251M179 222Q199 229 223 241"
            fill="none"
            stroke="#cc224d"
            strokeWidth="4"
          />
          <circle cx="179" cy="222" r="6" fill="#af123e" />
        </svg>
        <div className="bw-action">
          <div className="bw-counter">
            <button
              type="button"
              aria-label="Bớt một cành"
              className="bw-minus"
              disabled={qty === 3}
              onClick={() => change(qty - 1)}
            >
              <Minus />
            </button>
            <output>{qty} cành</output>
            <button
              type="button"
              aria-label="Thêm một cành"
              className="bw-plus"
              disabled={qty === 12}
              onClick={() => change(qty + 1)}
            >
              <Plus />
            </button>
          </div>
          <strong>{price.toLocaleString("vi-VN")} ₫</strong>
        </div>
        <button
          type="button"
          className="buy"
          onClick={() => {
            onAdd?.("Bó hoa Nắng", qty + " cành", price)
            notify((i) => i + 1)
          }}
          aria-live="polite"
        >
          {added ? (
            <>
              <Check />
              Đã thêm vào giỏ
            </>
          ) : (
            <>
              <ShoppingBag />
              Chọn bó hoa này
            </>
          )}
        </button>
      </div>
      <style>{`
.fg-bloomwrap{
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

 color:#302638;background:radial-gradient(ellipse at 60% 32%,#fff2dd,#efdee8 58%,#d9c4e6);
 & header,& .bw-action{display:flex;align-items:center;justify-content:space-between;margin-inline:5.5cqw}
 & header{margin-top:4.4cqw;font:italic 500 9.8cqw/1.1 var(--fg-serif,serif);letter-spacing:-.06em}
 & header small{display:grid;place-items:center;transform:rotate(12deg);border:1px solid;border-radius:50%;width:13cqw;height:13cqw;text-align:center;font:650 3.2cqw/1.1 var(--fg-mono,monospace);letter-spacing:.04em;color:#7c305b}
 & .bw-art{display:block;width:96%;margin:-.7cqw auto 0;overflow:visible;filter:drop-shadow(1.5cqw 2.5cqw 1.8cqw #72374b40)}
 & .bw-spring{animation:fg-bw-sprout .65s cubic-bezier(.19,1,.34,1.48) both}
 & .bw-action{margin-top:3cqw}
 & strong{font:600 6.3cqw var(--fg-serif,serif);letter-spacing:-.045em}
 & .bw-counter{display:flex;align-items:center;border:1px solid #35283577;border-radius:8cqw;background:#ffffff42;font-weight:650;font-size:4.1cqw}
 & .bw-counter button{width:11.6cqw;height:11.6cqw;border-radius:50%}
 & .bw-counter button:hover:not(:disabled){background:#fff7f5}
 & output{display:block;width:18.5cqw;text-align:center}
 & .buy{background:#362136;color:#fff4eb;width:89%;margin:3cqw auto 0;height:13cqw;border-radius:8cqw;font:600 4.4cqw var(--fg-sans,sans-serif);gap:2cqw}
 & .buy:hover{background:#60375a}
 @container product (aspect-ratio > 1){
   & .bw-art{position:absolute;left:27%;top:50%;translate:-50% -50%;width:min(59cqw,118cqh);margin:0}
   & header,& .bw-action,& .buy{position:absolute;margin:0;left:54%;width:42%}
   & header{top:10%;font-size:6.6cqw}
   & header small{position:absolute;z-index:1;left:-50cqw;top:-4cqh;width:10cqw;height:10cqw;font-size:2.35cqw;background:#fff4eb}
   & .bw-action{top:33%;flex-direction:column-reverse;align-items:flex-start;gap:5cqh}
   & strong{font-size:4.5cqw}
   & .bw-counter{font-size:3.15cqw}
   & .bw-counter button{width:10cqw;height:15cqh}
   & .bw-counter button svg,& .buy>svg:not([viewBox^="0 0 3"]){width:3.5cqw;height:3.5cqw}
   & output{width:17cqw}
   & .buy{height:17%;bottom:9%;font-size:3cqw;gap:1.4cqw}
 }
}
@keyframes fg-bw-sprout{from{transform:scale(.03) rotate(-62deg)}to{transform:scale(1) rotate(0)}}

@media(prefers-reduced-motion:reduce){.fg-bloomwrap *,.fg-bloomwrap *::before,.fg-bloomwrap *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
