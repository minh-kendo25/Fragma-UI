import { useState, useEffect, useRef } from "react"
import { Check, ShoppingBag, Plane, Plus, Tags } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Case.webp"
export default function CabinTags({ onAdd, image = asset }: Props = {}) {
  const cities = ["Tokyo", "Hà Nội", "Paris"]
  const [tags, stamp] = useState([true, true, false])
  const name = "Vali Oslo 20″",
    variant = cities.filter((_, i) => tags[i]).join(" + ") || "Không tem",
    price = 1350000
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
    <div className="fg-cabintags">
      <div className="pc-surface">
        <div className="ct-case">
          <img src={image} alt="Vali xách tay vỏ nhôm bạc" />
          {tags[0] && (
            <div className="ct-label tokyo">
              <div>
                <svg viewBox="0 0 60 30" aria-hidden="true">
                  <circle cx="30" cy="12" r="12" fill="#ef3720" />
                  <path d="M0 30L24 11H36L60 30" fill="#11305a" />
                  <path d="M16 17L24 11H36L44 17L36 15L33 18L27 15L25 17" fill="#fff" />
                </svg>
                TOKYO
              </div>
            </div>
          )}
          {tags[1] && (
            <div className="ct-label hanoi">
              <div>
                ★ HÀ NỘI ★<small>VIỆT NAM</small>
              </div>
            </div>
          )}
          {tags[2] && (
            <div className="ct-label paris">
              <div>
                <Plane /> PARIS
              </div>
            </div>
          )}
        </div>
        <span className="ct-brand mono">
          OSLO<sup>®</sup>
          <small>20″ / S</small>
        </span>
        <div className="ct-tags">
          <Tags aria-hidden="true" />
          {cities.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={tags[i]}
              aria-label={"Dán tem " + c}
              onClick={() => {
                stamp(tags.map((v, j) => (j === i ? !v : v)))
                setAdded(false)
              }}
            >
              {tags[i] ? <Check /> : <Plus />}
              {c}
            </button>
          ))}
        </div>
        <div className="ct-info">
          <div>
            <b>Vali Oslo</b>
            <span>Nhôm bạc · 36 lít</span>
          </div>
          <button className="buy" type="button" onClick={add} aria-label={"Thêm vali · " + money(price)}>
            {added ? <Check /> : <ShoppingBag />}
            {money(price)}
          </button>
        </div>
      </div>
      <style>{`
@keyframes CtStamp{0%{transform:perspective(160px) translate3d(-18%,40%,90px) rotateX(65deg);opacity:0}55%{transform:perspective(160px) translateZ(2px) rotateX(-22deg);opacity:1}76%{transform:scale(.88,1.02)}100%{transform:scale(1)}}
@keyframes CtSeal{from{opacity:1;scale:.8}to{opacity:0;scale:1.45}}
.fg-cabintags{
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

 background:#ffca0c;color:#211e18;
 & .ct-case{position:absolute;top:0;left:0;width:100%;height:86cqw;overflow:hidden}
 & img{width:100%;height:auto;position:absolute;top:-15cqw}
 & .ct-brand{position:absolute;left:5cqw;top:5cqw;font-size:5cqw;letter-spacing:-.04em;font-weight:bold}
 & sup{font-size:2.8cqw}
 & small{display:block;font:600 3.1cqw var(--fg-mono,monospace);letter-spacing:.08em}
 & .ct-label{position:absolute;filter:drop-shadow(.35cqw .5cqw .3cqw #29120055);font-weight:900;text-align:center;}
 & .ct-label>div{animation:CtStamp .53s both;transform-origin:50% 15%;background:#fff8dd;border:1cqw solid #fff8dd;}
 & .ct-label:after{content:"";position:absolute;inset:0;border-radius:40%;border:.8cqw solid white;opacity:0;animation:CtSeal .32s .28s}
 & .tokyo{rotate:-17deg;top:26cqw;left:27cqw;color:#11305a;font-size:4.5cqw;letter-spacing:-.06em}
 & .tokyo>div{width:23cqw;height:21cqw;padding:1cqw;border-radius:48% 48% 34% 34%;box-shadow:inset 0 0 0 .5cqw #11305a}
 & .tokyo svg{display:block;width:100%;height:11cqw}
 & .hanoi{top:46cqw;left:45cqw;rotate:14deg;color:#ffed93;font-size:4.5cqw;letter-spacing:-.04em}
 & .hanoi>div{background:#dd361e;border-radius:2.3cqw;padding:1.2cqw 1.6cqw;box-shadow:inset 0 0 0 .5cqw #9e2506}
 & .hanoi small{color:#fff;letter-spacing:.35em}
 & .paris{rotate:-8deg;top:63.5cqw;left:29cqw;color:#fff;font-size:4.8cqw}
 & .paris>div{background:#146951;border-radius:8cqw;padding:1.5cqw 3cqw;display:flex;align-items:center;gap:1cqw}
 & .paris svg{width:5cqw;height:5cqw}
 & .ct-tags{position:absolute;inset:81cqw 0 auto;display:flex;gap:1.8cqw;align-items:center;padding:3.8cqw 5cqw;background:#ffcf17}
 & .ct-tags>svg{width:6cqw;height:6cqw;margin-right:auto}
 & .ct-tags button{border:1px solid #271d19;border-radius:1.75cqw;gap:1cqw;height:10cqw;min-width:24.7cqw;font-size:3.9cqw;font-weight:650;}
 & .ct-tags button[aria-pressed=true]{background:#241f17;color:#fff8d5}
 & .ct-tags button svg{width:4cqw}
 & .ct-info{position:absolute;inset:98cqw 0 0;background:#fff9e8;display:flex;align-items:center;justify-content:space-between;padding:0 5cqw;border-top:.5cqw dashed #443d27;}
 & .ct-info b{font-size:6.9cqw;letter-spacing:-.06em}
 & .ct-info span{display:block;font-size:3.5cqw;margin-top:1cqw}
 & .buy{gap:2.4cqw;background:#241f17;color:white;font-size:4.3cqw;font-weight:700;border-radius:2.4cqw;padding:4cqw 3.8cqw}
 @container product (aspect-ratio > 1) {
  & .ct-case{width:52%;height:100%;container-type:inline-size}
  & img{top:calc(50% - 57cqw)}
  & .tokyo{top:calc(50% - 16cqw)}
  & .hanoi{top:calc(50% + 4cqw)}
  & .paris{top:calc(50% + 21.5cqw)}
  & .ct-brand{font-size:3.5cqw;top:4cqh;left:3cqw}
  & .ct-brand small,& sup{font-size:2cqw}
  & .ct-info{inset:0 0 0 52%;border:0;border-left:.32cqw dashed #443d27;flex-direction:column;align-items:stretch;padding:7cqh 4cqw}
  & .ct-info b{font-size:5.65cqw}
  & .ct-info span{font-size:2.55cqw}
  & .ct-tags{z-index:1;inset:39% 4% auto 56%;padding:0;background:none;display:grid;grid-template-columns:1fr 1fr;gap:1cqw}
  & .ct-tags>svg{display:none}
  & .ct-tags button{font-size:2.5cqw;min-width:0;height:13cqh;border-radius:1cqw}
  & .ct-tags button[aria-pressed=true]{background:#ffcf17;color:#221b0b}
  & .ct-tags button svg{width:2.9cqw}
  & .ct-tags button:last-child{grid-column:1/-1}
  & .buy{height:16cqh;font-size:3cqw;padding:0;border-radius:1.4cqw}
  & .buy svg{width:3.7cqw;height:3.7cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-cabintags *,.fg-cabintags *::after,.fg-cabintags *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
