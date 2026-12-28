import { useState, useEffect, useRef } from "react"
import { Check, ShoppingBag, CloudRain, CloudSun, Mountain } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Alpine.webp"
export default function StormShell({ onAdd, image = asset }: Props = {}) {
  const [size, fit] = useState("M"),
    [rain, test] = useState(false)
  const name = "Áo khoác Strata",
    variant = "Cam núi · " + size,
    price = 2480000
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
    <div className="fg-stormshell" data-rain={rain}>
      <div className="pc-surface">
        <img src={image} alt="Áo khoác đi núi Strata màu cam trên nền hồ" />
        {rain && (
          <div className="ss-shower" aria-hidden="true">
            {Array.from({ length: 38 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 47) % 116) + "%",
                  top: ((i * 73) % 100) + "%",
                  height: 3 + (i % 4) * 2 + "cqw",
                  animationDelay: -(i % 13) * 0.06 + "s",
                  animationDuration: 0.46 + (i % 5) * 0.07 + "s",
                }}
              />
            ))}
            {Array.from({ length: 17 }, (_, i) => (
              <b
                key={i}
                style={{
                  width: 1 + (i % 4) * 0.45 + "cqw",
                  left: ((i * 23) % 42) + 29 + "%",
                  top: ((i * 41) % 62) + 9 + "%",
                  animationDelay: (i % 8) * 0.14 + "s",
                }}
              />
            ))}
          </div>
        )}
        <span className="ss-mark">
          <Mountain strokeWidth={2.6} /> RIDGE
        </span>
        <button
          type="button"
          onClick={() => test(!rain)}
          aria-label="Thử mưa"
          aria-pressed={rain}
          className="ss-test"
        >
          {rain ? <CloudSun /> : <CloudRain />}
          {rain ? "Tạnh mưa" : "Thử mưa"}
        </button>
        <div className="ss-spec">
          <small className="mono">ÁO KHOÁC / 3 LỚP</small>
          <b>
            STRATA<span>®</span>
          </b>
          <div role="group" aria-label="Chọn cỡ áo">
            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                type="button"
                className="ss-size"
                aria-pressed={s === size}
                onClick={() => {
                  fit(s)
                  setAdded(false)
                }}
              >
                {s}
              </button>
            ))}
            <button
              type="button"
              className="buy"
              aria-label={"Thêm " + name + " cỡ " + size + " · " + money(price)}
              onClick={add}
            >
              {added ? <Check /> : <ShoppingBag />}
              {money(price)}
            </button>
          </div>
        </div>
      </div>
      <style>{`
@keyframes SsDownpour{from{transform:translate(6cqw,-116cqw) rotate(8deg)}to{transform:translate(-28cqw,133cqw) rotate(8deg)}}
@keyframes SsPearls{0%{scale:0}14%{scale:1;translate:0 0}36%{translate:0 3cqw}47%{translate:-1cqw 4cqw}69%{scale:.92 1.53;translate:-2cqw 21cqw}78%{opacity:0}89%{scale:0;translate:0 0}100%{scale:1;opacity:1}}
@keyframes SsSky{0%,7%,14%,100%{opacity:0}4%,9%{opacity:.63}}
.fg-stormshell{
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

 background:#242e34;color:white;
 & img,& .ss-shower,& .ss-shower:after{position:absolute;inset:0;height:100%;width:100%;pointer-events:none}
 & img{object-fit:cover;transition:filter .5s}
 &[data-rain=true] img{filter:brightness(.78) contrast(1.15) saturate(.81)}
 & .ss-shower{background:linear-gradient(#1938544d,#7bb3d111 63%,transparent)}
 & .ss-shower:after{content:"";background:linear-gradient(65deg,transparent 20%,#f4fcff);opacity:0;animation:SsSky 1.8s}
 & .ss-shower i{position:absolute;width:.38cqw;background:linear-gradient(transparent,#eef8ffad);transform:rotate(8deg);animation:SsDownpour linear 6}
 & .ss-shower b{position:absolute;aspect-ratio:.94;border-radius:54% 47% 52% 46%;background:radial-gradient(ellipse at 30% 15%,white 5%,#ffffffe0 12%,transparent 29%),linear-gradient(156deg,#24060570 37%,#fff4 70%,#fff 88%);box-shadow:.12cqw .33cqw .35cqw #37100aaa;animation:SsPearls 2.3s ease-in-out backwards}
 & .ss-mark,& .ss-test{position:absolute;top:5cqw;display:flex;gap:1.5cqw;align-items:center;height:11cqw;font-size:3.9cqw}
 & .ss-mark{left:5cqw;font-weight:890;letter-spacing:-.05em;color:#101d24}
 &[data-rain=true] .ss-mark{color:white}
 & .ss-mark svg{width:7.5cqw;height:7.5cqw}
 & .ss-test{background:#111d22ec;right:5cqw;padding:0 3.5cqw;border-radius:9cqw;font-weight:640}
 & .ss-test[aria-pressed=true]{background:#daff73;color:#141f26}
 & .ss-spec{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#160900d9 92%);padding:13cqw 5cqw 5cqw}
 & .ss-spec b{font:900 15.3cqw/.99 var(--fg-sans,Inter,sans-serif);letter-spacing:-.07em;display:block;margin:1.4cqw 0 4.5cqw}
 & .ss-spec b span{font-size:4cqw;vertical-align:top;line-height:1.8}
 & small{font-size:3.5cqw;letter-spacing:.07em}
 & .ss-spec div{display:flex;align-items:center}
 & .ss-size{width:10.4cqw;height:11.5cqw;font-weight:650;font-size:4cqw;border-block:1px solid #fffa}
 & .ss-size:first-child{border-left:1px solid #fffa;border-radius:1.6cqw 0 0 1.6cqw}
 & .ss-size:nth-child(4){border-right:1px solid #fffa;border-radius:0 1.6cqw 1.6cqw 0}
 & .ss-size[aria-pressed=true]{background:white;color:black}
 & .buy{margin-left:auto;gap:2.5cqw;width:44cqw;height:11.5cqw;font-size:4.3cqw;background:#daff73;color:#142024;font-weight:740;border-radius:1.6cqw}
 @container product (aspect-ratio > 1){
   & img,& .ss-shower{width:54%;object-position:50% 10%}
   & .ss-shower{overflow:hidden;container-type:inline-size}
   & .ss-mark,& .ss-test{top:8%;height:13%;gap:1cqw;font-size:2.7cqw}
   & .ss-mark{left:3%;text-shadow:0 0 1cqw #ffffff60}
   & .ss-mark svg{width:5cqw;height:5cqw}
   & .ss-test{left:58%;right:auto;padding:0 2.5cqw;background:#ffffff20}
   & .ss-test svg{width:1.25em;height:1.25em}
   & .ss-spec{inset:29% 4% 8% 58%;padding:0;background:none;container-type:inline-size;display:flex;flex-direction:column;justify-content:space-between}
   & small{font-size:6cqw}
   & .ss-spec b{font-size:23cqw;margin:0}
   & .ss-spec b span{font-size:7cqw}
   & .ss-spec div{display:grid;grid-template-columns:repeat(4,1fr);gap:4cqh 0}
   & .ss-size{width:100%;height:13cqh;font-size:6.7cqw}
   & .buy{grid-column:1/-1;font-size:7.8cqw;width:100%;height:16cqh;border-radius:3cqw}
   & .buy svg{width:1.2em;height:1.2em}
 }
}
@media(prefers-reduced-motion:reduce){.fg-stormshell *,.fg-stormshell *::after,.fg-stormshell *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
