import { useEffect, useId, useState } from "react"
import { Check, ShoppingBag, Leaf } from "lucide-react"

export default function MatchaPour({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = "MatchaPour" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const ink = (key: string) => "url(#" + id + key + ")"
  const [added, confirm] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => confirm(0), 1300)
    return () => window.clearTimeout(t)
  }, [added])

  const [order, brew] = useState({ index: 1, cycle: 0 })
  const base = [
    { name: "Sữa tươi", price: 55000, tone: "#edd2a3", deep: "#bc9666" },
    { name: "Dâu", price: 65000, tone: "#fa8783", deep: "#a71330" },
    { name: "Yến mạch", price: 62000, tone: "#cf9969", deep: "#87562d" },
  ]
  const { name, price, tone, deep } = base[order.index]
  const stops = (st: string, colors: string[], vertical = false) => (
    <linearGradient id={id + st} x2={vertical ? "0%" : "100%"} y2={vertical ? "100%" : "0%"}>
      {colors.map((c, i) => (
        <stop offset={i / (colors.length - 1)} stopColor={c} key={i} />
      ))}
    </linearGradient>
  )
  return (
    <div className="fg-matchapour">
      <div className="pc-surface">
        <svg className="mp-art" viewBox="0 0 400 500" aria-hidden="true">
          <defs>
            {stops("glass", ["#303a26", "#e2f0bf", "#fff", "#9baa68", "#fff", "#fbffec", "#536142", "#f4f3c9"])}
            {stops(
              "milk",
              ["#32621b", "#689221", "#a2b947", "#e3e4ac", "#ffffea", "#fff8e7", "#fff3de", tone, deep],
              true,
            )}
            {stops("tea", ["#274811", "#55801a", "#819f27", "#759d1d", "#315d0b"])}
            {stops("ice", ["#eff6cd", "#869d39", "#e4efae", "#9bbd45"])}
            <radialGradient id={id + "shadow"}>
              <stop stopColor="#394328" stopOpacity=".48" />
              <stop offset="1" stopColor="#606b33" stopOpacity="0" />
            </radialGradient>
            <clipPath id={id + "cup"}>
              <path d="M165 135Q253 99 371 134L348 375Q252 404 188 374Z" />
            </clipPath>
          </defs>
          <circle cx="312" cy="240" r="174" fill="#dce6b9" />
          <ellipse cx="298" cy="395" rx="148" ry="23" fill={ink("shadow")} />
          <path
            d="M161 117Q235 83 375 117L352 390Q273 418 184 390Z"
            fill="#f4f6d4"
            stroke="#b6ba98"
            strokeWidth="2"
          />
          <path d="M161 118L184 390Q259 424 352 390L375 118" fill={ink("glass")} opacity=".72" />
          <ellipse cx="268" cy="117" rx="107" ry="20" fill="#fff9" stroke="#c3ca9f" strokeWidth="2" />
          <g clipPath={ink("cup")}>
            <rect x="160" y="114" width="220" height="286" fill={ink("milk")} />
            <g key={"fruit" + order.index}>
              {Array.from({ length: 18 }, (_, i) => (
                <ellipse
                  key={i}
                  cx={184 + i * 9}
                  cy={377 - Math.sin(i * 3.9) * 8}
                  rx={5 + (i % 11)}
                  ry={10 + (i % 13)}
                  fill={i % 2 ? deep : tone}
                  opacity={0.3 + 0.11 * (i % 6)}
                />
              ))}
              {order.index === 1 &&
                [208, 270, 325].map((x, i) => (
                  <g
                    key={i}
                    transform={"translate(" + x + " " + (354 + i * 4) + ") rotate(" + (i * 35 - 40) + ")"}
                  >
                    <path d="M-20 0Q-19 -16 -5 -23Q7 -29 20 -6Q22 10 0 22Q-16 17 -20 0" fill="#d72733" />
                    <path d="M-16 -5Q-14 -16 -5 -19Q14 -21 15 1L1 16Z" fill="#f67866" />
                    <path d="M-1 10L-6 -11L8 -13Z" fill="#ffbba6" />
                    {[0, 1, 2, 3, 4, 5].map((j) => (
                      <circle
                        key={j}
                        cx={Math.sin(4 * j) * 14}
                        cy={Math.cos(4 * j) * 14 - 3}
                        r="1.5"
                        fill="#ffcc86"
                      />
                    ))}
                  </g>
                ))}
            </g>
            <g key={"tea" + order.cycle} className={order.cycle ? "mp-surge" : ""}>
              <path
                d="M155 125H373V255C330 249 348 180 303 213C267 244 324 275 263 290C280 255 210 246 212 203Q193 261 170 238Z"
                fill={ink("tea")}
                opacity=".61"
              />
              <path
                d="M352 211C281 132 324 310 251 305Q291 229 232 241Q243 195 260 214Q288 245 300 195C311 170 354 179 352 211"
                fill="#f7f7ca"
                opacity=".55"
              />
            </g>
            <path d="M166 163Q248 205 369 153" stroke="#b3ca59" strokeWidth="9" fill="none" opacity=".56" />
          </g>
          <ellipse cx="268" cy="141" rx="102" ry="20" fill="#588020" stroke="#d0dc85" strokeWidth="3" />
          <g key={"ice" + order.cycle} className={order.cycle ? "mp-ice" : ""}>
            {[
              [-65, -4, -21],
              [-24, -16, 16],
              [26, -7, 23],
              [68, -11, -8],
              [-17, 11, 8],
              [52, 14, -17],
            ].map(([x, y, a], i) => (
              <g transform={"translate(" + (268 + x) + " " + (138 + y) + ") rotate(" + a + ")"} key={i}>
                <rect
                  x="-22"
                  y="-13"
                  rx="7"
                  width="44"
                  height="28"
                  fill={ink("ice")}
                  stroke="#eef5cd"
                  strokeOpacity=".72"
                  opacity=".88"
                />
                <path d="M-15 -8H14L-4 0L-18 6Z" fill="white" opacity=".4" />
              </g>
            ))}
          </g>
          {order.cycle > 0 && (
            <g key={"pour" + order.cycle}>
              <path
                d="M338 -40Q266 54 267 136"
                className="mp-stream"
                fill="none"
                stroke={ink("tea")}
                strokeWidth="17"
                strokeLinecap="round"
              />
              <ellipse
                cx="266"
                cy="142"
                rx="35"
                ry="7"
                fill="none"
                stroke="#cbde88"
                strokeWidth="3"
                className="mp-ring"
              />
            </g>
          )}
          <path d="M162 117Q260 161 374 117L351 390Q261 419 184 390Z" fill={ink("glass")} opacity=".21" />
          <path d="M172 136L193 371M362 142L343 375" fill="none" stroke="#fff" opacity=".65" strokeWidth="4" />
          <path d="M192 157L207 305" fill="none" stroke="#fff" opacity=".38" strokeWidth="16" />
          <ellipse cx="268" cy="117" rx="107" ry="20" stroke="#fff" strokeWidth="3" opacity=".82" fill="none" />
          {Array.from({ length: 44 }, (_, i) => (
            <circle
              key={i}
              cx={200 + ((i * 59) % 137)}
              cy={163 + ((i * 53) % 209)}
              r={1 + (i % 3) * 0.83}
              fill="#fff7"
              stroke="#303d1726"
              strokeWidth=".8"
            />
          ))}
          <circle cx="267" cy="243" r="36" fill="#f6f7e7" stroke="#29442c" strokeWidth="1.5" />
          <g transform="translate(267 242)" fill="#345c39">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse rx="5" ry="11" cy="-13" key={a} transform={"rotate(" + a + ")"} />
            ))}
          </g>
        </svg>
        <div className="mp-brand">
          <Leaf /> UJI TEA <span>ICE · 450 ML</span>
        </div>
        <strong>
          Matcha <em>latte</em>
        </strong>
        <div className="mp-flavors" role="group" aria-label="Công thức matcha">
          {base.map((item, i) => (
            <button
              key={i}
              type="button"
              className="mp-flavor"
              aria-pressed={order.index === i}
              onClick={() => {
                confirm(0)
                brew((o) => ({ index: i, cycle: o.cycle + 1 }))
              }}
            >
              <i style={{ background: item.tone }} />
              {item.name}
            </button>
          ))}
        </div>
        <button
          className="buy"
          type="button"
          onClick={() => {
            onAdd?.("Matcha latte", name, price)
            confirm((v) => v + 1)
          }}
        >
          <b>{price.toLocaleString("vi-VN")} ₫</b>
          <span aria-live="polite">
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
          </span>
        </button>
      </div>
      <style>{` .fg-matchapour{width:100%;height:auto;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;border-radius:var(--fg-radius,20px);box-sizing:border-box;background:#f4f3e2;color:#214830;font:500 16px/1.2 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
 & button{border:none;appearance:none;cursor:pointer;color:inherit;font:inherit;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;touch-action:manipulation;transition:background-color .2s,scale .15s}
 & button:active:not(:disabled){scale:.96}
 & button:disabled{cursor:default}
 & button:focus-visible{outline:2px solid #fff;outline-offset:0;box-shadow:0 0 0 4px #151515;z-index:4}
 & button svg{width:5cqw;height:5cqw;flex-shrink:0}

 & .mp-art{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
 & .mp-brand{position:absolute;top:5%;left:6%;width:88%;font:620 3.3cqw var(--fg-mono,Jet,monospace);display:flex;align-items:center;gap:1cqw;letter-spacing:.09em}
 & .mp-brand svg{width:4cqw;height:4cqw}
 & .mp-brand span{margin-left:auto;font-size:2.9cqw}
 & strong{position:absolute;top:11%;left:5%;font:570 14cqw/.9 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.07em}
 & strong em{display:block;font-weight:430}
 & .mp-flavors{position:absolute;left:5%;top:41%;width:34%;display:grid;gap:1.5cqw}
 & .mp-flavor{height:11.3cqw;justify-content:flex-start;border-bottom:1px solid #29462840;font-size:3.65cqw;font-weight:570;gap:2cqw;letter-spacing:-.04em;padding:0 2cqw}
 & .mp-flavor i{width:4cqw;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 1px #2c371a40}
 & .mp-flavor[aria-pressed=true]{border-color:currentColor;font-weight:760}
 & .mp-flavor[aria-pressed=true] i{outline:1px solid currentColor;outline-offset:.6cqw}
 & .buy{position:absolute;bottom:4.5%;left:5%;width:90%;height:12.1%;background:#214830;color:#fcf8e5;border-radius:25cqw;padding:0 5cqw;justify-content:space-between;font-size:4.3cqw;letter-spacing:-.04em}
 & .buy span{display:flex;align-items:center;gap:2cqw;font-size:4cqw}
 & .mp-stream{stroke-dasharray:220;stroke-dashoffset:220;animation:mpPour .72s ease-in-out}
 & .mp-ice{animation:mpFloat .72s ease-out .1s}
 & .mp-surge{transform-origin:267px 145px;animation:mpSwirl 1.05s ease-out}
 & .mp-ring{opacity:0;transform-origin:267px 142px;animation:mpRipple .46s ease-out .19s}
 @container product (aspect-ratio > 1) {
   & .mp-art{width:104cqh;height:130cqh;inset:-15% max(0px,24% - 34cqh) auto auto;overflow:visible}
   & .mp-brand{left:5%;width:45%;font-size:2.35cqw}
   & .mp-brand svg{width:2.8cqw;height:2.8cqw}
   & .mp-brand span{font-size:2.15cqw}
   & strong{top:15%;font-size:min(10cqw,15cqh)}
   & .mp-flavors{top:46%;width:42%;gap:0}
   & .mp-flavor{font-size:3cqw;height:10.5cqh;padding:0 1cqw}
   & .mp-flavor i{width:2.7cqw}
   & .buy{left:4%;width:46%;height:14%;padding:0 2.6cqw;font-size:2.7cqw}
   & .buy span{gap:1cqw;font-size:2.8cqw}
   & .buy svg{width:3cqw;height:3cqw}
 }
}
@keyframes mpPour{0%{stroke-dashoffset:220}42%,61%{stroke-dashoffset:0}100%{stroke-dashoffset:-220}}
@keyframes mpSwirl{0%{transform:scaleY(.18)}64%{transform:skewX(-4deg) scaleY(1.2)}100%{transform:none}}
@keyframes mpFloat{0%,100%{transform:none}42%{transform:translateY(9px)}70%{transform:translateY(-4px)}}
@keyframes mpRipple{from{opacity:1;transform:scale(.1)}to{opacity:0;transform:scale(2.4)}}

@media(prefers-reduced-motion:reduce){.fg-matchapour *,.fg-matchapour *::before,.fg-matchapour *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
