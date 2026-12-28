import { useEffect, useRef, useState } from "react"
import { Check, ShoppingBag, ScanSearch, Shrink, Film } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Range.webp"
export default function PrismFinder({ onAdd, image = asset }: Props = {}) {
  const [zoom, toggle] = useState(false)
  const [film, roll] = useState(false)
  const [point, place] = useState([56, 54])
  const name = "Kino 35",
    variant = film ? "Kèm phim ISO 400" : "Máy ảnh",
    price = film ? 3440000 : 3200000
  const clamp = (n: number) => Math.min(100, Math.max(0, n))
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
    <div className="fg-prismfinder">
      <div className="pc-surface">
        <button
          className="view"
          type="button"
          aria-label="Soi chi tiết máy ảnh, dùng phím mũi tên để dịch chuyển"
          aria-pressed={zoom}
          onClick={(e) => {
            if (!zoom) {
              if (!e.detail || (e.target as Element).closest(".hint")) place([56, 54])
              else {
                const b = e.currentTarget.getBoundingClientRect()
                place([(100 * (e.clientX - b.left)) / b.width, (100 * (e.clientY - b.top)) / b.height])
              }
            }
            toggle(!zoom)
          }}
          onPointerMove={(e) => {
            if (zoom && e.pointerType !== "touch") {
              const b = e.currentTarget.getBoundingClientRect()
              place([
                clamp((100 * (e.clientX - b.left)) / b.width),
                clamp((100 * (e.clientY - b.top)) / b.height),
              ])
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && zoom) {
              e.preventDefault()
              e.stopPropagation()
              toggle(false)
            }
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault()
              toggle(true)
              place(([x, y]) => [
                clamp(x + (e.key === "ArrowRight" ? 8 : e.key === "ArrowLeft" ? -8 : 0)),
                clamp(y + (e.key === "ArrowDown" ? 8 : e.key === "ArrowUp" ? -8 : 0)),
              ])
            }
          }}
        >
          <img
            src={image}
            alt="Kino 35"
            style={{
              transform: zoom
                ? "scale(2.2) translate(" + (50 - point[0]) * 0.46 + "%," + (50 - point[1]) * 0.46 + "%)"
                : "none",
            }}
          />
          <i aria-hidden="true" className="brackets" />
          <span className="mono count">{zoom ? "2.2×" : "35 MM"}</span>
          <span className="hint">
            {zoom ? <Shrink /> : <ScanSearch />}
            {zoom ? "Thu nhỏ" : "Soi chi tiết"}
          </span>
        </button>
        <div className="ticket">
          <div className="info">
            <strong>Kino 35</strong>
            <b className="mono" aria-live="polite">
              {money(price)}
            </b>
          </div>
          <div className="buyrow">
            <button
              className="film"
              type="button"
              aria-pressed={film}
              onClick={() => {
                roll(!film)
                setAdded(false)
              }}
            >
              <Film />
              <span>
                Phim ISO 400<small>+240.000 ₫</small>
              </span>
              <i>{film && <Check />}</i>
            </button>
            <button className="buy" type="button" onClick={add} aria-live="polite">
              {added ? <Check /> : <ShoppingBag />}
              {added ? "Đã thêm" : "Thêm vào giỏ"}
            </button>
          </div>
        </div>
      </div>
      <style>{`
@keyframes PrismFinderMark{0%{opacity:.2;transform:scale(1.25)}65%{transform:scale(.95)}100%{opacity:1;transform:none}}
.fg-prismfinder{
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

 background:#0339c5;color:#15181a;
 & .view{width:100%;height:80cqw;display:block;position:relative;overflow:hidden;color:white;cursor:zoom-in}
 & .view[aria-pressed=true]{cursor:zoom-out}
 & .view:focus-visible{outline-offset:-2cqw}
 & img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform calc(.4s / var(--fg-rate,1)) cubic-bezier(.16,.8,.18,1)}
 & .view[aria-pressed=true] img{transition-duration:.26s}
 & .count,& .hint{position:absolute;font-weight:620;display:flex;align-items:center;gap:1.4cqw}
 & .count{font-size:3.2cqw;top:5cqw;left:6cqw;letter-spacing:.04em;text-shadow:0 1px 4px #0009}
 & .hint{font-size:3.5cqw;background:#121725bf;padding:2.4cqw 3.2cqw;border-radius:1.25cqw;bottom:5cqw;right:5cqw;letter-spacing:-.02em}
 & .brackets{position:absolute;inset:3cqw;border:1.8px solid white;mask:conic-gradient(from 90deg at 5cqw 5cqw,#0000 75%,#000 0) 0 0/calc(100% - 5cqw) calc(100% - 5cqw)}
 & .view[aria-pressed=true] .brackets{inset:29% 33%;border-width:2px;animation:PrismFinderMark .37s ease-out}
 & .ticket{position:absolute;bottom:0;width:100%;height:45cqw;background:#f5f5f0}
 & .info{display:flex;align-items:center;justify-content:space-between;padding:4.3cqw 5cqw 3.5cqw;border-bottom:1px dashed #acb2bc}
 & strong{font-size:8.4cqw;letter-spacing:-.065em;font-weight:790}
 & b{font-size:4.6cqw;letter-spacing:-.06em}
 & .buyrow{display:grid;grid-template-columns:1.1fr 1fr;gap:3cqw;padding:4.8cqw 5cqw}
 & .film{font-size:3.48cqw;font-weight:610;justify-content:space-between;letter-spacing:-.035em;text-align:left;border-radius:1.5cqw}
 & .film small{display:block;font:500 3.15cqw var(--fg-mono,Jet,monospace);color:#545963;margin-top:.6cqw}
 & .film i{border:1px solid #8d909f;width:5.9cqw;height:5.9cqw;display:grid;place-items:center;border-radius:1cqw;margin-right:1cqw}
 & .film[aria-pressed=true] i{color:#fff;background:#0036c8;border-color:transparent}
 & .film svg{width:6cqw;height:6cqw}
 & .film i svg{width:4.5cqw;height:4.5cqw;animation:PrismFinderMark .25s}
 & .buy{border-radius:1.3cqw;color:#fff;background:#033ed4;font-size:3.75cqw;letter-spacing:-.025em;font-weight:625;height:16cqw;gap:1.7cqw}
 @container product (aspect-ratio > 1) {
  & .view{width:55%;height:100%;container-type:inline-size}
  & .ticket{right:0;width:45%;height:100%;display:grid;grid-template-rows:45% 55%;container-type:inline-size}
  & .info{padding:0 9cqw;align-items:start;flex-direction:column;justify-content:center;gap:2.2cqh}
  & strong{font-size:16cqw;font-weight:850}
  & b{font-size:7.2cqw;color:#033ed4}
  & .buyrow{grid-template-columns:1fr;grid-template-rows:1fr 17cqh;padding:2cqh 9cqw 8cqh;gap:3cqh}
  & .film{font-size:6.1cqw;gap:3cqw}
  & .film small{font-size:5.1cqw}
  & .film i{width:10cqw;height:10cqw;flex-shrink:0}
  & .film i svg{width:8cqw;height:8cqw}
  & .film svg{width:10cqw;height:10cqw}
  & .buy{border-radius:2cqw;height:100%;font-size:6.2cqw;gap:3cqw}
  & .buy svg{width:7cqw;height:7cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-prismfinder *,.fg-prismfinder *::after,.fg-prismfinder *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
