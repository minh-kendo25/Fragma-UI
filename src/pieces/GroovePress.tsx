import { useEffect, useId, useRef, useState } from "react"
import type { CSSProperties } from "react"
import { Check, MoveHorizontal, ShoppingBag } from "lucide-react"

const editions = [
  { text: "Đen", color: "#191b23", stripe: "#474453", price: 650000 },
  { text: "Hổ phách", color: "#d44812", stripe: "#ffab23", price: 790000 },
  { text: "Ngọc", color: "#087b78", stripe: "#66ece2", price: 790000 },
]

/** A two-ink sleeve, cut entirely from vector paths. */
function Jacket() {
  const id = useId()
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true">
      <defs>
        <linearGradient id={id + "sky"} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ff5020" />
          <stop offset=".84" stopColor="#ffc262" />
        </linearGradient>
        <pattern
          id={id + "ink"}
          width="3.7"
          height="3.7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(14)"
        >
          <circle cx="2" cy="1.5" r=".65" fill="#341324" fillOpacity=".32" />
        </pattern>
        <path
          id={id + "pine"}
          d="M0 0v-58l-6 15 4-2-8 12 6-2-9 12 9-3-12 16 12-5-14 13L0-8l18 6L5-15l11 5L4-26l10 3-10-12 6 2-8-12 5 2L0-58Z"
        />
      </defs>
      <path fill={"url(#" + id + "sky)"} d="M0 0H320V320H0Z" />
      <circle fill="#fff2b5" cx="222" cy="140" r="79" />
      <path
        fill="#fff2b5"
        d="M0 121h68q24-13 42 0l51 2-94 3H0zm0 27h104l-104 4zm213-60h60q13-10 31-1l16-1v6z"
      />
      {Array.from({ length: 9 }, (_, j) => (
        <path key={j} stroke="#fc642b" strokeWidth={j * 0.64 + 0.9} d={`M137 ${140 + j * 7}h169`} />
      ))}
      <g fill="#191932">
        <path fill="#ee4625" d="M-1 177 44 138 65 144 94 128 222 193 309 154 322 163V280H-1Z" />
        <path d="M0 163 50 181 133 99 190 158 225 180 258 189 320 138V257H0Z" />
        <path
          fill="#ffe9af"
          d="M98 134 133 99 172 140 145 124 155 139 136 123 133 129 122 119 119 131 117 126Z"
        />
        {Array.from({ length: 10 }, (_, j) => (
          <path
            key={j}
            stroke="#f26c36"
            strokeWidth={1.2}
            d={`M${115 + j * 2} ${134 + j * 4}l${-54 + j} 44 37-23`}
          />
        ))}
        <path d="M0 151q39 28 109 38t211 17V320H0Z" />
        <path fill="#f25a29" d="M0 200H320V320H0Z" />
        {Array.from({ length: 25 }, (_, j) => (
          <path
            key={j}
            d={`M0 ${202 + j * 4.7}H${182 + 26 * Math.sin(j * 13)}m${47 + 24 * Math.sin(j * 4)} 0h150`}
            stroke="#181830"
            strokeWidth={1.8 + j * 0.15}
          />
        ))}
        {Array.from({ length: 13 }, (_, j) => (
          <rect
            key={j}
            width={24 + Math.sin(j * 14) * 20}
            height="2"
            fill="#ffeeab"
            x={194 + Math.sin(j * 17) * 17}
            y={203 + j * 5.75}
          />
        ))}
        <path d="M0 193q43 27 83 44t111 23l-84 4 51 7-72 7H0ZM320 180l-45 34 29 13-44 11 60 6ZM0 304q119-31 175-8t145-36v60H0Z" />
        {Array.from({ length: 14 }, (_, j) => {
          const m = j < 9,
            x = m ? j * 13 : 320 - (j - 9) * 12
          return (
            <use
              key={j}
              href={"#" + id + "pine"}
              transform={`translate(${x} ${m ? 217 + j * 4 : 210 + (j - 8) * 3}) scale(${m ? 1.8 - j * 0.19 : 0.95 - (j - 9) * 0.14})`}
            />
          )
        })}
        <path d="M229 118q9-3 17 4 6-10 16-10-10 4-15 15-8-6-18-9m-21-12q6-3 14 2 4-7 10-6l-10 9Z" />
        <text
          fontFamily="Fraunces,Georgia,serif"
          fontSize="93"
          x="11"
          y="81"
          fontWeight="800"
          letterSpacing="-7"
        >
          KIRI
        </text>
        <text fontFamily="monospace" fontSize="10" x="18" y="99" letterSpacing="2">
          ATLAS OF SOUND
        </text>
        <text fontFamily="monospace" textAnchor="end" fontSize="10" x="302" y="28">
          KP–01
        </text>
      </g>
      <path fill={"url(#" + id + "ink)"} d="M0 0H320V320H0Z" />
      <rect x="7" y="7" width="306" height="306" fill="none" stroke="#ffe9b4" strokeWidth="1.1" />
      <text fill="#ffe9b4" fontFamily="monospace" x="18" y="303" fontSize="9" letterSpacing="1">
        KOMA PRESS / STEREO
      </text>
    </svg>
  )
}

