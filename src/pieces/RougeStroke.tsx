import { useState, useEffect, useRef, useId } from "react"
import { Check, ShoppingBag } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Rouge.webp"
export default function RougeStroke({ onAdd, image = asset }: Props = {}) {
  const shades = [
    ["01", "Đỏ nhung", "#b3051c", "none"],
    ["02", "Cam đất", "#b44121", "hue-rotate(27deg) saturate(.76)"],
    ["03", "Mận chín", "#791339", "hue-rotate(-26deg) saturate(.63) brightness(.76)"],
    ["04", "Hồng mộc", "#c0465f", "hue-rotate(-16deg) saturate(.58) brightness(1.14)"],
  ]
  const [idx, pick] = useState(0),
    [code, title, ink, filter] = shades[idx],
    id = useId().replace(/:/g, "")
  const name = "Velours",
    variant = code + " · " + title,
    price = 690000
  const [added, setAdded] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function add() {
    onAdd?.(name, variant, price)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1450)
  }
  const smear = "M-8 194Q70 125 175 125T332 61"
  return (
    <div className="fg-rougestroke" style={{ color: ink }}>
      <div className="pc-surface">
        <div className="rs-type">
          <span className="mono">SON LÌ / 3.5 G</span>
          <em>Velours</em>
        </div>
        <svg className="rs-swatch" viewBox="0 0 320 260" aria-hidden="true" key={idx}>
          <defs>
            <mask id={id + "wax"} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="260">
              <path className="rs-brush" d={smear} pathLength="1" fill="none" strokeWidth="105" stroke="white" />
            </mask>
          </defs>
          <g mask={"url(#" + id + "wax)"} fill="none" strokeLinecap="round">
            <path d={smear} stroke="currentColor" opacity=".85" strokeWidth="51" />
            {Array.from({ length: 52 }, (_, i) => (
              <path
                key={i}
                d={smear}
                stroke="currentColor"
                strokeWidth={1 + ((i * 7) % 5)}
                opacity={0.46 + (i % 9) * 0.06}
                transform={"translate(" + (((i * 13) % 43) - 22) + "," + (i * 1.37 - 36) + ")"}
              />
            ))}
            {Array.from({ length: 32 }, (_, i) => (
              <path
                key={i}
                d={smear}
                stroke={i % 2 ? "white" : "#430110"}
                strokeWidth={(i % 3) * 0.65 + 0.35}
                strokeDasharray={10 + ((i * 17) % 75) + " " + (9 + (i % 4) * 7)}
                opacity=".18"
                transform={"translate(" + (((i * 13) % 23) - 12) + "," + (i * 2 - 32) + ")"}
              />
            ))}
          </g>
        </svg>
        <div className="rs-lip">
          <img src={image} alt={"Thỏi son " + title} />
          <img style={{ filter }} src={image} alt="" />
        </div>
        <section>
          <div className="rs-label">
            <span>
              <b>{code}</b> &nbsp;{title}
            </span>
            <b>{money(price)}</b>
          </div>
          <div className="rs-row">
            <div role="group" aria-label="Chọn màu son">
              {shades.map(([n, choice, color], i) => (
                <button
                  key={n}
                  type="button"
                  style={{ color }}
                  aria-label={choice}
                  aria-pressed={idx === i}
                  className="rs-shade"
                  onClick={() => {
                    pick(i)
                    setAdded(false)
                  }}
                >
                  <i />
                </button>
              ))}
            </div>
            <button type="button" onClick={add} className="buy">
              {added ? <Check /> : <ShoppingBag />}
              {added ? "Đã thêm" : "Thêm vào giỏ"}
            </button>
          </div>
        </section>
      </div>
      <style>{`
@keyframes RsPaint{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.fg-rougestroke{
width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;font-family:var(--fg-sans,Inter,Arial,sans-serif);line-height:1.2;text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *, & *::before, & *::after{box-sizing:border-box}
& button {position:relative;cursor:pointer;background:none;color:inherit;padding:0;border:0;font:inherit;display:inline-flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
& button:active:not(:disabled){scale:.95}
& button:focus-visible, & input:focus-visible{outline:solid 2px #fff;box-shadow:0 0 0 4px #121212;outline-offset:0;z-index:6}
& button svg{width:5cqw;height:5cqw;flex-shrink:0}
& img{display:block;user-select:none;pointer-events:none;-webkit-user-drag:none}
& .mono{font-family:var(--fg-mono,Jet,monospace)}

 background:radial-gradient(ellipse at 42% 20%,#fff8f2,#fad9d5 80%);
 & .rs-type{text-align:center;padding-top:5.5cqw}
 & .mono{display:block;font-size:3.4cqw;font-weight:600;letter-spacing:.16em}
 & em{font:italic 530 20cqw/1 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.08em}
 & .rs-swatch{position:absolute;left:0;top:20cqw;width:100%;height:auto}
 & .rs-brush{stroke-dasharray:1;animation:RsPaint .56s cubic-bezier(.3,.12,.23,.95) both}
 & .rs-lip{position:absolute;width:41cqw;aspect-ratio:1/2;left:31cqw;top:25cqw;rotate:20deg;filter:drop-shadow(4cqw 2.8cqw 2.7cqw #53010c50)}
 & .rs-lip img{width:100%;position:absolute;inset:0}
 & .rs-lip img+img{clip-path:inset(0 0 70.9% 0);transition:filter .3s}
 & section{position:absolute;bottom:0;left:0;right:0;padding:4.5cqw 5.5cqw 5.5cqw;background:#fff5ef;color:#351323;border-top:1px solid #560d121a}
 & .rs-label,& .rs-row{display:flex;align-items:center;justify-content:space-between;font-size:4.7cqw}
 & .rs-row{margin-top:3.3cqw}
 & .rs-label span{font-weight:540}
 & .rs-shade{height:10.3cqw;width:10.3cqw;margin-right:.5cqw;vertical-align:middle;border-radius:50%}
 & .rs-shade i{background:currentColor;width:7.8cqw;height:7.8cqw;border-radius:50%;box-shadow:inset .2cqw .8cqw 1cqw #34122340;transition:scale .22s}
 & .rs-shade:hover i{scale:1.13}
 & .rs-shade[aria-pressed=true]{outline:.45cqw solid currentColor}
 & .buy{height:12cqw;width:42cqw;gap:2cqw;background:#351323;color:#fff6ee;font-size:4.1cqw;font-weight:650;border-radius:9cqw}
 @container product (aspect-ratio > 1) {
   & .rs-type{position:absolute;top:8%;right:4%;width:40%;padding:0;text-align:left;z-index:1}
   & .mono{font-size:2.1cqw}
   & em{font-size:11cqw}
   & .rs-swatch{width:52%;top:50%;translate:0 -50%}
   & .rs-lip{width:43cqh;top:50%;left:26%;translate:-50% -50%}
   & section{inset:0 0 0 52%;padding:0 4cqw 0;display:flex;flex-direction:column;justify-content:flex-end;border:0;container-type:inline-size}
   & .rs-label{font-size:6.5cqw;padding:2.5cqw 0;border-bottom:1px solid #35132333}
   & .rs-row{flex-direction:column;align-items:stretch;gap:4cqw;margin:4cqw 0 8cqw}
   & .rs-row>div{display:flex;justify-content:space-between}
   & .rs-shade{width:18cqw;height:18cqw;margin:0}
   & .rs-shade i{width:14cqw;height:14cqw}
   & .buy{width:100%;height:19cqw;font-size:6.8cqw;gap:3cqw}
   & .buy svg{width:8cqw;height:8cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-rougestroke *,.fg-rougestroke *::after,.fg-rougestroke *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
