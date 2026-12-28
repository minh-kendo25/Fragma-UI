import { useState, useEffect, useId } from "react"
import { Check, ArrowUpRight } from "lucide-react"
export default function TintFrame({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, ack] = useState(0)
  useEffect(() => {
    if (!added) return
    const timeout = window.setTimeout(() => ack(0), 1400)
    return () => window.clearTimeout(timeout)
  }, [added])

  const [polar, setPolar] = useState(true)
  const uid = useId(),
    paint = (k: string) => `url(#${uid + k})`
  return (
    <div className="fg-tintframe" data-polar={polar}>
      <div className="pc-surface">
        <div className="tf-brand">
          Riviera <em>№ 06</em>
        </div>
        <div className="tf-caption">Kính mát • Gọng hổ phách</div>
        <svg className="tf-view" viewBox="0 0 360 320" aria-hidden>
          <defs>
            <linearGradient id={uid + "sunset"} x2="0" y2="1">
              <stop stopColor="#eedec9" />
              <stop offset=".46" stopColor="#ffbd86" />
              <stop offset=".85" stopColor="#fa7867" />
              <stop offset="1" stopColor="#ffaf74" />
            </linearGradient>
            <linearGradient id={uid + "sea"} x2=".13" y2="1">
              <stop stopColor="#457e85" />
              <stop offset=".4" stopColor="#298785" />
              <stop offset="1" stopColor="#0d474f" />
            </linearGradient>
            <linearGradient id={uid + "tortoise"} x2=".8" y2=".32" spreadMethod="reflect">
              <stop stopColor="#3e1d11" />
              <stop offset=".21" stopColor="#a14318" />
              <stop offset=".34" stopColor="#ce6b24" />
              <stop offset=".46" stopColor="#79340c" />
              <stop offset=".72" stopColor="#40190c" />
              <stop offset="1" stopColor="#fc9c31" />
            </linearGradient>
            <linearGradient id={uid + "tint"} x1=".2" y1="0" x2=".4" y2="1">
              <stop stopColor="#170e2e" stopOpacity=".88" />
              <stop offset=".48" stopColor="#642650" stopOpacity=".43" />
              <stop offset="1" stopColor="#ff9963" stopOpacity=".12" />
            </linearGradient>
            <linearGradient id={uid + "shine"} x2=".8" y2=".4">
              <stop stopColor="white" stopOpacity=".4" />
              <stop offset=".34" stopColor="white" stopOpacity="0" />
              <stop offset=".5" stopColor="white" stopOpacity=".15" />
              <stop offset=".56" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={uid + "glare"}>
              <stop stopColor="#fffce1" />
              <stop offset=".56" stopColor="#fff7d7" stopOpacity=".5" />
              <stop offset="1" stopColor="#fff7d7" stopOpacity="0" />
            </radialGradient>
            <path
              id={uid + "glass"}
              d="M20 130Q60 117 123 125Q169 129 169 156C167 205 149 231 94 231Q40 232 31 198L21 158L14 153L13 133Z"
            />
            <clipPath id={uid + "lenses"}>
              <use href={"#" + uid + "glass"} />
              <use href={"#" + uid + "glass"} transform="translate(360) scale(-1 1)" />
            </clipPath>
            <g id={uid + "rim"}>
              <use href={"#" + uid + "glass"} fill="none" stroke="#3b160a" strokeWidth="13" />
              <use
                href={"#" + uid + "glass"}
                fill="none"
                stroke={paint("tortoise")}
                strokeWidth="10"
                strokeLinejoin="round"
              />
              <path
                d="M14 129Q83 112 144 129M37 205Q48 232 96 233"
                stroke="#ffd08e"
                strokeWidth="1.6"
                fill="none"
                opacity=".9"
              />
              <path d="M25 135Q39 131 48 132Q30 136 25 135" fill="white" opacity=".84" />
              <path d="M17 139l11 1-5 3z" fill="#ffffbe" stroke="#f5b564" strokeWidth="1" />
            </g>
          </defs>
          <path d="M0 0h360v194H0z" fill={paint("sunset")} />
          <circle cx="255" cy="163" r="33" fill="#fff8bf" />
          <path
            d="M0 105Q20 98 60 108Q93 113 111 110L38 114L0 110ZM242 91Q320 88 360 78V90Z"
            fill="#ffeed0"
            opacity=".8"
          />
          <g stroke="#56302a" strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M95 89q6 0 9 4q3 -5 10 -7M120 83q5 0 8 4q1 -4 7 -6M210 108q5 0 8 4q1 -4 7 -6" />
          </g>
          <path d="M0 159Q46 142 73 155T139 174Q164 171 196 185L219 191H0Z" fill="#9b5261" />
          <path d="M360 147L315 163L308 176L280 186L360 195Z" fill="#824157" />
          <path d="M0 179L31 172L62 176L97 184L146 190H0Z" fill="#433949" />
          <path fill={paint("sea")} d="M0 188H360V320H0Z" />
          {Array.from({ length: 124 }, (_, i) => (
            <rect
              key={i}
              x={i % 3 ? (i * 139) % 360 : 227 + ((i * 11) % 39)}
              y={188 + ((i * 37) % 130)}
              width={2 + ((i * 11) % 27)}
              height={i % 3 ? 0.9 : 1.8}
              opacity={i % 3 ? 0.25 : 0.74}
              fill={i % 3 ? "#fddebb" : "#ffd281"}
            />
          ))}
          <path fill="#ffeed2" d="M90 163L90 199L62 199Q80 186 90 163M93 170L109 199H93Z" />
          <path d="M56 201L112 201L104 207H68Z" fill="#243744" />
          <g fill="#133d38">
            <path d="M0 213Q24 236 43 248L97 285L139 320H0Z" />
            {[10, 19, 32, 53, 64, 71].map((x, i) => (
              <ellipse key={i} cx={x} cy={203 + x} rx="6" ry={47 - i * 3} />
            ))}
          </g>
          <ellipse cx="210" cy="193" rx="227" ry="104" fill={paint("glare")} opacity=".72" />
          <g clipPath={paint("lenses")}>
            <g className="tf-filter">
              <path d="M0 100h360v140H0z" fill={paint("tint")} />
              <path d="M0 188h360v52H0z" fill="#14444c" opacity=".43" />
              {Array.from({ length: 18 }, (_, i) => (
                <rect
                  key={i}
                  x={232 + ((i * 19) % 43)}
                  y={189 + i * 2.3}
                  width={2 + ((i * 11) % 25)}
                  height="1.3"
                  fill="#ffd779"
                />
              ))}
            </g>
            <path d="M0 100h360v140H0z" fill={paint("shine")} />
          </g>
          <path d="M161 150Q180 135 199 150" stroke="#482312" strokeWidth="13" fill="none" />
          <path d="M161 148Q180 133 199 148" stroke="#cf712d" strokeWidth="4" fill="none" />
          <use href={"#" + uid + "rim"} />
          <use href={"#" + uid + "rim"} transform="translate(360) scale(-1 1)" />
        </svg>
        <button
          className="tf-polar"
          type="button"
          aria-label="Tròng phân cực"
          aria-pressed={polar}
          onClick={() => {
            setPolar(!polar)
            ack(0)
          }}
        >
          <i />
          {polar ? "Tròng phân cực" : "Tròng thường"}
        </button>
        <div className="tf-bottom">
          <strong>{polar ? "1.380.000" : "980.000"} ₫</strong>
          <button
            type="button"
            className="buy"
            aria-live="polite"
            onClick={() => {
              onAdd?.("Riviera № 06", polar ? "Tròng phân cực" : "Tròng thường", polar ? 1380000 : 980000)
              ack((v) => v + 1)
            }}
          >
            {added ? (
              <>
                <Check />
                Đã thêm
              </>
            ) : (
              <>
                Thêm vào giỏ
                <ArrowUpRight />
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-tintframe{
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
background:#eedec9;color:#432615;
& .tf-brand,& .tf-caption{position:relative;text-align:center}
& .tf-brand{font:500 12cqw/1 var(--fg-serif,Georgia);letter-spacing:-.07em;padding-top:6cqw}
& .tf-brand em{font-size:.52em;letter-spacing:-.05em}
& .tf-caption{font-size:3.3cqw;letter-spacing:.045em;margin-top:2cqw}
& .tf-view{position:absolute;top:4cqw;width:100%;height:auto;z-index:-1}
& .tf-filter{transition:transform .55s cubic-bezier(.24,.8,.16,1);transform-origin:180px 180px}
&[data-polar=false] .tf-filter{transform:translateY(-150px)}
& .tf-polar{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:2cqw;white-space:nowrap;top:77cqw;border:1px solid #fff6;background:#182e2cdd;color:#fff5dd;padding:2.3cqw 4cqw;border-radius:8cqw;font-size:3.9cqw}
& .tf-polar i{position:relative;width:11cqw;height:6cqw;border-radius:6cqw;background:#b1b2ac;transition:background .4s}
& .tf-polar i:after{content:'';position:absolute;inset:.8cqw auto auto .8cqw;width:4.4cqw;height:4.4cqw;background:#143535;border-radius:50%;transition:translate .3s}
& .tf-polar[aria-pressed=true] i{background:#ffe6af}
& .tf-polar[aria-pressed=true] i:after{translate:5cqw 0}
& .tf-bottom{position:absolute;bottom:0;width:100%;height:32.3cqw;background:#fff5e4;display:flex;align-items:center;justify-content:space-between;padding:0 5.5cqw}
& strong{font:600 6cqw var(--fg-serif,Georgia);letter-spacing:-.05em}
& .buy{height:15cqw;border-radius:1cqw;background:#522919;color:#fff3df;font-size:4cqw;width:45cqw}
& .buy:hover{background:#864021}
 @container product (aspect-ratio > 1){
   & .tf-brand::before{content:"";position:absolute;right:100%;top:0;width:56cqw;height:100cqh;background:linear-gradient(#eedec9 45%,#103c40 68%);z-index:-2}
   & .tf-view{width:56%;top:50%;translate:0 -52%;mask-image:linear-gradient(transparent,#000 14% 78%,transparent)}
   & .tf-brand,& .tf-caption{width:44%;margin-left:56%}
   & .tf-brand{padding-top:10cqh;font-size:7.1cqw}
   & .tf-caption{margin-top:3cqh;font-size:2.4cqw}
   & .tf-polar{left:78%;top:42%;gap:1.6cqw;padding:0 2.7cqw;height:14%;font-size:2.8cqw}
   & .tf-polar i{width:2.1em;height:1.2em}
   & .tf-polar i:after{inset:.15em auto auto .15em;width:.9em;height:.9em}
   & .tf-polar[aria-pressed=true] i:after{translate:.9em 0}
   & .tf-bottom{width:44%;right:0;height:37%;padding:0 4cqw;justify-content:center;gap:3cqh;flex-direction:column}
   & strong{font-size:4.6cqw}
   & .buy{font-size:3cqw;width:100%;height:15cqh}
   & .buy svg{width:1.2em;height:1.2em}
 }
}

@media(prefers-reduced-motion:reduce){.fg-tintframe *,.fg-tintframe *::before,.fg-tintframe *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
