import { useEffect, useState, useId } from "react"
import { Check, Gift, Plus } from "lucide-react"

export default function ParcelBow({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, notify] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => notify(0), 1320)
    return () => window.clearTimeout(t)
  }, [added])

  const id = useId().replace(/:/g, "")
  const [open, reveal] = useState(false)
  const [gift, wrap] = useState(false)
  const paint = (name: string) => "url(#" + id + name + ")"
  const price = gift ? 380000 : 345000
  const shells = [
    ["#8e4e35", "#301613"],
    ["#fff3bb", "#b17548"],
    ["#e99773", "#7f241a"],
    ["#764437", "#190c0c"],
  ]
  return (
    <div className="fg-parcelbow">
      <div className="pc-surface">
        <div className="pb-head">
          <strong>Praliné</strong>
          <small>
            CHOCOLAT
            <br />9 VIÊN
          </small>
        </div>
        <button
          type="button"
          aria-label={open ? "Đóng hộp" : "Mở hộp"}
          aria-expanded={open}
          className="pb-lid"
          onClick={() => reveal(!open)}
        >
          <svg viewBox="0 0 360 238" aria-hidden="true">
            <defs>
              {shells.map(([light, dark], j) => (
                <radialGradient key={j} id={id + "choc" + j} cx=".36" cy=".24" r=".75">
                  <stop stopColor={light} />
                  <stop offset="1" stopColor={dark} />
                </radialGradient>
              ))}
              <linearGradient id={id + "foil"} x2=".75" y2="1">
                <stop stopColor="#855528" />
                <stop offset=".25" stopColor="#f9ce86" />
                <stop offset=".6" stopColor="#ba7942" />
                <stop offset=".87" stopColor="#f7d9a3" />
                <stop offset="1" stopColor="#814127" />
              </linearGradient>
              <linearGradient id={id + "silk"} x2=".3" y2="1">
                <stop stopColor="#620e22" />
                <stop offset=".35" stopColor="#dd3251" />
                <stop offset=".55" stopColor="#f06577" />
                <stop offset=".8" stopColor="#b60832" />
                <stop offset="1" stopColor="#740721" />
              </linearGradient>
              <pattern id={id + "print"} width="48" height="48" patternUnits="userSpaceOnUse">
                <rect width="48" height="48" fill="#172f45" />
                <path
                  d="M0 24Q0 0 24 0Q24 24 0 24M24 48Q24 24 48 24Q48 48 24 48"
                  fill="#47726f"
                  stroke="#deac67"
                />
                <path
                  d="M0 24Q24 24 24 48Q0 48 0 24M24 0Q48 0 48 24Q24 24 24 0"
                  fill="#254560"
                  stroke="#c68b51"
                />
                <circle cx="24" cy="24" r="3" fill="#f8d69a" />
              </pattern>
            </defs>
            <g className="pb-tray">
              <rect x="75" y="26" width="212" height="212" rx="7" fill="#613623" opacity=".25" />
              <rect x="74" y="18" width="212" height="212" rx="5" fill="#0b1b26" />
              <rect
                x="74"
                y="12"
                width="212"
                height="212"
                rx="4"
                fill={paint("foil")}
                stroke="#193542"
                strokeWidth="4"
              />
              {[0, 1, 3, 2, 0, 1, 3, 2, 0].map((type, i) => (
                <g key={i} transform={`translate(${114 + (i % 3) * 66} ${52 + Math.floor(i / 3) * 66})`}>
                  <rect x="-31" y="-31" width="62" height="62" rx="11" fill="#372219" />
                  <circle r="28" stroke="#674028" strokeWidth="5" strokeDasharray="1 2.1" fill="#241310" />
                  <rect
                    x="-24"
                    y="-24"
                    width="48"
                    height="48"
                    rx={type % 2 ? 9 : 24}
                    fill={paint("choc" + type)}
                  />
                  {type === 0 ? (
                    <path
                      d="M-21 -5Q-5 3 -5 -21M-20 3Q0 13 4 -23M-16 13Q6 18 14 -16M-9 19Q8 20 21 -6"
                      fill="none"
                      stroke="#e6ac75"
                      strokeWidth="2.4"
                    />
                  ) : type === 1 ? (
                    <g fill="#8b4531">
                      {Array.from({ length: 16 }, (_, k) => (
                        <ellipse key={k} rx="3" ry="1.4" transform={`rotate(${k * 132}) translate(${k + 2} 0)`} />
                      ))}
                    </g>
                  ) : type === 2 ? (
                    <path d="M-4 -11 11 -16 6 -5 10 6 -2 3 -8 11 -9 0 -15 -6Z" fill={paint("foil")} />
                  ) : (
                    <path
                      d="M-22 4 6 -22M-22 12 14 -22M-18 19 21 -18M-12 23 23 -12M-4 23 23 -3"
                      stroke="#e59d7e"
                      strokeWidth="2"
                    />
                  )}
                  <path
                    d="M-18 -8Q-16 -16 -7 -18"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    opacity=".36"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
            <g className="pb-cover">
              <rect x="71" y="10" width="218" height="218" rx="5" fill="#142738" />
              <rect
                x="71"
                y="4"
                width="218"
                height="218"
                rx="5"
                fill={paint("print")}
                stroke="#142738"
                strokeWidth="2"
              />
              <rect x="79" y="12" width="202" height="202" rx="2" fill="none" stroke="#edc787" strokeWidth="2" />
              <circle cx="180" cy="109" r="62" fill="#162737" stroke={paint("foil")} strokeWidth="3" />
              <text
                x="180"
                y="127"
                fill={paint("foil")}
                textAnchor="middle"
                fontFamily="var(--fg-serif,serif)"
                fontStyle="italic"
                fontSize="65"
              >
                P
              </text>
              <g className="pb-sash">
                <rect x="109" y="4" width="19" height="223" fill={paint("silk")} />
                <rect x="71" y="153" width="218" height="20" fill={paint("silk")} />
                <g transform="translate(118 163)" fill={paint("silk")} stroke="#740c22" strokeWidth=".8">
                  <path
                    className="pb-loop"
                    d="M-4 1C-54 -3 -62 -55 -32 -42Q-7 -35 3 -4Q-49 -62 -4 1M2 -7Q28 -52 51 -43C82 -17 30 6 7 4Q57 -17 44 -31Q30 -30 2 -7"
                  />
                  <path d="M-6 1Q-17 37 -58 43L-47 27 -57 22Q-22 21 -9 -6M5 -4Q38 2 45 40L32 32 21 43Q26 21 5 -4" />
                  <rect x="-10" y="-12" width="20" height="23" rx="7" transform="rotate(22)" />
                </g>
              </g>
            </g>
          </svg>
          <span>{open ? "Đóng hộp ↑" : "Mở hộp ↗"}</span>
        </button>
        <button
          type="button"
          className="pb-gift"
          aria-pressed={gift}
          onClick={() => {
            wrap(!gift)
            notify(0)
          }}
        >
          <Gift />
          Gói quà <small>+35.000 ₫</small>
          <i />
        </button>
        <button
          type="button"
          className="buy"
          aria-live="polite"
          onClick={() => {
            onAdd?.("Praliné", gift ? "9 viên · Gói quà" : "9 viên", price)
            notify((i) => i + 1)
          }}
        >
          <span>
            {added ? (
              <>
                <Check />
                Đã thêm
              </>
            ) : (
              <>
                <Plus />
                Thêm vào giỏ
              </>
            )}
          </span>
          {price.toLocaleString("vi-VN")} ₫
        </button>
      </div>
      <style>{`
.fg-parcelbow{
 width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;
 font:500 16px/1.15 var(--fg-sans,Inter,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *,& *:before,& *:after{box-sizing:border-box}
 & button{padding:0;border:none;color:inherit;font:inherit;background:none;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation}
 & button:active:not(:disabled){scale:.97}
 & button:focus-visible,& input:focus-visible{outline:2px solid #fff;box-shadow:0 0 0 4px #18202c;outline-offset:0;z-index:3}
 & button:disabled{opacity:.4;cursor:default}
 & button>svg:not([viewBox^="0 0 3"]){width:5cqw;height:5cqw;flex-shrink:0}

 background:radial-gradient(at 40% 22%,#fff3e0,#f7d5b8 60%,#eab89c);color:#38192a;
 & .pb-head,& .buy,& .pb-gift{display:flex;justify-content:space-between;align-items:center;margin-inline:5cqw}
 & .pb-head{margin-top:4cqw}
 & .pb-head strong{font:italic 500 12cqw/1.1 var(--fg-serif,serif);letter-spacing:-.06em}
 & .pb-head small{font:600 3.3cqw/1.4 var(--fg-mono,monospace);text-align:right;letter-spacing:.08em}
 & .pb-lid{width:100%;position:relative;margin:3.5cqw 0 1cqw}
 & .pb-lid svg{width:100%;display:block}
 & .pb-lid span{position:absolute;right:5cqw;bottom:3cqw;padding:2cqw 3cqw;border-radius:5cqw;background:#fff9df;font-size:3.5cqw;color:#481b20;box-shadow:0 1cqw 3cqw #66342933}
 & .pb-cover,& .pb-tray{transform-origin:180px 119px;transition:transform .66s cubic-bezier(.26,.7,.28,1) .05s}
 & .pb-cover{transform:rotate(-5deg);filter:drop-shadow(5px 9px 6px #3a120d66)}
 & .pb-tray{transform:rotate(-5deg)}
 & .pb-sash{transform-origin:118px 163px;transition:opacity .2s .5s,transform .38s .4s}
 & .pb-loop{transform-origin:0 0;transition:transform .38s .4s}
 & .pb-lid[aria-expanded=true]{
  & .pb-loop{transform:scale(.36,.13);transition-delay:0s}
  & .pb-sash{transform:translate(-23px,30px) rotate(-22deg);opacity:0;transition-delay:.16s}
  & .pb-cover{transform:translate(-234px,-27px) rotate(-25deg);transition-delay:.31s}
  & .pb-tray{transform:translateX(12px) rotate(3deg);transition-delay:.25s}
 }
 & .pb-gift{width:90cqw;height:17cqw;justify-content:flex-start;gap:2cqw;font-size:4.2cqw}
 & .pb-gift small{font-size:3.6cqw}
 & .pb-gift i{margin-left:auto;display:flex;width:11cqw;height:6.4cqw;background:#976851;border-radius:4cqw;padding:.8cqw}
 & .pb-gift i:before{content:'';width:4.8cqw;height:4.8cqw;background:white;border-radius:50%;transition:transform .27s}
 & .pb-gift[aria-pressed=true] i{background:#163f37}
 & .pb-gift[aria-pressed=true] i:before{transform:translateX(4.6cqw)}
 & .buy{padding:0 4cqw;background:#38192a;color:#fff9ed;width:90cqw;height:14cqw;border-radius:2cqw;font-size:4.7cqw;font-weight:650}
 & .buy span{display:flex;align-items:center;gap:2cqw;font-size:4cqw}
 & .buy span svg{width:5cqw;height:5cqw}
 & .buy:hover{background:#61203a}
 @container product (aspect-ratio > 1){
   & .pb-lid{position:absolute;left:0;top:50%;translate:0 -50%;width:54%;margin:0;container-type:inline-size}
   & .pb-lid span{font-size:5cqw}
   & .pb-head,& .pb-gift,& .buy{position:absolute;left:54%;width:42%;margin:0}
   & .pb-head{top:12%}
   & .pb-head strong{font-size:7.8cqw}
   & .pb-head small{font-size:2.2cqw}
   & .pb-gift{top:41%;height:18%;gap:1.2cqw;font-size:2.9cqw}
   & .pb-gift small{font-size:2.5cqw}
   & .pb-gift>svg:not([viewBox^="0 0 3"]){width:1.2em;height:1.2em}
   & .pb-gift i{width:2.25em;height:1.3em;padding:.15em}
   & .pb-gift i:before{width:1em;height:1em}
   & .pb-gift[aria-pressed=true] i:before{transform:translateX(.95em)}
   & .buy{bottom:12%;height:17%;font-size:2.8cqw;padding:0 1.9cqw;gap:1cqw;white-space:nowrap}
   & .buy span{gap:.8cqw;font-size:2.5cqw;padding-right:1.8cqw;border-right:1px solid #fff7}
   & .buy span svg{width:1.2em;height:1.2em}
 }
}
@media(prefers-reduced-motion:reduce){.fg-parcelbow *,.fg-parcelbow *::before,.fg-parcelbow *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
