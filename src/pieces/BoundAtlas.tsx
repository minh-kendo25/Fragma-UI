import { useEffect, useState } from "react"
import { Check, ArrowLeft, ArrowRight, Plus } from "lucide-react"

export default function BoundAtlas({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, notify] = useState(0)
  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => notify(0), 1320)
    return () => window.clearTimeout(t)
  }, [added])

  const [page, turn] = useState(0)
  const chapters = ["Giếng trời", "Cầu thang", "Hàng hiên"]
  function face(i: number, left: boolean) {
    const c = ["#2149bc", "#be4827", "#24564b"][i]
    const shade = ["#0a2461", "#692331", "#103028"][i]
    const detail = ["#feb133", "#fac2bc", "#fdb880"][i]
    return (
      <div className={"ba-face " + (left ? "ba-left" : "ba-right")}>
        <svg viewBox="0 0 150 206" aria-hidden="true">
          <rect width="150" height="206" fill={left ? "#fffbee" : c} />
          {left ? (
            <g fill="#28261f">
              <text x="13" y="23" fontFamily="monospace" fontSize="9" letterSpacing="1">
                HÌNH &amp; KHỐI
              </text>
              <path stroke={c} d="M13 32H137M13 182H137" />
              <text x="10" y="102" fill={c} fontSize="81" fontWeight="700" fontFamily="var(--fg-serif,serif)">
                0{i + 1}
              </text>
              <text x="13" y="126" fontSize="17" fontWeight="650">
                {chapters[i]}
              </text>
              <g transform="translate(15 141)" fill="none" stroke={c} strokeWidth=".8">
                {Array.from({ length: 11 }, (_, j) => (
                  <path
                    d={
                      ["M0 28V14a14 14 0 0 1 28 0V28Z", "M0 28 12 1 32 1 20 28Z", "M0 12 9 1 27 1 19 12V27H0Z"][
                        i
                      ]
                    }
                    key={j}
                    transform={`translate(${j * 8.5} 0)`}
                  />
                ))}
              </g>
              <text x="13" y="196" fontFamily="monospace" fontSize="8">
                NÉT / 2026
              </text>
            </g>
          ) : (
            <>
              {i === 0 ? (
                <>
                  <circle cx="101" cy="65" r="32" fill={detail} />
                  <path fill="#aac4ff" d="M0 4 72 65V206H0" />
                  <path
                    fill="#fffbee"
                    fillRule="evenodd"
                    d="M0 95 150 46V206H0ZM53 206V127C53 74 123 62 123 111V206Z"
                  />
                  <path fill={shade} d="M53 127C53 74 123 62 123 111C111 86 73 108 73 138V206H53" />
                  <path fill={detail} d="M73 163 150 146V206H73Z" />
                  <path fill="#c87821" d="M73 163 123 187 73 206Z" />
                </>
              ) : i === 1 ? (
                <>
                  <path fill={detail} d="M0 106 85 44 150 83V206H0" />
                  <circle cx="41" cy="44" r="19" fill="#ffe3b9" />
                  {Array.from({ length: 10 }, (_, j) => (
                    <g key={j} transform={`translate(${j * 12} ${j * -12})`}>
                      <path fill={shade} d="M-5 174 44 194V330H-5Z" />
                      <path fill="#fff9e3" d="M-5 174 7 168 56 188 44 194Z" />
                      <path fill={c} d="M44 194 56 188V330H44Z" />
                    </g>
                  ))}
                </>
              ) : (
                <>
                  <rect width="150" height="206" fill={detail} />
                  <path d="M0 110 150 86V206H0" fill="#fff7dd" />
                  {[4, 3, 2, 1, 0].map((j) => (
                    <g key={j} transform={`translate(${j * 32 - 25} 0)`}>
                      <path d="M0 0H37V180L18 206H0V0" fill={c} />
                      <path d="M18 0H37V180L18 206Z" fill={shade} />
                      <path d="M18 206 37 180 108 206Z" fill="#142e26" opacity=".35" />
                      <path d="M37 60 68 21V70L37 100Z" fill="#d96b4d" />
                    </g>
                  ))}
                </>
              )}
            </>
          )}
        </svg>
      </div>
    )
  }
  return (
    <div className="fg-boundatlas">
      <div className="pc-surface">
        <header>
          <span>NÉT</span>
          <small>KIẾN TRÚC &nbsp; / &nbsp; 144 TRANG</small>
        </header>
        <strong>Hình &amp; Khối</strong>
        <div className="ba-book" aria-hidden="true">
          <div className="ba-first">{face(0, true)}</div>
          <div className="ba-last">{face(2, false)}</div>
          {[0, 1].map((j) => (
            <div
              key={j}
              className="ba-leaf"
              style={{ transform: "rotateY(" + (page > j ? -180 : 0) + "deg)", zIndex: page > j ? j + 2 : 3 - j }}
            >
              {face(j, false)}
              {face(j + 1, true)}
            </div>
          ))}
        </div>
        <div className="ba-pages">
          <button
            type="button"
            className="ba-prev"
            disabled={!page}
            onClick={() => turn(page - 1)}
            aria-label="Lật trang trước"
          >
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            0{page + 1} &nbsp; / &nbsp; {chapters[page]}
          </span>
          <button
            type="button"
            className="ba-next"
            disabled={page === 2}
            onClick={() => turn(page + 1)}
            aria-label="Lật trang sau"
          >
            <ArrowRight />
          </button>
        </div>
        <div className="ba-foot">
          520.000 ₫
          <button
            type="button"
            className="buy"
            aria-live="polite"
            onClick={() => {
              onAdd?.("Hình & Khối", "Bìa cứng · 144 trang", 520000)
              notify((i) => i + 1)
            }}
          >
            {added ? (
              <>
                <Check />
                Đã thêm
              </>
            ) : (
              <>
                <Plus />
                Thêm sách
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-boundatlas{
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

 color:#201d18;background:linear-gradient(127deg,#eee7d0,#f8f2df 60%,#e7dec8);
 & header,& .ba-foot,& .ba-pages{display:flex;justify-content:space-between;align-items:center;margin-inline:6cqw;}
 & header{margin-top:4cqw;font:600 3.55cqw var(--fg-mono,monospace);letter-spacing:.06em}
 & header span{background:#2246b9;color:#fff;padding:1cqw 1.6cqw;letter-spacing:-.04em;transform:rotate(-4deg)}
 & strong{display:block;font:500 11cqw/1.15 var(--fg-serif,serif);letter-spacing:-.055em;text-align:center;margin-top:1.7cqw}
 & .ba-book{margin:5cqw auto 0;width:80cqw;height:55cqw;position:relative;background:#95846b;perspective:270cqw;box-shadow:0 .5cqw #cec4af,0 .7cqw #8c7d60,0 1.1cqw #fffce4,0 2cqw 0 .6cqw #252c40,.6cqw 5cqw 4cqw #58361355}
 & .ba-first,& .ba-last,& .ba-leaf{position:absolute;inset:0 0 0 50%;transform-style:preserve-3d;transform-origin:left center;transition:transform .72s cubic-bezier(.22,.62,.22,1)}
 & .ba-first{inset:0 50% 0 0}
 & .ba-face{position:absolute;inset:0;backface-visibility:hidden;overflow:hidden}
 & .ba-face svg{display:block;width:100%;height:100%}
 & .ba-leaf .ba-left{transform:rotateY(180deg)}
 & .ba-face:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1b120951,#1514140a 11%,#fff1 29%,transparent)}
 & .ba-left:after{transform:scaleX(-1)}
 & .ba-pages{margin-top:5.5cqw;font:500 3.6cqw var(--fg-mono,monospace)}
 & .ba-pages button{width:12cqw;height:10.5cqw;border-radius:50%}
 & .ba-pages button:hover:not(:disabled){color:#2246b9;background:#ffffff88}
 & .ba-pages button>svg{width:7cqw;height:7cqw}
 & .ba-foot{border-top:1px solid #2b211a;padding-top:3cqw;margin-top:1.5cqw;font-size:5.6cqw;font-weight:700;letter-spacing:-.04em}
 & .buy{background:#201d18;color:#fffae5;font-size:4.1cqw;height:11cqw;gap:1.5cqw;padding:0 4cqw}
 & .buy:hover{background:#2246b9}
 @container product (aspect-ratio > 1) {
   & header,& strong,& .ba-pages,& .ba-foot{position:absolute;margin:0}
   & header{inset:10% 4% auto auto;width:38%;font-size:2.4cqw;letter-spacing:0;white-space:nowrap}
   & header span{padding:.65cqw 1.1cqw}
   & header small{font-size:1.88cqw}
   & strong{left:58%;top:30%;font-size:7.15cqw;text-align:left}
   & .ba-book{position:absolute;margin:0;left:4%;top:43%;translate:0 -50%;width:49cqw;height:33.65cqw;perspective:170cqw;box-shadow:0 .45cqw #cec4af,0 .7cqw #fffce4,0 1.2cqw 0 .35cqw #252c40,.6cqw 2cqw 2cqw #58361355}
   & .ba-pages{inset:84% auto auto 4%;width:49%;font-size:2.8cqw}
   & .ba-pages button{width:7cqw;height:6cqw}
   & .ba-pages button>svg{width:4.5cqw;height:4.5cqw}
   & .ba-foot{inset:auto 4% 10% auto;width:38%;flex-direction:column;align-items:stretch;padding-top:2cqw;gap:2cqw;font-size:4cqw}
   & .buy{font-size:3cqw;height:8cqw}
   & .buy svg{width:3.5cqw;height:3.5cqw}
 }
}
@media(prefers-reduced-motion:reduce){.fg-boundatlas *,.fg-boundatlas *::before,.fg-boundatlas *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