export default function GroovePress({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [index, pick] = useState(0)
  const [out, reveal] = useState(false)
  const [added, note] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hand = useRef<{ id: number; x: number; dragged: boolean; scale: number } | null>(null)
  const suppress = useRef(false)
  const edition = editions[index]
  useEffect(() => () => clearTimeout(timer.current), [])
  function add() {
    onAdd?.("Kiri Vol. 01", edition.text, edition.price)
    note(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => note(false), 1350)
  }
  function settle(el: HTMLButtonElement) {
    hand.current = null
    el.style.removeProperty("--gp")
    delete el.dataset.drag
  }
  return (
    <div
      className="fg-groovepress"
      style={{ "--vinyl": edition.color, "--fleck": edition.stripe } as CSSProperties}
    >
      <div className="pc-surface">
        <button
          type="button"
          className="gp-tray"
          aria-label={out ? "Cất đĩa vào bìa" : "Rút đĩa khỏi bìa"}
          aria-pressed={out}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            suppress.current = false
            e.currentTarget.setPointerCapture(e.pointerId)
            hand.current = {
              id: e.pointerId,
              x: e.clientX,
              dragged: false,
              scale: e.currentTarget.getBoundingClientRect().width * 0.282,
            }
          }}
          onPointerMove={(e) => {
            const d = hand.current
            if (!d || d.id !== e.pointerId) return
            const dx = e.clientX - d.x
            if (!d.dragged && Math.abs(dx) < 5) return
            d.dragged = true
            e.currentTarget.dataset.drag = "true"
            e.currentTarget.style.setProperty(
              "--gp",
              String(Math.max(0, Math.min(1, Number(out) + dx / d.scale))),
            )
          }}
          onPointerUp={(e) => {
            const d = hand.current
            if (!d || d.id !== e.pointerId) return
            if (d.dragged) {
              suppress.current = true
              if (Math.abs(e.clientX - d.x) > d.scale * 0.16) reveal(e.clientX > d.x)
            }
            settle(e.currentTarget)
          }}
          onPointerCancel={(e) => {
            if (hand.current?.id === e.pointerId) settle(e.currentTarget)
          }}
          onLostPointerCapture={(e) => {
            if (hand.current?.id === e.pointerId) settle(e.currentTarget)
          }}
          onBlur={(e) => settle(e.currentTarget)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault()
              reveal(e.key === "ArrowRight")
            }
          }}
          onClick={(e) => {
            if (!e.detail || !suppress.current) reveal((s) => !s)
            suppress.current = false
          }}
        >
          <span className="gp-top">
            <b>
              <i />
              KOMA
            </b>
            <span>
              {out ? "Cất đĩa" : "Kéo đĩa"} <MoveHorizontal />
            </span>
          </span>
          <span className="gp-disc" aria-hidden="true">
            <span key={index}>
              <i>
                <strong>KIRI</strong>
                <small>01 • A</small>
              </i>
            </span>
          </span>
          <span className="gp-sleeve">
            <Jacket />
          </span>
        </button>
        <div className="gp-order">
          <div className="gp-name">
            <strong>Kiri Vol. 01</strong>
            <b aria-live="polite">{edition.price.toLocaleString("vi-VN")} ₫</b>
          </div>
          <div className="gp-stock" aria-live="polite">
            LP 12″ &nbsp; / &nbsp; 180 g &nbsp; / &nbsp; {edition.text}
          </div>
          <div className="gp-controls">
            <div role="group" aria-label="Chọn màu đĩa">
              {editions.map((e, j) => (
                <button
                  key={j}
                  type="button"
                  title={e.text}
                  aria-label={e.text}
                  aria-pressed={index === j}
                  onClick={() => {
                    pick(j)
                    reveal(true)
                    note(false)
                  }}
                >
                  <i style={{ background: e.color }} />
                </button>
              ))}
            </div>
            <button type="button" className="gp-buy" onClick={add} aria-live="polite">
              {added ? <Check /> : <ShoppingBag />}
              {added ? "Đã thêm" : "Thêm vào giỏ"}
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-groovepress{
  width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;overflow:hidden;isolation:isolate;
  font-family:var(--fg-sans,Inter,system-ui,sans-serif);color:#24232d;background:#f7efde;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
  & button{border:none;appearance:none;color:inherit;font:inherit;cursor:pointer;padding:0;background:none;touch-action:manipulation}
  & button:focus-visible{outline:2px solid #d83a11;outline-offset:2px}
  & .gp-tray{--gp:0;width:100%;height:74.5cqw;display:block;position:relative;overflow:hidden;background:linear-gradient(116deg,#493b64,#272037 80%);color:#fff3dd;cursor:grab;touch-action:pan-y;user-select:none}
  & .gp-tray:focus-visible{outline-offset:-4px;outline-color:#f9cd75}
  & .gp-tray[aria-pressed=true]{--gp:1}
  & .gp-tray[data-drag]{cursor:grabbing}
  & .gp-top,& .gp-name,& .gp-controls{display:flex;align-items:center;justify-content:space-between}
  & .gp-top{position:absolute;left:6cqw;right:6cqw;top:4.5cqw}
  & .gp-top b,& .gp-top span{display:flex;align-items:center;gap:2cqw}
  & .gp-top b{font:900 italic 5cqw/1 var(--fg-sans,Inter,sans-serif);letter-spacing:-.32cqw}
  & .gp-top i{width:4.6cqw;height:4.6cqw;border-radius:50%;background:radial-gradient(circle,transparent 12%,#ff754d 13% 28%,transparent 29% 42%,#ff754d 43% 100%)}
  & .gp-top span{font-size:3.6cqw;font-weight:550}
  & .gp-top svg{width:5cqw;height:5cqw}
  & .gp-sleeve,& .gp-disc{display:block;position:absolute;top:17.5cqw;width:51cqw;height:51cqw;transition:transform calc(490ms / var(--fg-rate,1)) cubic-bezier(.2,.93,.28,1.06);pointer-events:none}
  & .gp-sleeve{left:12cqw;transform:translateX(calc(-16cqw * var(--gp))) rotate(calc(-8deg + 6deg * var(--gp)));box-shadow:.25cqw .4cqw #812e20,.5cqw 1.2cqw 3cqw #16132277,2cqw 3cqw 6cqw #12081450}
  & .gp-sleeve svg{display:block;width:100%;height:100%}
  & .gp-sleeve:after{content:"";position:absolute;inset:0;box-shadow:inset .4cqw 0 .2cqw #ffefbf66,inset -.4cqw 0 .3cqw #44100044;background:linear-gradient(112deg,#ffebd529,transparent 43%,#68232222)}
  & .gp-disc{left:36cqw;border-radius:50%;box-shadow:.3cqw .5cqw .2cqw #120e19,1cqw 3cqw 5cqw #130d2080;transform:translateX(calc(12.2cqw * var(--gp))) rotate(calc(135deg * var(--gp)))}
  & .gp-tray[data-drag] .gp-disc,& .gp-tray[data-drag] .gp-sleeve{transition:none}
  & .gp-disc>span{display:grid;place-items:center;position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 .25cqw,#09061170 .27cqw .41cqw,#fff2 .44cqw .49cqw),repeating-radial-gradient(circle,transparent 0 4.4cqw,#09061188 4.45cqw 4.74cqw),conic-gradient(from 15deg,var(--vinyl),var(--fleck) 27deg,var(--vinyl) 57deg,var(--vinyl) 166deg,var(--fleck) 204deg,var(--vinyl) 245deg,var(--vinyl));box-shadow:inset 0 0 0 .7cqw #0d0c1360;animation:gp-turn calc(.57s / var(--fg-rate,1)) ease-out}
  & .gp-disc:after{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 8deg,transparent 2%,#ffffff4d 9%,transparent 13%,transparent 49%,#fff4 58%,transparent 66%);transform:rotate(calc(-107deg * var(--gp)))}
  & .gp-disc i{display:grid;place-items:center;width:35%;height:35%;background:radial-gradient(#181723 0 5%,#fff4d6 5.5% 7%,#ff6e36 7.5% 61%,#221731 62% 63%,#ff6e36 64%);border-radius:50%;color:#221731;font:bold 3.2cqw/1 Georgia,serif;transform:rotate(14deg)}
  & .gp-disc small{font:bold 2cqw/1 monospace}
  & .gp-order{height:50.5cqw;padding:5.2cqw 6cqw 0;position:relative}
  & .gp-name strong{font:650 9cqw/1.09 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.53cqw}
  & .gp-name b{font-size:5.3cqw;letter-spacing:-.25cqw}
  & .gp-stock{font:600 3.65cqw/1.2 var(--fg-mono,Jet,monospace);margin-top:1.7cqw;color:#62574a}
  & .gp-controls{border-top:1px dashed #40342766;margin-top:4.1cqw;padding-top:4cqw}
  & .gp-controls div{display:flex;margin-left:-1cqw}
  & .gp-controls div button{height:13cqw;width:12cqw;display:grid;place-items:center;border-radius:50%}
  & .gp-controls i{width:8.6cqw;height:8.6cqw;border-radius:50%;position:relative;display:grid;place-items:center;box-shadow:inset 0 0 0 .65cqw #0002}
  & .gp-controls i:after{content:"";display:block;background:#f7efde;width:1.4cqw;height:1.4cqw;border-radius:50%}
  & .gp-controls [aria-pressed=true] i{outline:1.7px solid #21192d;outline-offset:.66cqw}
  & .gp-buy{background:#24202f;color:#fff4df;display:flex;justify-content:center;align-items:center;gap:1.8cqw;border-radius:1.6cqw;font-weight:700;font-size:4cqw;letter-spacing:-.1cqw;width:46cqw;height:13cqw;transition:transform .13s}
  & .gp-buy:active{transform:scale(.95)}
  & .gp-buy svg{width:4.7cqw;height:4.7cqw;animation:gp-stamp .3s ease-out}
  @container product (aspect-ratio > 1) {
    & .gp-tray{container-type:inline-size;width:55%;height:100%}
    & .gp-top{top:7%}
    & .gp-top b{font-size:6.2cqw}
    & .gp-top span{font-size:5.1cqw}
    & .gp-sleeve,& .gp-disc{top:55%;translate:0 -50%}
    & .gp-order{container-type:inline-size;position:absolute;inset:9% 4% 9% 59%;padding:0;height:auto;display:flex;flex-direction:column}
    & .gp-name{flex-direction:column;align-items:flex-start;gap:3cqw}
    & .gp-name strong{font-size:16.3cqw;letter-spacing:-.055em}
    & .gp-name b{font-size:9.2cqw}
    & .gp-stock{font-size:5.2cqw;margin-top:3.5cqw}
    & .gp-controls{flex:1;flex-direction:column;align-items:stretch;margin-top:5cqh;padding-top:0}
    & .gp-controls div{margin:auto 0 auto -1cqw;gap:3cqw}
    & .gp-controls div button{width:19cqw;height:19cqw}
    & .gp-controls i{width:14cqw;height:14cqw}
    & .gp-controls i:after{width:2.1cqw;height:2.1cqw}
    & .gp-buy{width:100%;height:19cqw;font-size:6.8cqw;border-radius:3cqw;gap:3cqw}
    & .gp-buy svg{width:1.15em;height:1.15em}
  }
}
@keyframes gp-turn{from{transform:rotate(-120deg)}}
@keyframes gp-stamp{from{transform:translateY(-35%) scale(.3)}}
@media(prefers-reduced-motion:reduce){.fg-groovepress *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
