import { useState, useEffect, useRef, useId } from "react"
import { Check, ShoppingBag } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Collar.webp"
export default function PearlDrape({ onAdd, image = asset }: Props = {}) {
  const [length, change] = useState(1),
    uid = useId().replace(/:/g, "")
  const name = "Perle N°8",
    variant = 40 + 5 * length + " cm",
    price = 1850000 + length * 150000
  const drop = 141 + length * 32
  const chain =
    "M91 29 C102 " + drop * 0.52 + " 139 " + drop + " 160 " + drop + " S218 " + drop * 0.52 + " 229 29"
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
    <div className="fg-pearldrape">
      <div className="pc-surface">
        <img src={image} alt="Mặt ngọc trai trên dây vàng, phối cùng áo lụa xanh đêm" />
        <svg viewBox="0 0 320 400" aria-hidden="true">
          <defs>
            <radialGradient id={uid + "n"} cx=".32" cy=".23" r=".8">
              <stop stopColor="white" />
              <stop offset=".21" stopColor="#fffced" />
              <stop offset=".47" stopColor="#eedbd0" />
              <stop offset=".7" stopColor="#baa7a4" />
              <stop offset=".86" stopColor="#efe9cf" />
              <stop offset="1" stopColor="#af9581" />
            </radialGradient>
            <linearGradient id={uid + "g"} x1="0" x2="1">
              <stop stopColor="#ac7135" />
              <stop offset=".38" stopColor="#fff3a4" />
              <stop offset=".6" stopColor="#dfa146" />
              <stop offset="1" stopColor="#ffe08a" />
            </linearGradient>
          </defs>
          <g fill="none" strokeWidth="2.1" className="chain">
            <path d={chain} stroke={"url(#" + uid + "g)"} />
            <path d={chain} stroke="#fffbdc" strokeWidth="1.3" strokeDasharray="2 2" />
            <path d={chain} stroke="#6c4509" strokeWidth=".85" strokeDasharray="1.2 2.8" />
          </g>
          <g className="pearl" style={{ transform: "translate(160px," + drop + "px)" }}>
            <g className={length === 0 ? "left" : "right"} key={length}>
              <ellipse cy="2" rx="2.2" ry="4.3" fill="none" stroke={"url(#" + uid + "g)"} strokeWidth="2" />
              <path d="M-3 5H3L6 10H-6Z" fill={"url(#" + uid + "g)"} />
              <path d="M0 6C6 6 11 16 11 21A11 11 0 1 1 -11 21C-11 16 -6 6 0 6" fill={"url(#" + uid + "n)"} />
              <ellipse cx="-3" cy="14" rx="2.3" ry="1.8" fill="white" />
              <path className="glint" fill="#fff" d="M0 -17Q1 -1 14 0Q1 1 0 17Q-1 1 -14 0Q-1 -1 0 -17" />
            </g>
          </g>
        </svg>
        <div className="pd-detail">
          <div className="pd-bar">
            <strong>
              Perle <i>N°8</i>
            </strong>
            <span>
              Ngọc trai
              <br />
              Akoya
            </span>
          </div>
          <div className="pd-bar">
            <div role="group" aria-label="Độ dài dây chuyền">
              {[40, 45, 50].map((n, i) => (
                <button
                  key={n}
                  type="button"
                  className="pd-length"
                  aria-label={n + " cm"}
                  aria-pressed={i === length}
                  onClick={() => {
                    change(i)
                    setAdded(false)
                  }}
                >
                  {n}
                </button>
              ))}
              <small>cm</small>
            </div>
            <button
              type="button"
              className="buy"
              onClick={add}
              aria-label={"Thêm " + name + " " + variant + " · " + money(price)}
            >
              {money(price)}
              {added ? <Check /> : <ShoppingBag />}
            </button>
          </div>
        </div>
      </div>
      <style>{`
@keyframes PdSwing{0%{rotate:0deg}28%{rotate:var(--sway,25deg)}58%{rotate:calc(var(--sway,25deg)*-.39)}79%{rotate:5deg}100%{rotate:0deg}}
@keyframes PdLight{0%,42%,100%{scale:0;rotate:0deg}62%{scale:1;rotate:90deg}81%{scale:.35;rotate:145deg}}
.fg-pearldrape{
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

 background:#090d16;color:#fff9e8;
 & .pc-surface>img,& .pc-surface>svg{position:absolute;inset:0;width:100%;height:100%}
 & .chain path{transition:d .64s cubic-bezier(.26,.05,.27,1.25)}
 & .chain,& .pearl{filter:drop-shadow(.3px 2px 1px #220d0080)}
 & .pearl{transition:transform .64s cubic-bezier(.26,.05,.27,1.25)}
 & .pearl g{animation:PdSwing .94s ease-in-out}
 & .pearl .left{--sway:-25deg}
 & .glint{translate:-5px 13px;scale:0;animation:PdLight 1.2s both}
 & .pd-detail{position:absolute;inset:auto 0 0;padding:10cqw 6cqw 6cqw;background:linear-gradient(transparent,#060a14ea 55%);}
 & .pd-bar{display:flex;align-items:center;justify-content:space-between;}
 & .pd-bar:first-child{border-bottom:1px solid #fff5;padding-bottom:3cqw;margin-bottom:4cqw}
 & strong{font:400 13cqw/1 var(--fg-serif,Georgia,serif);letter-spacing:-.07em}
 & i{color:#ffdfa6;font-size:10cqw}
 & span{font-size:3.6cqw;text-align:right;line-height:1.35}
 & .pd-length{border-radius:50%;height:10cqw;width:10cqw;font-size:4.1cqw}
 & .pd-length:hover{background:#fff2}
 & .pd-length[aria-pressed=true]{border:1px solid #ffdfa6;color:#ffdfa6}
 & small{font-size:3.2cqw;opacity:.8;margin-left:1cqw}
 & .buy{gap:3cqw;color:#12141c;background:#ffedc9;border-radius:1.2cqw;font-weight:650;font-size:4.2cqw;width:45cqw;height:12cqw}
 @container product (aspect-ratio > 1) {
   & .pc-surface>img,& .pc-surface>svg{width:58%;height:72.5cqw}
   & .pc-surface>img{mask-image:linear-gradient(90deg,#000 78%,transparent)}
   & .pd-detail{inset:0 0 0 55%;padding:0 4cqw 0 1cqw;background:none;display:flex;flex-direction:column;justify-content:center;container-type:inline-size}
   & .pd-bar{flex-direction:column;align-items:stretch;gap:5cqw}
   & .pd-bar:first-child{padding-bottom:8cqw;margin-bottom:8cqw}
   & strong{font-size:20cqw}
   & i{font-size:15cqw}
   & span{text-align:left;font-size:6cqw;letter-spacing:.08em;color:#ffdfa6}
   & .pd-length{width:21cqw;height:21cqw;font-size:7cqw}
   & small{font-size:6cqw}
   & .buy{width:100%;height:20cqw;gap:6cqw;font-size:7cqw}
   & .buy svg{width:8cqw;height:8cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-pearldrape *,.fg-pearldrape *::after,.fg-pearldrape *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
