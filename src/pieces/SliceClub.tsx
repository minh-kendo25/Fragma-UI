import { useEffect, useId, useState } from "react"
import { Check, ShoppingBag } from "lucide-react"

export default function SliceClub({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = "SliceClub" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const ink = (key: string) => "url(#" + id + key + ")"
  const [added, confirm] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => confirm(0), 1300)
    return () => window.clearTimeout(t)
  }, [added])

  const [whole, setWhole] = useState(true)
  const price = whole ? 179000 : 99000
  const sizes = ["Nửa bánh", "Nguyên bánh"]
  return (
    <div className="fg-sliceclub">
      <div className="pc-surface">
        <svg aria-hidden="true" viewBox="0 0 400 500" className="sc-art">
          <defs>
            <pattern
              id={id + "check"}
              patternUnits="userSpaceOnUse"
              width="56"
              height="56"
              patternTransform="rotate(-14)"
            >
              <path fill="#cf261b" opacity=".56" d="M0 0h28v56H0z M0 0h56v28H0z" fillRule="evenodd" />
              <path fill="#be1e13" d="M0 0h28v28H0z" />
              <path stroke="#d7482e" opacity=".55" strokeWidth="2" d="M0 32H56M32 0V56M0 51H56M51 0V56" />
            </pattern>
            <radialGradient id={id + "crust"} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="143">
              {["#b82a0e", "#fbcb6d", "#e79338", "#f6b04b", "#bf5517", "#693112"].map((c, i) => (
                <stop key={i} offset={[0.8, 0.83, 0.88, 0.94, 0.98, 1][i]} stopColor={c} />
              ))}
            </radialGradient>
            <radialGradient id={id + "sauce"} cx=".45" cy=".41" r=".58">
              <stop stopColor="#ec4f16" />
              <stop offset=".77" stopColor="#e5350b" />
              <stop offset="1" stopColor="#a4250a" />
            </radialGradient>
            <linearGradient id={id + "leaf"} x1="0" x2="1" y2=".4">
              <stop stopColor="#38600a" />
              <stop offset=".48" stopColor="#8da41d" />
              <stop offset=".52" stopColor="#437000" />
              <stop offset="1" stopColor="#152e06" />
            </linearGradient>
            <clipPath id={id + "wedge"}>
              <path d="M0 0L-62 -150H62Z" />
            </clipPath>
          </defs>
          <path fill={ink("check")} d="M0 0H400V500H0z" />
          <g transform="translate(194 206)">
            <circle r="164" cy="10" fill="#670b00" opacity=".48" />
            <circle r="164" fill="#faf1d7" stroke="#e2bf89" strokeWidth="3" />
            <circle r="156" fill="#ede0bf" stroke="#265334" strokeWidth="3" />
            <circle r="151" fill="none" stroke="#265334" strokeWidth="1" />
            <circle r="144" fill="#f8efd6" />
            <g transform="rotate(-8)">
              <g className="sc-half" style={{ transform: whole ? "none" : "translateY(28px)" }}>
                {[1, 2, 3, 4, 5, 6, 7, 0].map((i) => (
                  <g key={i} transform={"rotate(" + (i * 45 + 22.5) + ")"}>
                    <g
                      className={i < 4 ? "sc-cut" : ""}
                      style={
                        i < 4
                          ? {
                              transform: whole ? "none" : "translateY(-290px)",
                              opacity: whole ? 1 : 0,
                              transitionDelay: (3 - i) * 47 + "ms",
                            }
                          : {}
                      }
                    >
                      {i === 0 && whole && (
                        <g className="sc-stretch">
                          <path
                            d="M-12 4Q-13 -20 -16 -45L-26 -70Q-25 -45 -12 4M8 -6Q22 -19 32 -50L26 -60Q23 -24 8 -6M19 -66Q41 -69 46 -100L32 -100Z"
                            fill="#fff1ae"
                            stroke="#efb845"
                            strokeWidth="1.5"
                          />
                        </g>
                      )}
                      <g className={i === 0 && whole ? "sc-lift" : ""}>
                        <path transform="translate(0 4)" fill="#662c11" d="M0 0L-54 -131Q0 -155 54 -131Z" />
                        <g clipPath={ink("wedge")}>
                          <path
                            fill={ink("crust")}
                            d="M0 0L-57 -133Q-46 -144 -28 -141Q-11 -146 6 -143Q28 -146 36 -139Q44 -141 57 -133Z"
                          />
                          <path fill={ink("sauce")} d="M0 0L-49 -115Q-20 -128 0 -120Q19 -127 50 -114Z" />
                          <g transform={i % 2 ? "scale(-1 1)" : ""}>
                            <path
                              fill="#ffd268"
                              d="M0 0L-33 -80Q-19 -69 -28 -97Q-19 -102 -3 -106L25 -114Q42 -110 42 -101L26 -64C6 -70 11 -27 0 0Z"
                            />
                            <path
                              fill="#fff2b1"
                              d="M-4 -21Q3 -39 -12 -44T-17 -66Q-7 -78 -16 -87C-16 -103 1 -111 12 -97Q33 -103 27 -85Q13 -89 15 -74Q2 -69 6 -56Q12 -47 -4 -21"
                            />
                            <path
                              d="M-22 -89Q-15 -89 -19 -80Q-26 -78 -22 -89M7 -53Q-1 -57 2 -61Q10 -63 7 -53"
                              fill="#f7942a"
                            />
                            <g
                              transform={
                                "translate(" +
                                (-15 + (i % 4) * 9) +
                                " " +
                                (-62 - (i % 3) * 16) +
                                ") rotate(" +
                                (-100 + i * 52) +
                                ")"
                              }
                            >
                              <path fill={ink("leaf")} d="M0 17C-12 9 -17 -9 1 -20Q17 0 1 17Z" />
                              <path
                                stroke="#ced879"
                                strokeWidth="1.2"
                                fill="none"
                                d="M0 20L0 -16M-7 -5L0 3L7 -6M-6 3L0 9L6 3"
                              />
                            </g>
                            <path
                              d="M-42 -129Q-32 -139 -24 -131Q-33 -126 -42 -129M4 -138Q14 -143 16 -137T4 -138"
                              fill="#6a260b"
                            />
                            {Array.from({ length: 42 }, (_, k) => {
                              const a = Math.sin((k + 3) * 56 + i) * 0.374,
                                r = k < 23 ? 127 + ((k * 11 + i) % 13) : 26 + ((k * 27 + i * 19) % 93)
                              return (
                                <ellipse
                                  key={k}
                                  cx={r * Math.sin(a)}
                                  cy={-r * Math.cos(a)}
                                  rx={1 + ((k * 2 + i) % 4)}
                                  ry={0.7 + (k % 2)}
                                  fill={["#762308", "#ffec9a", "#3a1c0e", "#fffad2", "#ae4a0e"][k % 5]}
                                  opacity={0.67 + (k % 3) * 0.14}
                                />
                              )
                            })}
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                ))}
              </g>
            </g>
          </g>
        </svg>
        <div className="sc-name">Margherita</div>
        <span className="sc-stamp">
          Ø 28
          <br />
          CM
        </span>
        <div className="sc-paper">
          <div className="sc-sizes">
            {sizes.map((v, i) => (
              <button
                key={v}
                className="sc-size"
                type="button"
                aria-pressed={whole === !!i}
                onClick={() => {
                  setWhole(!!i)
                  confirm(0)
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="sc-row">
            <strong>{whole ? "179.000" : "99.000"} ₫</strong>
            <button
              className="buy"
              type="button"
              aria-live="polite"
              onClick={() => {
                onAdd?.("Margherita", sizes[+whole], price)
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
      </div>
      <style>{` .fg-sliceclub{width:100%;height:auto;container-type:inline-size;position:relative;overflow:hidden;isolation:isolate;border-radius:var(--fg-radius,20px);box-sizing:border-box;background:#fff0d7;color:#641007;font:500 16px/1.2 var(--fg-sans,Inter,Arial,sans-serif);text-align:left;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
 & button{border:none;appearance:none;cursor:pointer;color:inherit;font:inherit;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;touch-action:manipulation;transition:background-color .2s,scale .15s}
 & button:active:not(:disabled){scale:.96}
 & button:disabled{cursor:default}
 & button:focus-visible{outline:2px solid #fff;outline-offset:0;box-shadow:0 0 0 4px #151515;z-index:4}
 & button svg{width:5cqw;height:5cqw;flex-shrink:0}

& .sc-art{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
& .sc-name{position:absolute;left:4%;top:4%;font:italic 900 10.7cqw/.92 var(--fg-serif, Georgia,serif);letter-spacing:-.07em;color:#bf2013;transform:rotate(-6deg);-webkit-text-stroke:1.65cqw #fff8e2;paint-order:stroke fill;text-shadow:0 1.2cqw 0 #7e1e11}
& .sc-stamp{position:absolute;right:4%;top:4%;border-radius:50%;width:15cqw;aspect-ratio:1;display:grid;place-items:center;background:#15533c;color:#fffbe8;font:700 4.1cqw/1 var(--fg-mono,monospace);text-align:center;transform:rotate(9deg);outline:1px dashed #fff8d9;outline-offset:-1cqw}
& .sc-paper{position:absolute;bottom:3%;left:4%;width:92%;background:#fff9e9;border-radius:3cqw;box-shadow:0 1.2cqw 0 #76190055}
& .sc-paper button{font-weight:700;font-size:4cqw;letter-spacing:-.04em;min-height:12cqw}
& .sc-sizes{display:flex;border-bottom:1px dashed #cda982;margin:0 3cqw}
& .sc-size{width:50%;color:#774b3b;gap:2cqw}
& .sc-size:before{content:'';width:3.7cqw;height:3.7cqw;border-radius:50%;box-shadow:inset 0 0 0 1px;box-sizing:border-box}
& .sc-size[aria-pressed=true]{color:#c22b14}
& .sc-size[aria-pressed=true]:before{background:currentColor;border:.7cqw solid #fff9e9;outline:1px solid}
& .sc-row{display:flex;align-items:center;justify-content:space-between;padding:2.5cqw 3cqw 2.5cqw 5cqw}
& .sc-row strong{font:800 6.3cqw/.98 var(--fg-serif,Georgia,serif);letter-spacing:-.06em}
& .buy{background:#b82313;color:#fff9e9;border-radius:2cqw;gap:2cqw;padding:0 4cqw;min-width:44cqw}
& .buy:hover{background:#901908}
& .sc-half{transition:transform .5s ease}
& .sc-cut{transition:transform .55s cubic-bezier(.3,0,.15,1),opacity .32s}
& .sc-lift{transform:translateY(-23px);animation:scLift 1.12s cubic-bezier(.56,0,.27,1)}
& .sc-stretch{animation:scStretch 1.12s ease-in-out}
 @container product (aspect-ratio > 1) {
   & .sc-art{height:auto;top:50%;translate:0 -50%}
   & .sc-art>g{transform:translate(106px,250px) scale(.48)}
   & .sc-stamp{right:auto;left:3%;top:6%;width:11cqw;font-size:2.55cqw;outline-offset:-.7cqw}
   & .sc-name{left:54%;top:12%;font-size:7.4cqw;-webkit-text-stroke:1cqw #fff8e2;text-shadow:0 .8cqw 0 #7e1e11}
   & .sc-paper{inset:36% 4% 8% auto;width:43%;container-type:inline-size;display:flex;flex-direction:column;justify-content:space-evenly}
   & .sc-paper button{font-size:5.6cqw;min-height:16cqw}
   & .sc-sizes{padding-bottom:2cqw}
   & .sc-size{gap:1.6cqw}
   & .sc-size:before{width:5cqw;height:5cqw}
   & .sc-row{flex-direction:column;gap:5cqw;padding:0 5cqw}
   & .sc-row strong{font-size:11cqw}
   & .buy{width:100%;gap:3cqw}
   & .buy svg{width:7cqw;height:7cqw}
 }
}
@keyframes scLift{0%,43%{transform:none}76%{transform:translateY(-47px) rotate(7deg)}}
@keyframes scStretch{0%,40%{transform:scaleY(.22)}75%{transform:scaleY(1.52)}}

@media(prefers-reduced-motion:reduce){.fg-sliceclub *,.fg-sliceclub *::before,.fg-sliceclub *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
