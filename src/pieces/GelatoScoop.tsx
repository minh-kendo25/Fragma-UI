import { useEffect, useId, useState } from "react"
import { Check, ShoppingBag, Undo2, Plus } from "lucide-react"

export default function GelatoScoop({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = "GelatoScoop" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const ink = (key: string) => "url(#" + id + key + ")"
  const [added, confirm] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => confirm(0), 1300)
    return () => window.clearTimeout(t)
  }, [added])

  const flavors = [
    { name: "Dâu", colors: ["#fff2df", "#ffabb7", "#f47188", "#b32952"] },
    { name: "Hồ trăn", colors: ["#fff9d5", "#d3e58b", "#92ba5e", "#3a733f"] },
    { name: "Ca cao", colors: ["#f5d2ab", "#b86944", "#92432b", "#5b261f"] },
  ]
  const [scoops, stack] = useState([2, 0])
  const price = 20000 * (scoops.length + 1)
  const label = scoops.map((i) => flavors[i].name).join(" + ")
  return (
    <div className="fg-gelatoscoop">
      <div className="pc-surface">
        <svg className="gs-art" viewBox="0 0 400 500" aria-hidden="true">
          <defs>
            <linearGradient id={id + "biscuit"}>
              <stop stopColor="#b56c33" />
              <stop offset=".35" stopColor="#ffd284" />
              <stop offset=".75" stopColor="#d48438" />
              <stop offset="1" stopColor="#823c1d" />
            </linearGradient>
            <pattern id={id + "waffle"} width="20" height="21" patternUnits="userSpaceOnUse">
              <path d="M-1 -1L21 22M-1 22L21 -1" stroke="#8d411c" strokeWidth="4" />
              <path d="M-1 -3L21 20M-1 20L21 -3" stroke="#ffdf95" strokeWidth="3" />
            </pattern>
            {flavors.map((f, i) => (
              <radialGradient key={i} id={id + i} cx=".34" cy=".27" r=".72">
                {f.colors.map((c, j) => (
                  <stop key={j} offset={[0, 0.45, 0.86, 1][j]} stopColor={c} />
                ))}
              </radialGradient>
            ))}
            <path
              id={id + "shape"}
              d="M-68 6C-69 -79 50 -101 64 -18Q72 -13 70 1Q93 28 62 27Q55 39 44 34Q34 47 19 36Q7 48 -14 41Q-33 49 -46 34Q-59 40 -65 26Q-89 18 -68 6Z"
            />
          </defs>
          <path fill="#ffe6b4" d="M-50 186Q-10 111 59 110Q137 72 191 140T189 267Q219 368 122 400T-51 353Z" />
          <g transform="translate(113 0)">
            <ellipse cx="0" cy="403" rx="57" ry="7" fill="#745183" opacity=".23" />
            <path fill={ink("biscuit")} d="M-61 238H63L5 390Q0 401 -4 390Z" />
            <path fill={ink("waffle")} opacity=".65" d="M-61 238H63L4 390H-5Z" />
            <path
              d="M-60 252Q-4 276 59 252L65 232H-65Z"
              fill={ink("biscuit")}
              stroke="#bf7638"
              strokeWidth="2"
            />
            <path
              d="M-54 250Q-1 269 52 251"
              fill="none"
              stroke="#ffdea0"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {scoops.map((i, j) => (
              <g key={j} transform={"translate(" + (j % 2 ? -7 : 4) + " " + (222 - 58 * j) + ")"}>
                <g className="gs-ball">
                  <use href={"#" + id + "shape"} fill={ink(String(i))} />
                  <path
                    d="M-54 -12Q-19 -69 29 -39Q-10 -59 -54 -12M-39 -5Q-3 -44 42 -17Q1 -48 -39 -5M-68 16Q-54 21 -37 10Q-48 25 -68 16"
                    fill={flavors[i].colors[0]}
                    opacity=".65"
                  />
                  <path fill={flavors[i].colors[1]} d="M21 27Q29 28 28 47Q32 63 38 48Q39 28 47 21Z" />
                  {Array.from({ length: 89 }, (_, k) => {
                    const a = k * 1.754,
                      r = 3 + Math.sqrt(k / 89) * 54,
                      x = Math.sin(a) * r,
                      y = Math.cos(a) * r * 0.78 - 14
                    return (
                      <ellipse
                        key={k}
                        cx={x}
                        cy={y}
                        rx={0.6 + (k % 4)}
                        ry={0.5 + (k % 2)}
                        fill={flavors[i].colors[k % 4]}
                        opacity=".47"
                        transform={"rotate(" + (k % 7) * 21 + " " + x + " " + y + ")"}
                      />
                    )
                  })}
                </g>
                {j === scoops.length - 1 &&
                  Array.from({ length: 17 }, (_, k) => {
                    const x = ((k * 83) % 111) - 54,
                      y = -62 + (x * x) / 91 + ((k * 17) % 47)
                    return (
                      <g key={k} transform={"translate(" + x + " " + y + ")"}>
                        <g className="gs-dust" style={{ animationDelay: 0.24 + (k % 6) * 0.045 + "s" }}>
                          <rect
                            transform={"rotate(" + k * 41 + ")"}
                            fill={["#fffade", "#f8ba18", "#fffade", "#d82253", "#4c327f"][k % 5]}
                            width="4"
                            height="10"
                            rx="2"
                          />
                        </g>
                      </g>
                    )
                  })}
              </g>
            ))}
          </g>
          <g fill="#fff9e9">
            {[
              [220, 94],
              [35, 156],
              [182, 324],
              [75, 371],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={"translate(" + x + " " + y + ")"}
                d="M0 -17Q2 0 14 0Q1 3 0 17Q-3 2 -14 0Q-3 -2 0 -17"
              />
            ))}
          </g>
        </svg>
        <div className="gs-title">Gelato!</div>
        <div className="gs-options">
          <output aria-label={label}>{scoops.length === 3 ? "Đủ 3 viên" : "Chọn thêm vị"}</output>
          {flavors.map((f, i) => (
            <button
              key={f.name}
              className="gs-flavor"
              type="button"
              aria-label={"Thêm vị " + f.name}
              disabled={scoops.length >= 3}
              onClick={() => {
                stack([...scoops, i])
                confirm(0)
              }}
            >
              <i style={{ background: "radial-gradient(circle at 35% 20%," + f.colors.join(",") + ")" }} />
              {f.name}
              <Plus />
            </button>
          ))}
          <button
            type="button"
            className="gs-undo"
            disabled={scoops.length === 1}
            onClick={() => {
              stack(scoops.slice(0, -1))
              confirm(0)
            }}
          >
            <Undo2 />
            Bớt một viên
          </button>
        </div>
        <button
          className="buy"
          type="button"
          aria-live="polite"
          onClick={() => {
            onAdd?.("Gelato", label, price)
            confirm((v) => v + 1)
          }}
        >
          <strong>{price / 1000}.000 ₫</strong>
          <span>
            {added ? (
              <>
                <Check />
                Đã thêm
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
      <style>{` .fg-gelatoscoop{width:100%;height:auto;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;border-radius:var(--fg-radius,20px);box-sizing:border-box;background:#e3d6fa;color:#52264f;font:500 16px/1.2 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
 & button{border:none;appearance:none;cursor:pointer;color:inherit;font:inherit;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;touch-action:manipulation;transition:background-color .2s,scale .15s}
 & button:active:not(:disabled){scale:.96}
 & button:disabled{cursor:default}
 & button:focus-visible{outline:2px solid #fff;outline-offset:0;box-shadow:0 0 0 4px #151515;z-index:4}
 & button svg{width:5cqw;height:5cqw;flex-shrink:0}

& .gs-art{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
& .gs-title{position:absolute;top:5%;right:6%;font:italic 900 15.5cqw/.95 var(--fg-serif,Georgia,serif);color:#762255;letter-spacing:-.085em;transform:rotate(-6deg);text-shadow:.5cqw .9cqw 0 #fff4de}
& .gs-options{position:absolute;top:26%;left:54%;right:5%;display:grid;gap:2cqw}
& .gs-options output{font-weight:750;font-size:4.3cqw;letter-spacing:-.04em;padding-bottom:1cqw}
& .gs-options button{font-weight:700;letter-spacing:-.04em;font-size:4cqw;gap:1.5cqw;min-height:11.5cqw}
& .gs-flavor{justify-content:flex-start;background:#fff8ed;border-radius:9cqw;padding:0 2.6cqw 0 1.9cqw}
& .gs-flavor i{display:block;border-radius:50%;width:7.5cqw;height:7.5cqw}
& .gs-flavor svg{margin-left:auto}
& .gs-flavor:hover:enabled{background:#fff}
& .gs-undo:disabled,& .gs-flavor:disabled svg{opacity:.35}
& .buy{position:absolute;bottom:5%;left:5%;width:90%;height:11.5%;gap:1.5cqw;justify-content:space-between;border-radius:20cqw;background:#61204e;color:#fff6e7;padding:0 5cqw;font-size:5.5cqw;letter-spacing:-.045em}
& .buy span{display:flex;align-items:center;gap:2cqw;font-size:4.25cqw;font-weight:600}
& .buy:hover{background:#88345e}
& .gs-ball{transform-origin:0 35px;animation:gsDown .62s ease}
& .gs-dust{animation:gsRain .48s cubic-bezier(.63,0,.82,.7) backwards}
 @container product (aspect-ratio > 1){
   & .gs-art{inset:50% auto auto 24%;width:92cqh;height:115cqh;translate:-28.25% -44%;overflow:visible}
   & .gs-art>path{clip-path:ellipse(145px 188px at 110px 251px)}
   & .gs-title{top:7%;right:10%;font-size:min(10cqw,17cqh)}
   & .gs-options{top:31%;left:46%;right:5%;grid-template-columns:repeat(2,1fr);gap:2.8cqh 1.8cqw}
   & .gs-options output{grid-column:1/-1;font-size:2.85cqw;padding:0}
   & .gs-options button{min-height:0;height:12.5cqh;font-size:2.5cqw;gap:.8cqw;white-space:nowrap}
   & .gs-flavor{padding:0 1.6cqw 0 1.2cqw}
   & .gs-flavor i{width:3.6cqw;height:3.6cqw}
   & button svg{width:1.18em;height:1.18em}
   & .buy{left:46%;width:49%;bottom:7%;height:15%;padding:0 3.5cqw;font-size:3.5cqw}
   & .buy span{font-size:2.85cqw;gap:1.3cqw}
 }
}
@keyframes gsDown{0%{transform:translateY(-230px) rotate(37deg);animation-timing-function:ease-in}43%{transform:scale(1.15,.72)}69%{transform:scale(.94,1.06) translateY(-12px)}88%{transform:scale(1.04,.95)}}
@keyframes gsRain{from{transform:translateY(-140px) rotate(-285deg);opacity:0}30%{opacity:1}}

@media(prefers-reduced-motion:reduce){.fg-gelatoscoop *,.fg-gelatoscoop *::before,.fg-gelatoscoop *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
