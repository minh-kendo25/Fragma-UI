import { useState, useEffect, useRef } from "react"
import { Check, Flower2, Plus, X } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Neroli.webp"
export default function ScentLetter({ onAdd, image = asset }: Props = {}) {
  const [ml, choose] = useState(50)
  const [opened, open] = useState(false)
  const name = "Néroli",
    variant = ml + " ml",
    price = ml === 30 ? 890000 : ml === 50 ? 1250000 : 1990000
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
    <div
      className="fg-scentletter"
      onKeyDown={(e) => {
        if (opened && e.key === "Escape") {
          e.preventDefault()
          e.stopPropagation()
          open(false)
        }
      }}
    >
      <div className="pc-surface">
        <img className={opened ? "blossom" : ""} src={image} alt="Néroli, nước hoa hương hoa cam" />
        <button type="button" aria-expanded={opened} className="sniff" onClick={() => open(!opened)}>
          {opened ? <X /> : <Flower2 />}
          {opened ? "Thu gọn" : "Tầng hương"}
        </button>
        {opened && (
          <div className="aroma" role="region" aria-label="Tầng hương Néroli">
            {[
              ["Đầu", "Cam Bergamot"],
              ["Giữa", "Hoa cam"],
              ["Cuối", "Gỗ tuyết tùng"],
            ].map(([step, item], i) => (
              <div className="strip" key={step} style={{ animationDelay: i * 65 + "ms" }}>
                <span className="mono">
                  0{i + 1} · {step}
                </span>
                <em>{item}</em>
              </div>
            ))}
          </div>
        )}
        <section>
          <div className="head">
            <strong>Néroli</strong>
            <b aria-live="polite">{money(price)}</b>
          </div>
          <div className="options">
            <div className="sizes" role="group" aria-label="Dung tích">
              {[30, 50, 100].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={n === ml}
                  onClick={() => {
                    choose(n)
                    setAdded(false)
                  }}
                >
                  {n} ml
                </button>
              ))}
            </div>
            <button
              type="button"
              className="buy"
              onClick={add}
              aria-label={added ? "Đã thêm " + variant : "Thêm vào giỏ"}
              aria-live="polite"
            >
              {added ? <Check /> : <Plus />}
              {added ? "Đã thêm" : "Giỏ hàng"}
            </button>
          </div>
        </section>
      </div>
      <style>{`
@keyframes ScentLetterOpen{from{transform:translateY(48cqw) rotate(19deg);opacity:.1}to{transform:translateY(0) rotate(0);opacity:1}}
@keyframes ScentLetterClick{0%{opacity:0;transform:translateY(3cqw)}100%{opacity:1;transform:none}}
.fg-scentletter{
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

 background:#c9af86;color:#302519;
 & img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;transition:transform calc(.7s / var(--fg-rate,1)) ease}
 & img.blossom{transform:scale(1.09) translateY(-1%)}
 & .sniff{left:4.5cqw;top:4.5cqw;font-size:3.5cqw;gap:1.7cqw;letter-spacing:-.03em;font-weight:600;border-radius:20cqw;color:#32210d;background:#fff9ecf5;padding:2.75cqw 4.1cqw;z-index:1;box-shadow:0 1cqw 3cqw #45291217}
 & .sniff svg{width:4cqw;height:4cqw;transition:transform .6s}
 & .sniff:hover svg{transform:rotate(55deg)}
 & .aroma{position:absolute;inset:0 0 24cqw;background:linear-gradient(transparent,#362302ba);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2.6cqw;padding-top:9cqw}
 & .strip{width:79%;padding:3.9cqw 4cqw;color:#332815;background:#fffbee;box-shadow:0 1cqw 4cqw #2d1c0a4d;display:flex;align-items:center;justify-content:space-between;transform-origin:15% 90%;animation:ScentLetterOpen .44s cubic-bezier(.16,.9,.29,1.06) both}
 & .strip:first-child{rotate:-7deg;background:#fbe5a2}
 & .strip:nth-child(2){rotate:2deg;margin-left:7cqw}
 & .strip:nth-child(3){rotate:-3deg;background:#e3e6bf}
 & .strip em{font:italic 540 5.35cqw/1.13 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.045em}
 & .strip span{font-size:3cqw}
 & section{position:absolute;left:3.3cqw;right:3.3cqw;bottom:3.3cqw;background:#fff9ec;border-radius:4cqw;padding:3.5cqw 4.4cqw 4cqw;box-shadow:0 .6cqw 3cqw #33170c15}
 & .head,& .options{display:flex;align-items:center;justify-content:space-between}
 & .head{margin-bottom:3.5cqw;align-items:baseline}
 & .head strong{font:500 9cqw/1.13 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.065em}
 & .head b{font-size:4.6cqw;letter-spacing:-.03em;font-weight:580;font-variant-numeric:tabular-nums}
 & .sizes{display:flex;gap:1.1cqw}
 & .sizes button{height:11.3cqw;padding:0 2.4cqw;font-size:3.45cqw;letter-spacing:-.035em;border:1px solid #4e34152e;border-radius:20cqw;transition:background .2s}
 & .sizes button[aria-pressed=true]{border-color:#594723;background:#f0e7d0;font-weight:660}
 & .buy{background:#342719;color:#fffae9;font-size:3.7cqw;font-weight:570;width:30cqw;height:11.3cqw;gap:1cqw;border-radius:20cqw;letter-spacing:-.04em}
 & .buy svg{width:4.6cqw;animation:ScentLetterClick .25s ease-out}
 @container product (aspect-ratio > 1){
   & img{width:56%;object-position:50% 40%}
   & .sniff{left:2cqw;top:5cqh;padding:0 1.7cqw;height:13%;gap:.8cqw;font-size:min(2.7cqw,5cqh)}
   & .sniff svg{width:1.3em;height:1.3em}
   & .aroma{inset:0 44% 0 0;gap:3cqh;padding-top:12cqh;container-type:inline-size}
   & .strip{padding:3.5cqh 4cqw}
   & .strip em{font-size:6.5cqw}
   & .strip span{font-size:4cqw}
   & section{inset:0 0 0 56%;border-radius:0;padding:9cqh 4cqw;display:flex;flex-direction:column;justify-content:space-between;container-type:inline-size}
   & .head,& .options{flex-direction:column;gap:5cqh;margin:0;align-items:flex-start}
   & .head strong{font-size:27cqw}
   & .head b{font-size:9cqw}
   & .sizes{width:100%;gap:2cqw}
   & .sizes button{flex:1;height:13cqh;padding:0;font-size:6.4cqw;white-space:nowrap}
   & .buy{width:100%;height:16cqh;font-size:8cqw;gap:3cqw}
   & .buy svg{width:1.2em;height:1.2em}
 }
}
@media(prefers-reduced-motion:reduce){.fg-scentletter *,.fg-scentletter *::after,.fg-scentletter *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
