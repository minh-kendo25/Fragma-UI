import { useEffect, useId, useState } from "react"
import { Check, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react"

export default function SushiRail({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = "SushiRail" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const ink = (key: string) => "url(#" + id + key + ")"
  const [added, confirm] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => confirm(0), 1300)
    return () => window.clearTimeout(t)
  }, [added])

  const items = [
    { name: "Cá hồi", price: 79000, tint: "#ff522d" },
    { name: "Tôm", price: 69000, tint: "#75d6ad" },
    { name: "Trứng cuộn", price: 59000, tint: "#ffc932" },
  ]
  const [belt, track] = useState({ step: 0, dir: 0 })
  const index = ((belt.step % 3) + 3) % 3
  const dish = items[index]
  function roll(dir: number) {
    track((b) => ({ dir, step: b.step + dir }))
    confirm(0)
  }
  const rice = (
    <g>
      <path
        d="M-65 27Q-80 -23 -46 -31Q32 -44 61 -21Q75 0 63 27Q0 46 -65 27Z"
        stroke="#1d2029"
        strokeWidth="3"
        fill="#ffe8c1"
      />
      {Array.from({ length: 65 }, (_, i) => (
        <ellipse
          key={i}
          cx={(i % 13) * 9.3 - 56}
          cy={Math.floor(i / 13) * 8 - 8 + ((i * i) % 7)}
          rx="7.6"
          ry="4.6"
          transform={"rotate(" + ((i % 5) - 2) * 2 + ")"}
          fill={i % 3 ? "#fffdf0" : "#fff5da"}
          stroke="#efdaba"
          strokeWidth=".8"
        />
      ))}
    </g>
  )
  return (
    <div className="fg-sushirail">
      <div className="pc-surface">
        <svg className="sr-rail" viewBox="0 0 400 500" aria-hidden="true">
          <defs>
            <pattern id={id + "sun"} width="43" height="39" patternUnits="userSpaceOnUse">
              {[0, 21.5].map((x, i) => (
                <g key={x} transform={"translate(" + x + " " + i * 19.5 + ")"}>
                  {[0, 43].map((s) => (
                    <path
                      key={s}
                      fill="none"
                      stroke="#fff9d6"
                      strokeWidth="2.4"
                      d={
                        "M" +
                        (s - 21.5) +
                        " 19a21.5 19 0 0 1 43 0M" +
                        (s - 15) +
                        " 19a15 13 0 0 1 30 0M" +
                        (s - 8) +
                        " 19a8 7 0 0 1 16 0"
                      }
                    />
                  ))}
                </g>
              ))}
            </pattern>
            <pattern
              id={id + "belt"}
              width="40"
              height="100"
              patternUnits="userSpaceOnUse"
              patternTransform="skewX(-25)"
            >
              <rect width="40" height="100" fill="#f6dd9b" />
              <path d="M0 0V100" stroke="#1e2531" strokeWidth="4" />
              <path d="M12 7L14 44M22 58V82" stroke="#dbb371" strokeWidth="2" />
            </pattern>
            <g id={id + "salmon"}>
              {rice}
              <path
                d="M-82 2Q-85 -60 -8 -64Q82 -62 84 0L79 9Q48 -14 -17 -6Q-64 -3 -78 8Z"
                fill="#ff6938"
                stroke="#20232c"
                strokeWidth="3"
              />
              {[-65, -42, -18, 7, 32, 57].map((x, i) => (
                <path
                  key={x}
                  d={
                    "M" +
                    (x + 11) +
                    " " +
                    (-56 + (i - 2.4) ** 2 * 4.2) +
                    "q-14 14 -19 " +
                    (49 - (i - 2.4) ** 2 * 3)
                  }
                  stroke="#ffd6a7"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
              ))}
              <path
                d="M-72 -19Q-13 -48 73 -20"
                stroke="#fffbce"
                strokeWidth="5"
                strokeLinecap="round"
                opacity=".55"
                fill="none"
              />
              {[0, 1, 2].map((i) => (
                <ellipse
                  key={i}
                  cx={i * 14 - 14}
                  cy={i % 2 ? -57 : -64}
                  rx="9"
                  ry="5"
                  fill="#f3f08e"
                  stroke="#368651"
                  strokeWidth="4"
                />
              ))}
            </g>
            <g id={id + "ebi"}>
              {rice}
              <path
                fill="#fa5333"
                stroke="#1e2531"
                strokeWidth="3"
                d="M-59 -30Q-77 -54 -111 -54L-98 -35L-114 -24L-60 -9Z"
              />
              <path
                d="M-73 -30Q43 -94 77 -6L75 10Q30 -17 -12 -8L-71 -12Z"
                fill="#fff3db"
                stroke="#1e2531"
                strokeWidth="3"
              />
              {[-50, -27, -3, 22, 46].map((x, i) => (
                <path
                  key={i}
                  d={"M" + x + " " + (-48 + Math.pow(i - 2, 2) * 3) + "q-2 21 6 37q-23 -11 -19 -31Z"}
                  fill="#ed4a28"
                />
              ))}
              <path
                d="M-49 -32Q8 -60 47 -29"
                fill="none"
                stroke="#fff3ce"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
            <g id={id + "tamago"}>
              {rice}
              <rect
                x="-78"
                y="-57"
                width="156"
                height="55"
                rx="10"
                fill="#f89416"
                stroke="#20232c"
                strokeWidth="3"
              />
              <rect
                x="-78"
                y="-62"
                width="156"
                height="42"
                rx="10"
                fill="#ffdb40"
                stroke="#20232c"
                strokeWidth="3"
              />
              <path
                d="M-67 -46Q-49 -55 60 -50"
                stroke="#fff1a1"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M-19 -62Q-25 -37 -17 37L20 37Q10 -36 17 -62Z"
                fill="#14261e"
                stroke="#191b24"
                strokeWidth="3"
              />
              <path d="M-13 -56V29M8 -43V9" stroke="#455138" strokeWidth="3" />
            </g>
          </defs>
          <rect width="400" height="287" fill={ink("sun")} opacity=".32" />
          <circle cx="200" cy="195" r="110" fill="#fffad8" />
          <path d="M0 217H400V314H0Z" fill="#101e2b" />
          <rect
            key={belt.step + "rail"}
            x="-400"
            y="221"
            width="1200"
            height="67"
            fill={ink("belt")}
            className={belt.dir > 0 ? "sr-plus" : belt.dir < 0 ? "sr-minus" : ""}
          />
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={i * 36} cy="300" r="5" fill="#e6abb1" />
          ))}
          <g key={belt.step} className={belt.dir > 0 ? "sr-plus" : belt.dir < 0 ? "sr-minus" : ""}>
            {[-2, -1, 0, 1, 2].map((pos) => {
              const j = (index + pos + 3) % 3
              return (
                <g
                  key={pos}
                  transform={"translate(" + (200 + pos * 280) + " 245)"}
                  stroke="#151e29"
                  strokeWidth="3"
                >
                  <ellipse rx="113" ry="16" cy="24" fill="#1a2532" opacity=".3" />
                  <path d="M-126 -7Q-116 37 0 36Q116 37 126 -7Z" fill={items[j].tint} />
                  <ellipse rx="126" ry="30" cy="-7" fill="#fff9e1" />
                  <ellipse rx="114" ry="23" cy="-7" fill="none" stroke={items[j].tint} strokeWidth="6" />
                  <g className={pos === 0 ? "sr-wiggle" : ""} stroke="none">
                    <use
                      href={"#" + id + ["salmon", "ebi", "tamago"][j]}
                      transform="translate(-28 -58) rotate(-8) scale(.85)"
                    />
                    <use
                      href={"#" + id + ["salmon", "ebi", "tamago"][j]}
                      transform="translate(26 -36) rotate(7) scale(.91)"
                    />
                  </g>
                </g>
              )
            })}
          </g>
        </svg>
        <div className="sr-mark">
          <i /> NIGIRI <i />
        </div>
        <div className="sr-lower">
          <button className="sr-prev" type="button" aria-label="Đĩa trước" onClick={() => roll(-1)}>
            <ChevronLeft />
          </button>
          <output>
            <strong>{dish.name}</strong>
            <small>2 miếng · {dish.price / 1000}.000 ₫</small>
          </output>
          <button className="sr-next" type="button" aria-label="Đĩa sau" onClick={() => roll(1)}>
            <ChevronRight />
          </button>
        </div>
        <button
          className="buy"
          aria-live="polite"
          type="button"
          onClick={() => {
            onAdd?.("Nigiri", dish.name, dish.price)
            confirm((v) => v + 1)
          }}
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
      <style>{` .fg-sushirail{width:100%;height:auto;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;border-radius:var(--fg-radius,20px);box-sizing:border-box;background:linear-gradient(#36b5ac 60%, #fff9de 60%);color:#151e29;font:500 16px/1.2 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
 & button{border:none;appearance:none;cursor:pointer;color:inherit;font:inherit;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;touch-action:manipulation;transition:background-color .2s,scale .15s}
 & button:active:not(:disabled){scale:.96}
 & button:disabled{cursor:default}
 & button:focus-visible{outline:2px solid #fff;outline-offset:0;box-shadow:0 0 0 4px #151515;z-index:4}
 & button svg{width:5cqw;height:5cqw;flex-shrink:0}

& .sr-rail{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
& .sr-mark{position:absolute;top:4%;left:0;width:100%;display:flex;align-items:center;justify-content:center;gap:3cqw;font:1000 11cqw/1 var(--fg-sans,Arial,sans-serif);letter-spacing:-.06em;color:#fa4623;-webkit-text-stroke:.6cqw #151e29;text-shadow:.5cqw .7cqw #151e29,1.2cqw 1.4cqw #fff9de;transform:rotate(-4deg)}
& .sr-mark i{display:block;background:#151e29;width:10cqw;height:.75cqw;box-shadow:0 1.7cqw #151e29,0 -1.7cqw #151e29}
& .sr-lower{position:absolute;top:65%;height:16%;width:100%;padding:0 6cqw;display:flex;align-items:center;justify-content:space-between}
& .sr-lower button{width:12cqw;height:12cqw;border:2px solid;border-radius:50%;background:#ffdf47;box-shadow:0 .8cqw}
& .sr-lower button svg{width:7cqw;height:7cqw;stroke-width:3}
& output{text-align:center}
& output strong{font-weight:900;letter-spacing:-.06em;font-size:7cqw;display:block}
& output small{font-size:4.2cqw;font-weight:600}
& .buy{position:absolute;bottom:5%;left:6%;width:88%;height:11.5%;font-size:4.5cqw;font-weight:800;border:2px solid;border-radius:1.5cqw;gap:2cqw;box-shadow:0 1cqw;background:#ff5c38}
& button:hover{background:#ffa856}
& .sr-plus{animation:srPlus .57s cubic-bezier(.28,0,.2,1)}
& .sr-minus{animation:srMinus .57s cubic-bezier(.28,0,.2,1)}
& .sr-wiggle{animation:srStop .43s ease-in-out .28s}
 @container product (aspect-ratio > 1){
   & .sr-rail{inset:50% auto auto 0;translate:0 -31.4%;width:56%;height:auto;overflow:visible}
   & .sr-rail>rect:first-of-type{y:-160px;height:447px}
   & .sr-lower::before{content:"";position:absolute;right:100%;top:0;width:56cqw;height:100%;background:linear-gradient(#36b5ac 76%,#101e2b 76%);z-index:-2}
   & .sr-mark{top:13%;left:56%;width:44%;z-index:1;pointer-events:none;font-size:7.6cqw;gap:1.7cqw;-webkit-text-stroke:.35cqw #151e29;text-shadow:.4cqw .5cqw #151e29,.7cqw .9cqw #ffce67}
   & .sr-mark i{width:5cqw;height:.5cqw;box-shadow:0 1cqw #151e29,0 -1cqw #151e29}
   & .sr-lower{left:56%;top:0;width:44%;height:100%;padding:0 2.5cqw;background:#fff9de}
   & .sr-lower button{width:7cqw;height:7cqw;border-width:1px;box-shadow:0 .45cqw}
   & .sr-lower button svg{width:4.5cqw;height:4.5cqw}
   & output strong{font-size:4cqw}
   & output small{display:block;font-size:2.45cqw;margin-top:2cqh}
   & .buy{bottom:11%;left:60%;width:36%;height:16%;font-size:3.1cqw;gap:1.2cqw;box-shadow:0 .65cqw}
   & .buy svg{width:1.2em;height:1.2em}
 }
}
@keyframes srPlus{from{transform:translateX(280px)}}
@keyframes srMinus{from{transform:translateX(-280px)}}
@keyframes srStop{50%{transform:rotate(-4deg) translateX(-7px)}}

@media(prefers-reduced-motion:reduce){.fg-sushirail *,.fg-sushirail *::before,.fg-sushirail *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
