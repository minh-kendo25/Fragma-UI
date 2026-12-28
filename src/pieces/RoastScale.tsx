import { useEffect, useId, useState } from "react"
import { Check, ShoppingBag, Minus, Plus } from "lucide-react"

export default function RoastScale({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = "RoastScale" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const ink = (key: string) => "url(#" + id + key + ")"
  const [added, confirm] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => confirm(0), 1300)
    return () => window.clearTimeout(t)
  }, [added])

  const [unit, weigh] = useState(0)
  const weight = [250, 500, 1000][unit]
  const price = [145000, 265000, 485000][unit]
  const grad = (name: string, stops: string[], vertical = false) => (
    <linearGradient id={id + name} x2={vertical ? 0 : 1} y2={vertical ? 1 : 0}>
      {stops.map((s, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={s} />
      ))}
    </linearGradient>
  )
  return (
    <div className="fg-roastscale">
      <div className="pc-surface">
        <svg aria-hidden="true" viewBox="0 0 400 500" className="rs-machine">
          <defs>
            {grad("foil", ["#3d424a", "#dce1e4", "#7b8084", "#babbbc", "#ecf2f8", "#657483", "#171c26"])}
            {grad("scale", ["#606775", "#1e2634", "#0d121d"], true)}
            {grad("kraft", ["#73421e", "#ac683b", "#dba369", "#dda363", "#dc9959", "#c88849", "#84461f"])}
            {grad("japan", ["#fdc46e", "#f97543", "#da3d1b"], true)}
            <radialGradient id={id + "glow"}>
              <stop stopColor="#505a66" />
              <stop offset="1" stopColor="#151c27" />
            </radialGradient>
            <pattern id={id + "fiber"} width="37" height="41" patternUnits="userSpaceOnUse">
              {Array.from({ length: 44 }, (_, i) => (
                <path
                  key={i}
                  d={"M" + ((i * 31) % 37) + " " + ((i * i * 29) % 41) + "l1 .5"}
                  stroke={i % 2 ? "#672801" : "#fff1d9"}
                  strokeWidth={i % 2 ? 0.8 : 1.2}
                  opacity=".35"
                />
              ))}
            </pattern>
            <g id={id + "bean"}>
              <ellipse rx="15" ry="10" fill="#482414" stroke="#a36539" strokeWidth=".7" />
              <path d="M-14 -2C-7 -17 15 -8 13 -1Q1 -6 -4 -3ZM-14 0Q-3 14 13 1Q-3 5 -14 0" fill="#874625" />
              <path d="M-14 -2C-3 3 -4 -6 14 1" fill="none" stroke="#1c1110" strokeWidth="2" />
              <path
                d="M-12 -4Q-5 -10 1 -8"
                stroke="#ffcb85"
                strokeLinecap="round"
                strokeWidth=".9"
                fill="none"
              />
            </g>
          </defs>
          <ellipse fill={ink("glow")} cx="198" cy="199" rx="224" ry="198" />
          <path
            stroke="#c8d7f3"
            opacity=".5"
            strokeDasharray="1 8"
            d="M0 267H400M0 103H400M96 84V311M304 84V311"
          />
          {[104, 145, 186, 227, 268].map((y, i) => (
            <path key={i} d={"M31 " + y + "h10m318 0h10"} stroke="#929da8" strokeWidth="2" />
          ))}
          <path fill={ink("foil")} d="M26 305L66 267H334L374 305V320Q374 325 369 325H31Q26 325 26 320Z" />
          <path fill="#727e89" stroke="#bec4c8" d="M29 305L67 268H333L371 305Z" />
          <path stroke="#151a20" strokeWidth="2" d="M43 300H357M57 284H343" />
          <g key={weight} className="rs-load">
            <g transform={"translate(200 298) scale(" + [0.88, 0.955, 1.045][unit] + ") translate(-200 -298)"}>
              <ellipse cx="200" cy="295" rx="127" ry="9" fill="#161c25" opacity=".73" />
              <path
                d="M101 67H299L296 110L308 275L315 296Q200 303 85 296L92 274L104 110Z"
                fill={ink("kraft")}
              />
              <path
                fill="#5b321e"
                opacity=".5"
                d="M103 95L91 268L110 207L109 115L137 101L103 102ZM299 94L292 111L302 246L307 272L300 141L282 124Z"
              />
              <path
                fill="#f7c785"
                opacity=".62"
                d="M108 91L174 95L114 103L95 235ZM107 258L87 295L160 289L114 286ZM296 110L299 226L303 257ZM237 284L286 277L313 295L268 286Z"
              />
              <path
                fill="none"
                stroke="#592e11"
                strokeWidth="1.3"
                d="M103 71H297M103 75H297M103 79H297M103 87H297M103 91H297"
              />
              <path stroke="#ffc583" strokeWidth="1.25" d="M103 89H297M103 93H297" />
              <rect x="119" y="115" width="162" height="157" rx="1" fill="#fff0c9" />
              <text
                x="200"
                y="132"
                textAnchor="middle"
                fill="#281d11"
                fontFamily="monospace"
                fontWeight="bold"
                fontSize="9"
                letterSpacing="1.6"
              >
                ROAST NO. 08
              </text>
              <text
                x="200"
                y="170"
                fill="#142827"
                textAnchor="middle"
                fontFamily="var(--fg-serif, serif)"
                fontWeight="900"
                fontSize="39"
                letterSpacing="-2"
              >
                Đà Lạt
              </text>
              <path d="M128 243V212Q200 144 272 212V243Z" fill={ink("japan")} />
              <circle cx="214" cy="208" r="18" fill="#fff3c5" />
              <path fill="#4f6753" d="M128 220L154 202Q178 209 194 220Q218 205 239 197L272 219V244H128Z" />
              <path fill="#193732" d="M128 213Q155 212 218 233L272 210V245H128Z" />
              {Array.from({ length: 10 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M" +
                    (128 + i * 4) +
                    " 245Q" +
                    (179 + i * 3) +
                    " " +
                    (205 + i * 2) +
                    " 272 " +
                    (210 + i * 3.2)
                  }
                  stroke="#dbb778"
                  strokeWidth="1.3"
                  fill="none"
                />
              ))}
              <text
                x="200"
                y="262"
                textAnchor="middle"
                fill="#2c3128"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                ARABICA / {weight} G
              </text>
              <path d="M101 67H299L296 110L308 275L315 296H85L92 274L104 110Z" fill={ink("fiber")} />
            </g>
          </g>
          {[
            [71, 280, 32],
            [84, 291, -14],
            [54, 293, 162],
            [316, 288, -51],
            [337, 292, 31],
          ].map(([x, y, a], i) => (
            <use
              key={i}
              href={"#" + id + "bean"}
              transform={"translate(" + x + " " + y + ") rotate(" + a + ")"}
            />
          ))}
          <rect
            x="34"
            y="326"
            width="332"
            height="90"
            rx="17"
            fill={ink("scale")}
            stroke="#737982"
            strokeWidth="2"
          />
          <rect
            x="129"
            y="342"
            width="142"
            height="56"
            rx="5"
            fill="#100c0d"
            stroke="#59606b"
            strokeWidth="2"
          />
        </svg>
        <div className="rs-top">
          <strong>Arabica</strong>
          <span>
            ĐÀ LẠT
            <br />
            RANG VỪA
          </span>
        </div>
        <div className="rs-controls">
          <button
            className="rs-less"
            type="button"
            aria-label="Giảm khối lượng"
            disabled={unit === 0}
            onClick={() => {
              weigh(unit - 1)
              confirm(0)
            }}
          >
            <Minus />
          </button>
          <output>
            <b key={weight}>{weight}</b> g
          </output>
          <button
            className="rs-more"
            type="button"
            aria-label="Tăng khối lượng"
            disabled={unit === 2}
            onClick={() => {
              weigh(unit + 1)
              confirm(0)
            }}
          >
            <Plus />
          </button>
        </div>
        <div className="rs-checkout">
          <strong>{price / 1000}.000 ₫</strong>
          <button
            className="buy"
            aria-live="polite"
            type="button"
            onClick={() => {
              onAdd?.("Arabica Đà Lạt", weight + " g", price)
              confirm((v) => v + 1)
            }}
          >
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
          </button>
        </div>
      </div>
      <style>{` .fg-roastscale{width:100%;height:auto;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;border-radius:var(--fg-radius,20px);box-sizing:border-box;background:#151c27;color:#ffeed4;font:500 16px/1.2 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
 & button{border:none;appearance:none;cursor:pointer;color:inherit;font:inherit;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;touch-action:manipulation;transition:background-color .2s,scale .15s}
 & button:active:not(:disabled){scale:.96}
 & button:disabled{cursor:default}
 & button:focus-visible{outline:2px solid #fff;outline-offset:0;box-shadow:0 0 0 4px #151515;z-index:4}
 & button svg{width:5cqw;height:5cqw;flex-shrink:0}

& .rs-machine{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
& .rs-top,& .rs-controls,& .rs-checkout{position:absolute;display:flex;align-items:center;justify-content:space-between}
& .rs-top{top:4%;left:6%;right:6%}
& .rs-top strong{font-size:10.8cqw;letter-spacing:-.065em;line-height:1}
& .rs-top span{font:700 3.1cqw/1.35 var(--fg-mono,monospace);color:#fda165;letter-spacing:.08em;text-align:right}
& .rs-controls{left:12%;right:12%;top:68%;height:12%}
& .rs-controls button{width:17cqw;height:12cqw;border-radius:3cqw;border:1px solid #9098a0;background:linear-gradient(#576576,#313844);box-shadow:0 1cqw #111722}
& .rs-controls button:disabled{opacity:.45}
& .rs-controls button svg{width:6cqw;height:6cqw}
& output{font:600 4cqw var(--fg-mono,monospace);color:#ff845a;text-shadow:0 0 2.5cqw #ff5e24;perspective:20cqw}
& output b{display:inline-block;font-size:8cqw;animation:rsFlip .47s ease-out}
& .rs-checkout{bottom:4%;left:6%;right:6%;font-size:5.8cqw;letter-spacing:-.04em}
& .buy{border-radius:2cqw;background:#ffae75;color:#211b1c;gap:2cqw;min-height:12cqw;width:44cqw;font-size:4.05cqw;font-weight:700}
& .buy:hover{background:#ffcba1}
& .rs-load{transform-origin:200px 298px;animation:rsThump .65s cubic-bezier(.35,.02,.35,1)}
 @container product (aspect-ratio > 1){
   & .rs-machine,& .rs-controls{--machine:min(56cqw,88cqh);left:28%;right:auto;bottom:auto}
   & .rs-machine{top:50%;translate:-50% -47%;width:var(--machine);height:auto}
   & .rs-controls{top:calc(50% + var(--machine)*.3375);translate:-50% -50%;width:calc(var(--machine)*.76);height:auto;container-type:inline-size}
   & .rs-controls button{width:22cqw;height:16cqw}
   & .rs-controls button svg{width:8cqw;height:8cqw}
   & output{font-size:5cqw}
   & output b{font-size:10cqw}
   & .rs-top,& .rs-checkout{left:58%;right:5%;flex-direction:column;align-items:flex-start;gap:5cqh}
   & .rs-top{top:10%}
   & .rs-top strong{font-size:8.5cqw}
   & .rs-top span{font-size:2.75cqw;text-align:left}
   & .rs-checkout{bottom:10%;font-size:4.5cqw}
   & .buy{width:100%;height:17cqh;min-height:0;gap:1.5cqw;font-size:3cqw}
   & .buy svg{width:3.3cqw;height:3.3cqw}
 }
}
@keyframes rsFlip{from{transform:rotateX(78deg) translateY(-.5em)}}
@keyframes rsThump{0%{transform:translateY(-20px) rotate(4deg)}39%{transform:scaleY(.94) scaleX(1.05)}72%{transform:scaleY(1.02) rotate(-1deg)}100%{transform:none}}

@media(prefers-reduced-motion:reduce){.fg-roastscale *,.fg-roastscale *::before,.fg-roastscale *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
