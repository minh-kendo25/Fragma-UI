import { useState, useEffect, useRef } from "react"
import { ShoppingBag, Check, Heart, ArrowUpRight } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Stride.webp"
export default function PaceShift({ onAdd, image = asset }: Props = {}) {
  const [size, choose] = useState(41)
  const [saved, save] = useState(false)
  const name = "Pace Aero 02",
    variant = "EU " + size,
    price = 1890000
  const [added, setAdded] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function add() {
    onAdd?.(name, variant, price)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1450)
  }
  return (
    <div className="fg-paceshift">
      <div className="track">
        <div className="mono race">
          <i /> RACE SERIES
        </div>
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? "Bỏ khỏi yêu thích" : "Yêu thích"}
          className="heart"
          onClick={() => save(!saved)}
        >
          <Heart key={String(saved)} fill={saved ? "currentColor" : "none"} />
        </button>
        <div aria-hidden="true" className="word">
          PACE
        </div>
        <div className="echo" aria-hidden="true" />
        <img key={size} className={added ? "jump" : ""} src={image} alt="Giày chạy Pace Aero 02 màu bạc" />
        <small className="mono">EU / {size}</small>
      </div>
      <div className="panel">
        <div className="line">
          <strong>{name}</strong>
          <b>{money(price)}</b>
        </div>
        <div className="size" role="group" aria-label="Cỡ giày EU">
          {[38, 39, 40, 41, 42, 43].map((n) => (
            <button
              key={n}
              disabled={n === 39}
              type="button"
              aria-label={"EU " + n + (n === 39 ? ", hết hàng" : "")}
              aria-pressed={n === size}
              onClick={() => {
                choose(n)
                setAdded(false)
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <button type="button" className="buy" aria-live="polite" onClick={add}>
          {added ? <Check /> : <ShoppingBag />}
          {added ? "Đã thêm · EU " + size : "Thêm vào giỏ"}
          <ArrowUpRight />
        </button>
      </div>
      <style>{`
@keyframes PaceRebound{0%{transform:translate(-11%,-2%) rotate(-9deg)}45%{transform:translate(2%,4%) rotate(3deg)}75%{transform:translate(-.5%,-1%)}100%{transform:none}}
@keyframes PaceHop{0%{transform:none}35%{transform:translateY(-7%) rotate(5deg)}65%{transform:translate(9%,4%) rotate(-3deg)}100%{transform:none}}
@keyframes PaceLove{0%,100%{transform:none}50%{transform:scale(1.4) rotate(10deg)}}
.fg-paceshift {
width:100%;height:auto;aspect-ratio:4/5;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;font-family:var(--fg-sans,Inter,Arial,sans-serif);line-height:1.2;text-align:left;
& *, & *::before, & *::after{box-sizing:border-box}
& button {position:relative;cursor:pointer;background:none;color:inherit;padding:0;border:0;font:inherit;display:inline-flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
& button:active:not(:disabled){scale:.95}
& button:focus-visible, & input:focus-visible{outline:solid 2px #fff;box-shadow:0 0 0 4px #121212;outline-offset:0;z-index:6}
& button svg{width:5cqw;height:5cqw;flex-shrink:0}
& img{display:block;user-select:none;pointer-events:none;-webkit-user-drag:none}
& .mono{font-family:var(--fg-mono,Jet,monospace)}

 background:#f5f5ee;color:#16180e;
 & .track{position:relative;background:linear-gradient(144deg,#e3ff8d,#c7f445 65%,#b4d933);height:76cqw;overflow:hidden}
 & .race{position:absolute;top:5.6cqw;left:5cqw;font-size:2.85cqw;font-weight:700;letter-spacing:.08em;display:flex;align-items:center;gap:2cqw}
 & .race i{display:inline-block;width:7cqw;height:3cqw;background:repeating-linear-gradient(90deg,#15180d 0 1.5cqw,transparent 1.5cqw 2.3cqw);transform:skew(-28deg)}
 & .heart{position:absolute;top:3cqw;right:4cqw;border-radius:50%;width:10.4cqw;height:10.4cqw;background:#ffffffaa;z-index:2}
 & .heart[aria-pressed=true]{color:#ec3e19;background:white}
 & .heart[aria-pressed=true] svg{animation:PaceLove .36s ease-out}
 & .word{position:absolute;inset:11cqw 7cqw auto 4cqw;font:950 36.6cqw/1 Inter,Arial,sans-serif;color:#1e250e;letter-spacing:-.09em;transform:skew(-11deg) scaleY(1.12);text-align:center}
 & .echo{position:absolute;bottom:3.8cqw;left:9cqw;width:68cqw;height:7cqw;opacity:.58;border-radius:50%;background:radial-gradient(closest-side,#131e00,transparent);filter:blur(1.6cqw)}
 & img{position:absolute;width:96cqw;height:63cqw;object-fit:contain;left:2cqw;top:9.5cqw;filter:drop-shadow(0 3cqw 2cqw #27310944);animation:PaceRebound calc(.43s / var(--fg-rate,1)) ease-out both}
 & img.jump{animation:PaceHop .5s ease-out}
 & small{position:absolute;right:5cqw;bottom:3.8cqw;font-size:2.95cqw;font-weight:680}
 & .panel{height:49cqw;padding:4.2cqw 5cqw;display:flex;flex-direction:column;justify-content:space-between}
 & .line{display:flex;align-items:baseline;justify-content:space-between}
 & strong{font-size:6.25cqw;letter-spacing:-.06em;font-weight:800}
 & b{font-size:4.3cqw;letter-spacing:-.038em}
 & .size{display:grid;grid-template-columns:repeat(6,1fr);gap:1.65cqw}
 & .size button{height:11cqw;border-radius:2cqw;border:1px solid #15180a33;font:630 4cqw Inter,Arial,sans-serif;transition:background .18s,color .18s}
 & .size button[aria-pressed=true]{background:#ccf456;border-color:#90ad3a}
 & .size button:disabled{color:#73746e;text-decoration:line-through;cursor:not-allowed}
 & .size button:hover:not(:disabled){border-color:currentColor}
 & .buy{height:14cqw;background:#16180f;border-radius:2.4cqw;color:white;font-size:4.3cqw;gap:2cqw;font-weight:640;letter-spacing:-.02em}
 & .buy svg:last-child{position:absolute;right:4cqw;color:#c7f445;transition:transform .25s;width:6cqw;height:6cqw}
 & .buy:hover svg:last-child {transform:translate(.8cqw,-.8cqw)}

}
@media(prefers-reduced-motion:reduce){.fg-paceshift *,.fg-paceshift *::after,.fg-paceshift *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
