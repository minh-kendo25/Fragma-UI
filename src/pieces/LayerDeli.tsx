import { useEffect, useId, useState } from "react"
import { Check, Plus, ShoppingBag } from "lucide-react"

const options = [
  { name: "Phô mai", price: 9000 },
  { name: "Trứng", price: 12000 },
  { name: "Gấp đôi", price: 25000 },
]
export default function LayerDeli({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = "ld" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [extras, choose] = useState([true, false, false])
  const [added, setAdded] = useState(0)
  const bill = 65000 + options.reduce((sum, o, i) => sum + (extras[i] ? o.price : 0), 0)
  const cheese = extras[0] ? 16 : 0,
    egg = extras[1] ? 27 : 0,
    double = extras[2] ? 33 : 0
  const b = 200 + (cheese + egg + double) / 2
  const layer = (y: number) => ({ transform: "translateY(" + y + "px)" })
  const variant =
    options
      .filter((_, i) => extras[i])
      .map((o) => o.name)
      .join(", ") || "Nguyên bản"
  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(0), 1400)
    return () => window.clearTimeout(timer)
  }, [added])
  function toggle(i: number) {
    setAdded(0)
    choose((a) => a.map((v, j) => (j === i ? !v : v)))
  }
  function buy() {
    onAdd?.("Deli Smash", variant, bill)
    setAdded((n) => n + 1)
  }
  return (
    <div className="fg-layerdeli">
      <div className="pc-surface">
        <div className="ld-strip" />
        <div className="ld-title">
          Deli Smash
          <span aria-live="polite">
            <span key={bill}>{bill.toLocaleString("vi-VN")} ₫</span>
          </span>
        </div>
        <svg
          className="ld-art"
          viewBox="0 0 400 268"
          role="img"
          aria-label={"Burger bò nướng · " + variant}
          stroke="#421c12"
          strokeWidth="3.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <defs>
            <pattern
              id={id + "dots"}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(30)"
            >
              <circle fill="#8a300f" opacity=".43" stroke="none" r="1.3" cx="3.5" cy="3.5" />
            </pattern>
            <g id={id + "meat"}>
              <path
                fill="#782f1d"
                d="M-123 6Q-128 0-116-6Q-112-13-99-9Q-93-17-80-11L-7-18L100-12Q130-8 124 8Q132 14 121 18Q116 31 99 25Q95 33 79 28Q64 36 52 31Q34 39 23 32Q4 41 -12 33Q-31 38-43 31Q-55 36-74 29Q-87 33-97 24Q-119 30-119 18Q-133 16-123 6Z"
              />
              <path
                fill="#ac4c2e"
                d="M-120 6 Q-123-16-66-16 Q26-31 116-11Q139 7 95 11Q13 19-42 14Q-113 13-120 6Z"
              />
              {Array.from({ length: 25 }, (_, i) => (
                <path
                  stroke={i % 3 === 0 ? "#f18f51" : "#482213"}
                  strokeWidth="2.35"
                  fill="none"
                  key={i}
                  d={
                    "M" +
                    (-114 + i * 9.25) +
                    " " +
                    (9 + ((i * 17) % 11) + 8 * Math.sin(i / 8)) +
                    "l" +
                    (i % 2 === 0 ? "5 -3" : "2 2")
                  }
                />
              ))}
            </g>
            <g id={id + "spark"} fill="#f14924" strokeWidth="2.5">
              <path d="M0-20Q3-2 15 0Q2 2 0 20Q-3 2-15 0Q-3-3 0-20Z" />
            </g>
          </defs>
          <g key={bill}>
            <g className="ld-sparks">
              <use href={"#" + id + "spark"} transform="translate(48 71) rotate(-12) scale(.75)" />
              <use href={"#" + id + "spark"} transform="translate(354 181) rotate(18)" />
              <use href={"#" + id + "spark"} transform="translate(325 44) rotate(18) scale(.48)" />
              <path
                d="M33 147l23 4M35 168l19-7M355 92l-13 12M365 114l-18 3M370 135l-19-6"
                stroke="#c13319"
                strokeWidth="4"
              />
            </g>
          </g>
          <g transform="translate(200 0)">
            <ellipse cx="0" cy="252" rx="134" ry="9.5" fill="#c0783e" opacity=".26" stroke="none" />
            <g className="ld-stack" style={layer(b)}>
              <path d="M-119-18Q-123-3-111 9Q-92 28-12 28Q67 31 99 18Q122 11 119-18Z" fill="#ee8a2a" />
              <path
                d="M-114-8Q-53 26 116-7C117 24 58 23 0 27Q-113 29-114-8Z"
                fill={"url(#" + id + "dots)"}
                stroke="none"
              />
              <path d="M-110-1 Q-88 13-65 13" strokeWidth="4.3" stroke="#ffd26b" fill="none" />
              <path
                d="M-116-13Q-141-17-125-30Q-138-46-116-44L110-43Q135-43 122-31Q145-29 128-15Q122-7 102-13Q89 4 75-6Q54 6 39-5Q26 12 2-1Q-20 10-29-2Q-50 1-59-9Q-78 6-84-9Q-99-3-116-13Z"
                fill="#7eb530"
              />
              <path
                fill="none"
                stroke="#346c28"
                d="M-121-29Q-103-28-98-15M-66-22L-70-13 M-27-18Q-10-5-6-10 M65-13L79-21 M107-21L121-25"
              />
              <use href={"#" + id + "meat"} y="-52" />
            </g>
            {extras[2] && (
              <g className="ld-stack" style={layer(b - 85)}>
                <g className="ld-in">
                  <use href={"#" + id + "meat"} transform="scale(-1 1)" />
                </g>
              </g>
            )}
            {extras[0] && (
              <g className="ld-stack" style={layer(b - 60 - double)}>
                <g className="ld-in">
                  <path
                    d="M-124-7L-99-18L99-18L128-2Q137 3 117 8L91 13L66 31Q61 36 57 33L31 17L-26 12L-44 17L-47 31Q-52 43-60 35L-60 22Q-63 15-71 20L-80 22L-102 8L-125 5Z"
                    fill="#ffba10"
                  />
                  <path d="M-117-3L-79 14L-42 7L-37 1L69 25L110 3L70-13Z" fill="#ffe23d" stroke="none" />
                </g>
              </g>
            )}
            <g className="ld-stack" style={layer(b - 69 - double - cheese)}>
              <path d="M-117 -4Q-124 11-111 12Q-54 26-5 12Q52 26 104 15Q122 15 115-4Z" fill="#d72c13" />
              <path d="M-104 6L-83 10M15 10L37 13" stroke="#ff8460" strokeWidth="4" />
              <path
                d="M-118-8Q-105-16-95-10Q-73-23-60-12L99-12Q133-12 116 1Q105 6 82 0Q59 13 40 1Q-9 14-21 0Q-55 10-59 1Q-111 10-118-8Z"
                fill="#f795a2"
              />
              <path d="M-81-3L-70-2M-4 0L13 0M86-5L104-4" stroke="#fff4da" strokeWidth="3" />
            </g>
            {extras[1] && (
              <g className="ld-stack" style={layer(b - 91 - double - cheese)}>
                <g className="ld-in">
                  <path
                    d="M-116 0Q-106-15-46-14Q-9-44 55-16Q112-20 124 0Q143 21 95 18Q70 36 49 23Q16 36 0 21Q-44 27-71 14Q-97 23-116 13Q-137 9-116 0Z"
                    fill="#fffbe7"
                  />
                  <path d="M-14 3Q-7 -31 31 -31Q74-28 73 0C72 23 11 29-14 3Z" fill="#ffb000" />
                  <path d="M-1-5Q6-16 16-17" stroke="#fff7cf" strokeWidth="5" />
                </g>
              </g>
            )}
            <g className="ld-stack" style={layer(b - 72 - double - cheese - egg)}>
              <path
                d="M-114-13 Q-91-18-68-16L100-16Q131-11 122-4Q126 4 111 4Q104 13 91 6Q79 25 71 7Q61 0 56 8Q52 18 31 10Q20 21-6 9Q-19 21-24 10Q-37 1-53 7Q-68 17-72 6Q-96 15-100 3Q-125 6-114-13Z"
                fill="#fff0ce"
              />
              <path d="M-122-15Q-116-77-9-81Q105-81 122-20C138 14 19 5-11 4Q-140 7-122-15Z" fill="#f79d33" />
              <path d="M-107-29Q-68-85 32-70Q91-65 111-28Q-4 5-107-29Z" fill="#ffbf51" stroke="none" />
              <path
                d="M-120-21Q40 8 109-42L121-16Q123 7-16 3Q-132 3-120-21Z"
                fill={"url(#" + id + "dots)"}
                stroke="none"
              />
              <path stroke="#ffe4a2" strokeWidth="5.2" d="M-96-41Q-81-55-64-59M-52-64L-47-65" fill="none" />
              {Array.from({ length: 20 }, (_, i) => {
                const x = -80 + (i % 7) * 26 + ((i % 3) - 1) * 5
                return (
                  <ellipse
                    key={i}
                    fill="#ffe9a2"
                    strokeWidth="1.1"
                    transform={
                      "translate(" +
                      x +
                      " " +
                      (-68 + Math.floor(i / 7) * 18 + Math.abs(x * x) / 320 + ((i * 17) % 6)) +
                      ") rotate(" +
                      (((i * 37) % 110) - 55) +
                      ")"
                    }
                    rx="5.1"
                    ry="2.35"
                  />
                )
              })}
            </g>
          </g>
        </svg>
        <div className="ld-options" role="group" aria-label="Tùy chọn burger">
          {options.map((opt, i) => (
            <button
              type="button"
              className="ld-toggle"
              key={opt.name}
              aria-pressed={extras[i]}
              onClick={() => toggle(i)}
              title={opt.name + " +" + opt.price.toLocaleString("vi-VN") + " ₫"}
            >
              {extras[i] ? <Check /> : <Plus />} {opt.name}
            </button>
          ))}
        </div>
        <button type="button" className="ld-buy" onClick={buy} aria-live="polite">
          <span key={added}>
            {added ? (
              <>
                <Check />
                Đã thêm vào giỏ
              </>
            ) : (
              <>
                <ShoppingBag />
                Thêm vào giỏ
              </>
            )}
          </span>
        </button>
      </div>
      <style>{`
.fg-layerdeli{position:relative;container-type:inline-size;width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;overflow:hidden;isolation:isolate;background:#fff0c9;color:#431a0f;font:600 16px/1 var(--fg-sans, Inter,system-ui,sans-serif);
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 }
.fg-layerdeli *{box-sizing:border-box}
.fg-layerdeli .ld-strip{position:absolute;inset:0 0 auto;height:6.25cqw;background:repeating-conic-gradient(#d83816 0% 25%,transparent 0% 50%) 0 0/6.25cqw 6.25cqw}
.fg-layerdeli .ld-title,.fg-layerdeli .ld-options,.fg-layerdeli .ld-buy{display:flex;position:absolute;left:5.5%;width:89%;align-items:center;justify-content:space-between}
.fg-layerdeli .ld-title{top:8.1%;font:italic 850 10.1cqw/1.15 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.64cqw;color:#b72c12}
.fg-layerdeli .ld-title span{display:block;font:760 5.25cqw/1.1 var(--fg-sans,Inter,sans-serif);color:#431a0f;letter-spacing:-.28cqw}
.fg-layerdeli .ld-title span span,.fg-layerdeli .ld-buy span{animation:fgLdPrice calc(.24s / var(--fg-rate,1)) ease-out}
.fg-layerdeli .ld-art{position:absolute;left:0;top:16.3%;width:100%;height:auto}
.fg-layerdeli .ld-stack{transition:transform calc(.47s / var(--fg-rate,1)) cubic-bezier(.2,1.58,.31,.97)}
.fg-layerdeli .ld-in{animation:fgLdDrop calc(.47s / var(--fg-rate,1)) ease-out}
.fg-layerdeli .ld-sparks{transform-origin:50% 50%;animation:fgLdSpark calc(.56s / var(--fg-rate,1)) ease-out}
.fg-layerdeli button{border:0;margin:0;padding:0;cursor:pointer;color:inherit;background:transparent;font:inherit;transition:transform calc(.14s / var(--fg-rate,1)),background-color calc(.17s / var(--fg-rate,1))}
.fg-layerdeli button:focus-visible{outline:solid .72cqw #164cb9;outline-offset:.55cqw}
.fg-layerdeli button:active{transform:translateY(.6cqw)}
.fg-layerdeli .ld-options{top:70%;gap:1.6cqw;height:10.5%}
.fg-layerdeli .ld-toggle{flex:1;display:flex;align-items:center;justify-content:center;gap:.8cqw;white-space:nowrap;height:100%;border:.48cqw solid #482015;border-radius:2.3cqw;font-weight:680;font-size:3.7cqw;letter-spacing:-.13cqw}
.fg-layerdeli .ld-toggle[aria-pressed=true]{background:#ffcd41;box-shadow:0 .72cqw #482015}
.fg-layerdeli .ld-toggle svg{width:4.1cqw;height:4.1cqw;stroke-width:2.65}
.fg-layerdeli .ld-buy{bottom:4.4%;height:12.1%;justify-content:center;font-weight:770;color:#fff8e6;font-size:4.7cqw;letter-spacing:-.14cqw;background:#c53212;box-shadow:0 .85cqw #451801;border-radius:2.8cqw}
.fg-layerdeli .ld-buy:hover{background:#ad2508}
.fg-layerdeli .ld-buy span{display:flex;align-items:center;gap:2cqw}
.fg-layerdeli .ld-buy svg{width:5.5cqw;height:5.5cqw}
@container product (aspect-ratio > 1) {
  .fg-layerdeli .ld-strip{height:6cqh;background-size:6cqh 6cqh}
  .fg-layerdeli .ld-title{top:12%;left:4.5%;width:91%;font-size:min(7.1cqw,12cqh);letter-spacing:-.06em}
  .fg-layerdeli .ld-title span{font-size:min(4.7cqw,8.5cqh);letter-spacing:-.05em}
  .fg-layerdeli .ld-art{top:28%;height:67%;width:58%}
  .fg-layerdeli .ld-options,.fg-layerdeli .ld-buy{width:37%;left:58.5%}
  .fg-layerdeli .ld-options{top:29%;height:43%;flex-direction:column;align-items:stretch;gap:2.1cqh}
  .fg-layerdeli .ld-toggle{min-height:0;height:auto;justify-content:space-between;flex-direction:row-reverse;padding-inline:2.2cqw;border-width:.55cqh;border-radius:2cqh;font-size:min(3cqw,5.5cqh);letter-spacing:-.03em}
  .fg-layerdeli .ld-toggle[aria-pressed=true]{box-shadow:0 1cqh #482015}
  .fg-layerdeli .ld-buy{height:15.5%;bottom:6%;font-size:min(3.2cqw,5.8cqh);border-radius:2.4cqh;box-shadow:0 1cqh #451801}
  .fg-layerdeli .ld-toggle svg,.fg-layerdeli .ld-buy svg{width:1.2em;height:1.2em}
}
@keyframes fgLdDrop{0%{opacity:0;transform:translateY(-48px) rotate(-12deg) scale(.8)}57%{transform:translateY(5px) rotate(3deg) scale(1.07)}77%{transform:translateY(-3px) rotate(-1deg)}}
@keyframes fgLdSpark{0%{opacity:0;transform:scale(.7)}48%{transform:scale(1.07)}}
@keyframes fgLdPrice{0%{opacity:.25;transform:translateY(1.6cqw)}}
@media(prefers-reduced-motion:reduce){.fg-layerdeli *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
