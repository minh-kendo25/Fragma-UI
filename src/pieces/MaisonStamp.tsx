import { useEffect, useRef, useState } from "react"
import { Check, ShoppingBag, PenLine, X } from "lucide-react"
type Props = {
  onAdd?: (name: string, variant: string, price: number) => void
  image?: string
}
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫"

const asset = "/products/Carry.webp"
export default function MaisonStamp({ onAdd, image = asset }: Props = {}) {
  const [editing, edit] = useState(false)
  const [text, engrave] = useState("")
  const stamp = text
    .trim()
    .normalize("NFC")
    .toLocaleUpperCase("vi")
    .replace(/[^\p{L}0-9]/gu, "")
    .slice(0, 3)
  const field = useRef<HTMLInputElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const name = "Túi Lune",
    variant = stamp ? "Đỏ rượu · " + stamp : "Đỏ rượu",
    price = 2480000
  function finish() {
    edit(false)
    toggle.current?.focus()
  }
  useEffect(() => {
    if (editing) field.current?.focus({ preventScroll: true })
  }, [editing])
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
      className="fg-maisonstamp"
      data-open={editing}
      onKeyDown={(e) => {
        if (e.key === "Escape" && editing) {
          e.preventDefault()
          e.stopPropagation()
          finish()
        }
      }}
    >
      <div className="pc-surface">
        <div className="stylebook">
          <img src={image} alt="Túi đeo vai Lune da đỏ rượu" />
          {stamp && (
            <span className="initials" key={stamp}>
              {stamp}
            </span>
          )}
        </div>
        <div className="copy">
          <strong>Lune</strong>
          <span>Da hạt · Đỏ rượu</span>
        </div>
        <button
          type="button"
          className="monogram"
          aria-expanded={editing}
          ref={toggle}
          onClick={() => edit(!editing)}
        >
          {editing ? <X /> : <PenLine />}
          {editing ? "Đóng" : stamp ? "Sửa chữ" : "Ép tên"}
        </button>
        <div className="bottom">
          {editing && (
            <div className="personal">
              <label>
                Ép nhũ vàng miễn phí <span>Tối đa 3 chữ</span>
                <input
                  ref={field}
                  type="text"
                  aria-label="Chữ ép trên túi, tối đa ba ký tự"
                  maxLength={3}
                  spellCheck={false}
                  placeholder="ABC"
                  value={text}
                  onChange={(e) => {
                    engrave(e.target.value)
                    setAdded(false)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing) finish()
                  }}
                />
              </label>
              <button type="button" className="done" onClick={finish}>
                Xong
              </button>
            </div>
          )}
          <button
            type="button"
            className="buy"
            onClick={() => {
              if (editing) edit(false)
              add()
            }}
            aria-live="polite"
          >
            <b>{money(price)}</b>
            <span>
              {added ? <Check /> : <ShoppingBag />}
              {added ? "Đã thêm" : "Thêm vào giỏ"}
            </span>
          </button>
        </div>
      </div>
      <style>{`
@keyframes MaisonStampImprint{0%{transform:scale(1.7);opacity:0}55%{transform:scale(.84)}75%{transform:scale(1.04);color:white}100%{transform:scale(1)}}
@keyframes MaisonStampOpen{0%{transform:translateY(10cqw);opacity:0}100%{transform:none;opacity:1}}
.fg-maisonstamp{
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

 background:#44231b;color:#fffaec;
 & .stylebook,& .stylebook:after,& img{position:absolute;inset:0;width:100%;height:100%}
 & .stylebook{transform-origin:45% 89%;transition:transform calc(.55s / var(--fg-rate,1)) cubic-bezier(.2,.8,.16,1)}
 &[data-open=true] .stylebook{transform:translateY(-18%) scale(1.42)}
 & .stylebook:after{content:'';background:linear-gradient(#23130791,transparent 34%,transparent 68%,#21140594)}
 & img{object-fit:cover}
 & .initials{position:absolute;top:75%;left:46%;translate:-50% -50%;rotate:-4deg;font:600 4.1cqw/1 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:.13em;color:#f8d392;text-shadow:0 1px .6px #5b351b,0 -1px .9px #341103;animation:MaisonStampImprint .38s ease-out}
 & .copy{position:absolute;top:5.3cqw;left:5.5cqw;text-shadow:0 .5cqw 4cqw #27160c57}
 & .copy strong{display:block;line-height:1;font:italic 480 14.5cqw/.96 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.065em}
 & .copy span{display:block;font-size:3.7cqw;margin:2cqw 0 0 .6cqw}
 & .monogram{position:absolute;right:5cqw;top:6.6cqw;background:#fff9eeef;color:#471a10;padding:2.9cqw 4cqw;font-size:3.75cqw;font-weight:600;gap:1.7cqw;border-radius:20cqw;letter-spacing:-.03em}
 & .monogram svg{width:4.2cqw;height:4.2cqw}
 & .bottom{position:absolute;left:4cqw;right:4cqw;bottom:4cqw}
 & .buy{background:#461314;color:#fff4e4;border:1px solid #ffeed16e;box-shadow:0 1cqw 6cqw #37050042;border-radius:12cqw;display:flex;width:100%;height:16cqw;padding:0 6cqw;justify-content:space-between;letter-spacing:-.03em;font-size:4cqw;font-weight:540}
 & .buy span{display:flex;gap:1.9cqw;align-items:center}
 & .buy b{font-weight:620;font-size:4.45cqw}
 & .personal{display:flex;align-items:flex-end;justify-content:space-between;padding:4.5cqw 5cqw;background:#fff7ea;color:#430e0d;border-radius:4cqw;margin-bottom:2.5cqw;animation:MaisonStampOpen .28s ease-out}
 & label{font-size:4cqw;font-weight:610;width:100%;letter-spacing:-.03em}
 & label span{font-size:3.5cqw;float:right;font-weight:460}
 & input{display:block;margin-top:3cqw;border:none;background:#f2e6d6;color:inherit;font:600 max(16px,4cqw) Inter,Arial,sans-serif;border-radius:2cqw;width:52cqw;height:11cqw;padding:1cqw 3cqw;text-transform:uppercase;letter-spacing:.24em}
 & .done{position:absolute;right:5cqw;background:#521815;color:#fff8e6;font-weight:610;font-size:4cqw;height:11cqw;width:26cqw;border-radius:2cqw}
 @container product (aspect-ratio > 1) {
  & .stylebook{width:53%;overflow:hidden;transform-origin:46% 75%}
  & .stylebook img{object-position:50% 75%;transition:transform calc(.55s / var(--fg-rate,1)) cubic-bezier(.2,.8,.16,1);transform-origin:46% 75%}
  &[data-open=true] .stylebook{transform:none}
  &[data-open=true] .stylebook img{transform:scale(1.35)}
  & .initials{font-size:2.55cqw}
  & .copy{top:10%;left:58%}
  & .copy strong{font-size:min(13cqw,24cqh)}
  & .copy span{font-size:2.65cqw;margin:2cqh 0 0 .3cqw;color:#efcbb3}
  & .monogram{left:58%;right:auto;top:53%;border-radius:6cqw;font-size:2.5cqw;padding:2.8cqh 3.1cqw;gap:1.4cqw;background:transparent;border:1px solid #fadfc4a3;color:#ffebd4}
  & .monogram svg{width:3cqw;height:3cqw}
  &[data-open=true] .copy strong{font-size:7.3cqw}
  &[data-open=true] .copy span{display:none}
  &[data-open=true] .monogram{top:10%;left:auto;right:4.5%;padding:2cqh 2cqw}
  & .bottom{left:58%;right:4.5%;bottom:9%;container-type:inline-size}
  & .personal{margin-bottom:6cqh;padding:6cqw;border-radius:4cqw}
  & label{font-size:5.3cqw}
  & label span{font-size:4.4cqw}
  & input{width:54cqw;height:15cqw;font-size:max(14px,6cqw)}
  & .done{right:6cqw;height:15cqw;font-size:5.6cqw}
  & .buy{height:15cqh;padding:0 5cqw;letter-spacing:-.045em;font-size:5.9cqw;background:#fbe7d3;color:#3a160f}
  & .buy b{font-size:6.4cqw}
  & .buy svg{width:6cqw;height:6cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-maisonstamp *,.fg-maisonstamp *::after,.fg-maisonstamp *::before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
