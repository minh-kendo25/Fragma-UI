import { useState, useEffect, useId } from "react"
import { Check, Plus } from "lucide-react"
export default function SpinDesk({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, ack] = useState(0)
  useEffect(() => {
    if (!added) return
    const timeout = window.setTimeout(() => ack(0), 1400)
    return () => window.clearTimeout(timeout)
  }, [added])

  const uid = useId(),
    p = (k: string) => `url(#${uid + k})`
  const [spin, run] = useState({ speed: 0, rev: 0 })
  useEffect(() => {
    if (!spin.speed) return
    const stop = window.setTimeout(() => run({ speed: 0, rev: spin.rev }), 4000)
    return () => window.clearTimeout(stop)
  }, [spin])
  return (
    <div className="fg-spindesk">
      <div className="pc-surface">
        <header>
          <div>Spin Desk</div>
          <span>
            QUẠT BÀN
            <br />
            SD–01
          </span>
        </header>
        <svg className="sd-unit" viewBox="0 0 360 290" aria-hidden>
          <defs>
            <linearGradient id={uid + "post"}>
              <stop stopColor="#394a4e" />
              <stop offset=".1" stopColor="#fcfffa" />
              <stop offset=".34" stopColor="#c7dcdd" />
              <stop offset=".47" stopColor="#f9fffb" />
              <stop offset=".56" stopColor="#34464b" />
              <stop offset=".84" stopColor="#6a7778" />
              <stop offset="1" stopColor="#edfaff" />
            </linearGradient>
            <linearGradient id={uid + "nickel"} x1=".15" x2=".82" y2="1">
              <stop stopColor="#324345" />
              <stop offset=".1" stopColor="#fbffff" />
              <stop offset=".22" stopColor="#9eb2b4" />
              <stop offset=".38" stopColor="#f3fff5" />
              <stop offset=".45" stopColor="#f0fffa" />
              <stop offset=".48" stopColor="#364947" />
              <stop offset=".6" stopColor="#97a9aa" />
              <stop offset=".75" stopColor="#f7ffff" />
              <stop offset=".88" stopColor="#758d8d" />
              <stop offset="1" stopColor="#344847" />
            </linearGradient>
            <linearGradient id={uid + "fin"} x1=".2" y1=".05" x2=".96" y2=".9">
              <stop stopColor="#ffad68" />
              <stop offset=".17" stopColor="#ff602e" />
              <stop offset=".46" stopColor="#ff3205" />
              <stop offset=".9" stopColor="#b4260b" />
              <stop offset="1" stopColor="#f06939" />
            </linearGradient>
            <radialGradient id={uid + "shade"}>
              <stop stopColor="#133539" stopOpacity=".7" />
              <stop offset="1" stopColor="#153338" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={uid + "enamel"} cx=".48" cy=".24" r=".78">
              <stop stopColor="#517174" />
              <stop offset=".85" stopColor="#1a3031" />
              <stop offset=".99" stopColor="#172425" />
              <stop offset="1" stopColor="#dbe7dd" />
            </radialGradient>
            <g id={uid + "blade"}>
              <path
                d="M0 0Q-18 -18 -53 -52C-77 -78 -29 -107 8 -101Q25 -100 32 -88C43 -53 32 -18 0 0Z"
                fill={p("fin")}
                stroke="#ba3e29"
                strokeWidth=".8"
              />
              <path d="M-49 -78Q-18 -106 14 -98Q-16 -98 -49 -72Z" fill="#ffe6d5" opacity=".7" />
              <path d="M26 -85Q42 -44 0 0Q31 -23 31 -72Z" fill="#ffb087" opacity=".55" />
            </g>
          </defs>
          <ellipse cx="188" cy="270" rx="138" ry="17" fill={p("shade")} />
          <path
            d="M90 255Q90 237 180 231Q270 237 270 255V263Q253 280 180 280Q107 280 90 263Z"
            fill={p("post")}
            stroke="#496160"
          />
          <ellipse cx="180" cy="254" rx="90" ry="20" fill={p("nickel")} />
          <ellipse cx="180" cy="253" rx="74" ry="13" fill={p("shade")} />
          <path d="M169 206H191L196 253Q180 259 164 253Z" fill={p("post")} />
          <rect x="210" y="246" width="19" height="11" rx="3" fill={p("fin")} />
          <ellipse cx="219.5" cy="246" rx="9.5" ry="3" fill="#ff8142" />
          <g transform="translate(180 119)">
            <circle r="115" fill="#20383c" fillOpacity=".12" stroke="#627474" strokeWidth="5" />
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${15 * i})`}
                d="M0 0V-114"
                stroke="#3c6263"
                opacity=".6"
                strokeWidth="1.2"
              />
            ))}
            <circle r="40" fill={p("enamel")} />
            <g
              key={spin.rev}
              className="sd-rotor"
              style={{ "--sd-turns": spin.speed * 4 + "turn" } as React.CSSProperties}
              opacity=".9"
            >
              {[0, 90, 180, 270].map((a) => (
                <use key={a} href={"#" + uid + "blade"} transform={`rotate(${a})`} />
              ))}
            </g>
            <g stroke="#233938" strokeOpacity=".62" fill="none">
              {[34, 57, 81, 101, 110].map((r) => (
                <circle key={r} r={r} strokeWidth="1.7" />
              ))}
              {Array.from({ length: 48 }, (_, i) => (
                <path key={i} transform={`rotate(${7.5 * i})`} d="M0 -23Q-9 -76 0 -112" strokeWidth="2.2" />
              ))}
            </g>
            <g stroke={p("nickel")} fill="none">
              {[34, 57, 81, 101, 110].map((r) => (
                <circle key={r} r={r} strokeWidth="1.2" />
              ))}
              {Array.from({ length: 48 }, (_, i) => (
                <path
                  key={i}
                  transform={`rotate(${7.5 * i})`}
                  d="M-.5 -23Q-9.5 -76 -.5 -112"
                  strokeWidth="1.45"
                />
              ))}
              <circle r="114" strokeWidth="7" />
            </g>
            <circle r="116.5" fill="none" stroke="#fffa" />
            <circle r="28" fill={p("nickel")} stroke="#5e6a6b" />
            <circle r="23" fill={p("enamel")} />
            <path
              d="M-11 7H4Q11 7 11 3Q11 0 5 0H-4Q-11 0 -11 -3Q-11 -7 -4 -7H11"
              fill="none"
              stroke="#fae7bf"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <div className="sd-row">
          <span>Thử gió</span>
          <div role="group" aria-label="Tốc độ gió">
            {["Tắt", "1", "2", "3"].map((name, i) => (
              <button
                type="button"
                key={name}
                className="sd-speed"
                aria-pressed={spin.speed === i}
                onClick={() => run({ speed: i, rev: spin.rev + 1 })}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="buy"
          aria-live="polite"
          onClick={() => {
            onAdd?.("Spin Desk", "Inox cam", 890000)
            ack((v) => v + 1)
          }}
        >
          <span>890.000 ₫</span>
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
        </button>
      </div>
      <style>{`
.fg-spindesk{
position:relative;overflow:hidden;isolation:isolate;container-type:inline-size;width:100%;height:auto;box-sizing:border-box;border-radius:var(--fg-radius,20px);font:500 16px/1.25 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *, & *:before, & *:after{box-sizing:border-box}
& button{border:none;cursor:pointer;padding:0;appearance:none;font:inherit;color:inherit;background:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
& button:focus-visible,& input:focus-visible{outline:2px solid #ffe958;outline-offset:1px;box-shadow:0 0 0 5px #1c1c1c;z-index:5}
& button:active{scale:.97}
& .buy{display:flex;align-items:center;justify-content:center;gap:1.9cqw;font-weight:670;letter-spacing:-.04em;white-space:nowrap}
& .buy svg{width:5cqw;height:5cqw}
background:radial-gradient(ellipse at 40% 30%,#fffcf0,#cde0da 67%,#afc7c1);color:#172c2b;
& header{position:absolute;left:6cqw;right:6cqw;top:4.5cqw;display:flex;justify-content:space-between;align-items:center}
& header div{font:bold italic 7.8cqw/1 var(--fg-sans,Arial);letter-spacing:-.08em}
& header span{font:700 3cqw/1.2 var(--fg-mono,monospace);text-align:right;letter-spacing:.04em}
& .sd-unit{position:absolute;top:14cqw;left:6%;width:88%;height:auto}
& .sd-row{position:absolute;left:6%;width:88%;display:flex;align-items:center;justify-content:space-between;top:85cqw}
& .sd-row span{font-size:4.6cqw;letter-spacing:-.04em;font-weight:660}
& .sd-row div{display:flex;gap:1.4cqw;border-radius:3.5cqw;padding:1.5cqw;background:#162d30ad;box-shadow:inset 0 .65cqw 1cqw #0006,0 .6cqw #fffb}
& .sd-speed{width:12cqw;height:10cqw;background:linear-gradient(#fffef4,#dfdfd4);color:#102625;box-shadow:inset 0 .6cqw .6cqw #fff,0 .8cqw #8c9e96,0 .9cqw 1cqw #0008;border-radius:2.1cqw;font-weight:700;font-size:4cqw;transition:translate .13s}
& .sd-speed[aria-pressed=true]{background:#f7461c;box-shadow:inset 0 .5cqw 1cqw #ac3b1d;translate:0 .6cqw;color:white}
& .sd-rotor{animation:sd-revolve 4s cubic-bezier(.28,.03,.68,.99) both}
& .buy{position:absolute;bottom:5cqw;left:6%;width:88%;height:16.5cqw;border-radius:3.7cqw;background:#182d2c;color:#fffdf0;padding:0 5cqw;font-size:4cqw}
& .buy span{font-size:5.2cqw;margin-right:auto}
& .buy:hover{background:#294544}
& .buy svg{color:#ff8554}
 @container product (aspect-ratio > 1){
   & .sd-unit{top:50%;left:27%;width:min(58cqw,110cqh);translate:-50% -50%}
   & header,& .sd-row,& .buy{left:55%;width:41%;right:auto}
   & header{top:10%}
   & header div{font-size:6.5cqw}
   & header span{font-size:2cqw}
   & .sd-row{top:36%;gap:3cqh;align-items:flex-start;flex-direction:column;container-type:inline-size}
   & .sd-row span{font-size:7cqw}
   & .sd-row div{width:100%;padding:3cqw;gap:2.4cqw;border-radius:5cqw}
   & .sd-speed{width:25%;height:13cqh;font-size:7cqw;border-radius:3cqw}
   & .buy{bottom:8%;height:17%;gap:1cqw;padding:0 2.2cqw;font-size:2.55cqw;border-radius:2cqw}
   & .buy span{font-size:3.15cqw}
   & .buy svg{width:1.15em;height:1.15em}
 }
}
@keyframes sd-revolve{from{transform:rotate(0)}to{transform:rotate(var(--sd-turns))}}
@media(prefers-reduced-motion:reduce){.fg-spindesk *,.fg-spindesk *::before,.fg-spindesk *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
