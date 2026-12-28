import { useState, useEffect, useId } from "react"
import { Plus, Check, BatteryFull, ChevronUp } from "lucide-react"

export default function EchoBuds({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, ack] = useState(0)
  useEffect(() => {
    if (!added) return
    const timeout = window.setTimeout(() => ack(0), 1400)
    return () => window.clearTimeout(timeout)
  }, [added])

  const [open, flip] = useState(true)
  const [wireless, setWireless] = useState(false)
  const uid = useId(),
    paint = (name: string) => `url(#${uid + name})`
  const variant = wireless ? "Sạc không dây" : "USB-C"
  return (
    <div className="fg-echobuds">
      <div className="pc-surface">
        <header>
          <div>
            Echo Buds<span>Air</span>
          </div>
          <small>Âm thanh không gian</small>
        </header>
        <button
          type="button"
          className="eb-case"
          onClick={() => flip(!open)}
          aria-expanded={open}
          aria-label={open ? "Đóng hộp tai nghe" : "Mở hộp tai nghe"}
        >
          <svg viewBox="0 0 320 230" aria-hidden>
            <defs>
              <radialGradient id={uid + "pearl"} cx=".38" cy=".18" r=".86">
                <stop stopColor="#fff" />
                <stop offset=".41" stopColor="#f8fcff" />
                <stop offset=".68" stopColor="#d0dcea" />
                <stop offset=".88" stopColor="#859db7" />
                <stop offset=".96" stopColor="#bbccdd" />
                <stop offset="1" stopColor="#73859d" />
              </radialGradient>
              <linearGradient id={uid + "shell"}>
                <stop stopColor="#abb9ca" />
                <stop offset=".04" stopColor="#e1ecf4" />
                <stop offset=".1" stopColor="#afbed4" />
                <stop offset=".24" stopColor="#fcffff" />
                <stop offset=".62" stopColor="#eaf1f9" />
                <stop offset=".94" stopColor="#aec0d3" />
                <stop offset="1" stopColor="#e6edf6" />
              </linearGradient>
              <linearGradient id={uid + "reflect"} x2="0" y2="1">
                <stop stopColor="white" stopOpacity=".91" />
                <stop offset=".3" stopColor="white" stopOpacity="0" />
                <stop offset=".67" stopColor="#6c86ad" stopOpacity=".14" />
                <stop offset=".92" stopColor="#536885" stopOpacity=".62" />
                <stop offset="1" stopColor="#def8ff" stopOpacity=".4" />
              </linearGradient>
              <radialGradient id={uid + "socket"} cy=".83" r=".9">
                <stop stopColor="#eaf4ff" />
                <stop offset=".65" stopColor="#8394ab" />
                <stop offset=".92" stopColor="#3d4c61" />
                <stop offset="1" stopColor="#9eb3ce" />
              </radialGradient>
              <radialGradient id={uid + "shadow"}>
                <stop stopColor="#394f6b" stopOpacity=".62" />
                <stop offset="1" stopColor="#415978" stopOpacity="0" />
              </radialGradient>
              <pattern id={uid + "foil"} width="2.5" height="2.5" patternUnits="userSpaceOnUse">
                <rect width="2.5" height="2.5" fill="#121b28" />
                <circle cx="1" cy="1" r=".64" fill="#495363" />
              </pattern>
              <path
                id={uid + "box"}
                d="M54 117Q160 105 266 117L265 160C264 198 245 211 207 213Q160 216 113 213C75 211 56 198 55 160Z"
              />
              <path
                id={uid + "lid"}
                d="M54 115L55 97Q58 59 103 57Q160 54 217 57Q262 59 265 97L266 115Q160 104 54 115Z"
              />
              <g id={uid + "bud"}>
                <rect x="111" y="65" width="26" height="91" rx="13" fill={paint("shell")} stroke="#9aadc1" />
                <path d="M116 96v45" stroke="white" strokeWidth="2" opacity=".87" />
                <ellipse
                  cx="102"
                  cy="67"
                  rx="27"
                  ry="20"
                  transform="rotate(-25 102 67)"
                  fill={paint("pearl")}
                  stroke="#a9b4c6"
                />
                <path
                  d="M94 46C106 26 137 24 148 44C158 59 147 85 135 93Q121 100 101 88Q81 77 94 46Z"
                  fill={paint("pearl")}
                  stroke="#adbed1"
                  strokeWidth=".7"
                />
                <path d="M97 54Q111 27 136 39Q111 35 100 59Z" fill="white" />
                <ellipse cx="125" cy="60" rx="16" ry="17" fill={paint("shell")} stroke="#a0afc2" />
                <ellipse cx="125" cy="60" rx="14.5" ry="15.5" fill={paint("pearl")} />
                <path
                  d="M136 46Q144 54 142 65"
                  stroke="#273243"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse cx="90" cy="59" rx="6" ry="10" fill={paint("foil")} transform="rotate(38 90 59)" />
                <circle cx="123" cy="87" r="2" fill="#243247" />
              </g>
            </defs>
            <ellipse cx="160" cy="210" rx="133" ry="16" fill={paint("shadow")} />
            <g className="eb-open">
              <path
                d="M58 92V55Q58 13 100 11Q160 7 220 11Q262 13 262 55V92Z"
                fill={paint("shell")}
                stroke="white"
              />
              <path d="M63 86V56Q63 19 98 17Q160 13 222 17Q257 19 257 56V86Z" fill="#cddbec" />
              {[110, 210].map((x) => (
                <ellipse key={x} cx={x} cy="53" rx="38" ry="33" fill={paint("socket")} stroke="#fff" />
              ))}
              <path d="M108 85H212" stroke="#99a9be" strokeWidth="9" />
              <rect x="54" y="86" width="212" height="69" rx="35" fill={paint("shell")} stroke="#fff" />
              <ellipse cx="160" cy="109" rx="99" ry="18" fill={paint("socket")} />
              <g className="eb-buds">
                <use href={"#" + uid + "bud"} />
                <use href={"#" + uid + "bud"} transform="translate(320) scale(-1 1)" />
              </g>
            </g>
            <use href={"#" + uid + "box"} fill={paint("shell")} />
            <use href={"#" + uid + "box"} fill={paint("reflect")} />
            <path d="M63 117Q160 106 257 117" fill="none" stroke="#fff" strokeWidth="2.4" />
            <path d="M115 113Q160 132 205 113Z" fill={paint("socket")} />
            <path d="M132 122Q160 126 188 122" stroke="#ffffff" fill="none" />
            <circle cx="160" cy="147" r="3.3" fill={open ? "#12ca83" : "#92a4be"} stroke="#a3b2c0" />
            <g className="eb-closed">
              <use href={"#" + uid + "lid"} fill={paint("shell")} />
              <use href={"#" + uid + "lid"} fill={paint("reflect")} />
              <path d="M55 115Q160 104 265 115" fill="none" stroke="#455264" strokeWidth="1.7" />
            </g>
          </svg>
          <span className="eb-battery">
            {open ? (
              <>
                <BatteryFull /> 96%
              </>
            ) : (
              <>
                <ChevronUp /> Mở
              </>
            )}
          </span>
        </button>
        <div className="eb-option" role="group" aria-label="Hộp sạc">
          {["USB-C", "Sạc không dây"].map((label, i) => (
            <button
              type="button"
              key={i}
              className={i ? "eb-upgrade" : ""}
              onClick={() => {
                setWireless(!!i)
                ack(0)
              }}
              aria-pressed={wireless === !!i}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="buy"
          onClick={() => {
            onAdd?.("Echo Buds Air", variant, wireless ? 2090000 : 1790000)
            ack((v) => v + 1)
          }}
          aria-live="polite"
        >
          <span>{wireless ? "2.090.000" : "1.790.000"} ₫</span>
          {added ? "Đã thêm" : "Thêm vào giỏ"}
          {added ? <Check /> : <Plus />}
        </button>
      </div>
      <style>{`
.fg-echobuds{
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
background:radial-gradient(ellipse at 45% 28%,#fff 12%,#dce9f7 56%,#b8c8e3);color:#152341;
& header{display:flex;align-items:center;justify-content:space-between;padding:6cqw 6cqw 1cqw}
& header div{font:bold 6.6cqw var(--fg-sans,Arial);letter-spacing:-.07em}
& header span{font-weight:360;margin-left:1cqw}
& small{font-size:3.45cqw;width:22cqw;line-height:1.16;color:#42516c;text-align:right}
& .eb-case{display:block;position:relative;width:90%;margin:auto;height:71cqw}
& .eb-case svg{width:100%;height:100%;display:block}
& .eb-open,& .eb-closed,& .eb-buds{transition:transform .47s cubic-bezier(.26,.88,.33,1.25),opacity .17s;transform-origin:160px 110px}
& .eb-case[aria-expanded=true] .eb-closed{transform:translateY(-36px) scaleY(.25);opacity:0;transition-delay:0s,.05s}
& .eb-case[aria-expanded=false] .eb-open{transform:translateY(28px) scaleY(.15);opacity:0;transition-delay:0s,.14s}
& .eb-case[aria-expanded=false] .eb-buds{transform:translateY(55px)}
& .eb-case[aria-expanded=false] .eb-closed{transition-delay:.08s}
& .eb-battery{position:absolute;left:50%;top:73%;transform:translateX(-50%);padding:.7cqw 2cqw;display:flex;gap:1cqw;align-items:center;border-radius:5cqw;font-size:3.35cqw;color:#445067;font-weight:700}
& .eb-case[aria-expanded=true] .eb-battery{color:#145742;background:#c3fbe2;animation:eb-power .45s .17s both}
& .eb-battery svg{width:5cqw;height:5cqw}
& .eb-option{margin:0 6cqw;display:flex;border-radius:8cqw;padding:1cqw;background:#798eae2e;box-shadow:inset 0 1px 2px #0002}
& .eb-option button{flex:1;height:10cqw;border-radius:7cqw;font-size:3.8cqw;font-weight:600}
& .eb-option button[aria-pressed=true]{background:#fff;box-shadow:0 1cqw 3cqw #545c7d24}
& .buy{margin:3.5cqw 6cqw 0;background:#132446;border-radius:8cqw;width:88cqw;height:15cqw;color:white;font-size:4cqw;padding:0 6cqw}
& .buy span{margin-right:auto;font-size:4.6cqw}
& .buy:hover{background:#243d6d}
 @container product (aspect-ratio > 1) {
   & .eb-case{position:absolute;top:50%;left:1%;width:52%;height:38cqw;translate:0 -50%}
   & .eb-battery{font-size:2.1cqw;padding:.45cqw 1.2cqw}
   & .eb-battery svg{width:3cqw;height:3cqw}
   & header,& .eb-option,& .buy{position:absolute;right:4%;width:42%;margin:0}
   & header{top:13%;padding:0;flex-direction:column;align-items:flex-start;gap:1.25cqw}
   & header div{font-size:6.6cqw}
   & small{font-size:2.6cqw;width:auto}
   & .eb-option{top:48%;padding:.55cqw}
   & .eb-option button{height:6.8cqw;font-size:2.2cqw}
   & .buy{bottom:11%;height:8.4cqw;padding:0 2.2cqw;font-size:2.4cqw;gap:.8cqw}
   & .buy span{font-size:2.55cqw}
   & .buy svg{width:3cqw;height:3cqw}
 }
}
@keyframes eb-power{from{scale:.84;opacity:0}to{scale:1;opacity:1}}
@media(prefers-reduced-motion:reduce){.fg-echobuds *,.fg-echobuds *::before,.fg-echobuds *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
