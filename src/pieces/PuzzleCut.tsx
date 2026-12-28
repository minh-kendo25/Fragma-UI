import { useState, useEffect, useRef, useId, useMemo } from "react"
import { Check, ShoppingBag, Puzzle } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Puzzle.webp"

// Work in units of one tile. Adjacent edges use the same tab viewed in reverse.
function seam(x: number, y: number, dx: number, dy: number, n: number) {
  const edge = dx ? y : x
  if (edge === 0 || edge === n) return "L" + (x + dx) + " " + (y + dy)
  const sign = (dx + dy) * ((x + y + (dx + dy < 0 ? 1 : 0)) % 2 ? 1 : -1)
  const p = (t: number, h: number) => x + dx * t - dy * h * sign + " " + (y + dy * t + dx * h * sign) + " "
  return (
    "L" +
    p(0.37, 0) +
    "C" +
    p(0.48, 0) +
    p(0.23, 0.23) +
    p(0.5, 0.23) +
    "C" +
    p(0.77, 0.23) +
    p(0.52, 0) +
    p(0.63, 0) +
    "L" +
    p(1, 0)
  )
}
function outline(x: number, y: number, n: number) {
  return (
    "M" +
    x +
    " " +
    y +
    seam(x, y, 1, 0, n) +
    seam(x + 1, y, 0, 1, n) +
    seam(x + 1, y + 1, -1, 0, n) +
    seam(x, y + 1, 0, -1, n) +
    "Z"
  )
}
export default function PuzzleCut({ onAdd, image = asset }: Props = {}) {
  const uid = useId().replace(/:/g, ""),
    [n, cut] = useState(4),
    [joined, place] = useState(false)
  const name = "Tranh ghép Capri",
    variant = n * n + " mảnh",
    price = n === 4 ? 159000 : n === 6 ? 219000 : 289000
  const [added, setAdded] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function add() {
    onAdd?.(name, variant, price)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1450)
  }
  const pieces = useMemo(
    () => Array.from({ length: n * n }, (_, i) => outline(i % n, Math.floor(i / n), n)),
    [n],
  )
  const gaps = [n - 1, n * n - n, n * n - 1]
  return (
    <div className="fg-puzzlecut">
      <div className="pc-surface">
        <div className="pc-head">
          <Puzzle />
          Capri
          <span className="mono">
            TRANH GHÉP
            <br />
            20 × 20 CM
          </span>
        </div>
        <button
          className="pc-board"
          type="button"
          aria-label={joined ? "Tách ba mảnh ghép" : "Ghép ba mảnh còn lại"}
          aria-pressed={joined}
          onClick={() => place(!joined)}
        >
          <svg viewBox={"0 0 " + n + " " + n} aria-hidden="true" key={n}>
            <defs>
              <image id={uid + "poster"} href={image} width={n} height={n} />
              <clipPath id={uid + "edge"}>
                {pieces.map((d, i) => !gaps.includes(i) && <path key={i} d={d} />)}
              </clipPath>
              {gaps.map((i) => (
                <clipPath key={i} id={uid + "gap" + i}>
                  <path d={pieces[i]} />
                </clipPath>
              ))}
            </defs>
            <rect width={n} height={n} fill="#1c1532" />
            <use href={"#" + uid + "poster"} opacity=".2" />
            <use clipPath={"url(#" + uid + "edge)"} href={"#" + uid + "poster"} />
            <path d={pieces.join(" ")} fill="none" stroke="#170831" strokeOpacity=".65" strokeWidth={n * 0.004} />
            <g>
              {gaps.map((i, j) => (
                <g
                  key={i}
                  style={{
                    transformOrigin:
                      (((i % n) + 0.5) * 100) / n + "% " + ((Math.floor(i / n) + 0.5) * 100) / n + "%",
                  }}
                  className={"pc-bit pc-bit" + j}
                >
                  <use clipPath={"url(#" + uid + "gap" + i + ")"} href={"#" + uid + "poster"} />
                  <path
                    d={pieces[i]}
                    stroke="#fffaf0"
                    strokeWidth={n * 0.004}
                    strokeOpacity={joined ? 0 : 1}
                    fill="none"
                  />
                </g>
              ))}
            </g>
          </svg>
        </button>
        <div className="pc-footer">
          <div>
            <b>{money(price)}</b>
            <div role="group" aria-label="Số mảnh của tranh">
              {[4, 6, 8].map((k) => (
                <button
                  key={k}
                  type="button"
                  className="pc-n"
                  aria-label={k * k + " mảnh"}
                  aria-pressed={k === n}
                  onClick={() => {
                    cut(k)
                    place(false)
                    setAdded(false)
                  }}
                >
                  {k * k}
                </button>
              ))}
              <span>mảnh</span>
            </div>
          </div>
          <button className="buy" type="button" onClick={add} aria-label={"Thêm tranh " + variant + " vào giỏ"}>
            {added ? <Check /> : <ShoppingBag />}
          </button>
        </div>
      </div>
      <style>{`
.fg-puzzlecut{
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

 background:#e0d9ff;color:#282044;
 & .pc-head{position:absolute;inset:0 6cqw auto;display:flex;align-items:center;height:20cqw;font:italic 730 11cqw/1 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.07em}
 & .pc-head svg{width:8cqw;height:8cqw;rotate:-20deg;margin-right:3cqw;fill:#a38af2}
 & .pc-head .mono{font-weight:620;font-style:normal;margin-left:auto;font-size:3.25cqw;line-height:1.35;letter-spacing:.06em;text-align:right}
 & .pc-board{position:absolute;inset:20cqw 12cqw auto;width:76cqw;height:76cqw;box-shadow:0 .8cqw 0 #615083,0 2cqw 3cqw #34145d3b}
 & .pc-board svg{width:100%;height:100%;overflow:visible}
 & .pc-bit{transform-box:view-box;transition:transform .58s cubic-bezier(.46,.05,.12,1.19),filter .45s}
 & .pc-bit1{transition-delay:.1s}
 & .pc-bit2{transition-delay:.2s}
 & .pc-board[aria-pressed=false] .pc-bit{filter:drop-shadow(.01px .04px .03px #120d2877)}
 & .pc-board[aria-pressed=false] .pc-bit0{transform:translate(6%,4%) rotate(13deg)}
 & .pc-board[aria-pressed=false] .pc-bit1{transform:translate(-7%,-6%) rotate(-17deg)}
 & .pc-board[aria-pressed=false] .pc-bit2{transform:translate(6%,-5%) rotate(23deg)}
 & .pc-footer{position:absolute;inset:auto 6cqw 4cqw;display:flex;align-items:center;justify-content:space-between}
 & .pc-footer b{font-size:5.8cqw;letter-spacing:-.05em}
 & .pc-footer [role=group]{display:flex;gap:1.6cqw;align-items:center;margin-top:2cqw;font-size:3.9cqw}
 & .pc-n{border:1px solid #584d76;border-radius:6cqw;width:13cqw;height:9.6cqw;font-weight:660}
 & .pc-n[aria-pressed=true]{background:#282044;color:white}
 & .buy{width:17cqw;height:17cqw;border-radius:50%;background:#282044;color:#e0d9ff}
 & .buy svg{width:7cqw;height:7cqw}
 @container product (aspect-ratio > 1){
   & .pc-board{inset:50% auto auto 27%;translate:-50% -50%;width:min(43cqw,78cqh);height:min(43cqw,78cqh)}
   & .pc-head,& .pc-footer{left:55%;right:5%}
   & .pc-head{top:12%;height:19%;font-size:7.2cqw}
   & .pc-head svg{width:5.5cqw;height:5.5cqw;margin-right:1.5cqw}
   & .pc-head .mono{font-size:2.1cqw}
   & .pc-footer{bottom:12%;display:grid;grid-template-columns:1fr auto;gap:10cqh 0}
   & .pc-footer>div{display:contents}
   & .pc-footer b{font-size:5.3cqw}
   & .pc-footer [role=group]{grid-column:1/-1;grid-row:1;margin:0;font-size:2.65cqw;justify-content:space-between;gap:0}
   & .pc-n{width:8.7cqw;height:13cqh}
   & .buy{width:10cqw;height:10cqw}
   & .buy svg{width:5.2cqw;height:5.2cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-puzzlecut *,.fg-puzzlecut *::after,.fg-puzzlecut *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
