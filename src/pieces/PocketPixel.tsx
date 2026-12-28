import { useState, useEffect, useId } from "react"
import { Check, ShoppingBag } from "lucide-react"
const themes = [
  ["Bình minh", "#ff9563", "#ffdf8a", "#bc7184", "#764272", "#371f52"],
  ["Biển ngọc", "#23b8c4", "#fff399", "#5fbd85", "#137c85", "#103953"],
  ["Chạng vạng", "#6060da", "#ffab92", "#b480cd", "#5841ae", "#241b51"],
  ["Đêm sao", "#191750", "#6c8bea", "#5159b7", "#342c74", "#140e31"],
]
export default function PocketPixel({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [added, ack] = useState(0)
  useEffect(() => {
    if (!added) return
    const timeout = window.setTimeout(() => ack(0), 1400)
    return () => window.clearTimeout(timeout)
  }, [added])

  const [theme, change] = useState(0)
  const [title, sky, horizon, far, mid, front] = themes[theme]
  const id = useId()
  const turn = (step: number) => {
    change((t) => (t + step + 4) % 4)
    ack(0)
  }
  return (
    <div className="fg-pocketpixel">
      <div className="pc-surface">
        <div className="pp-bezel">
          <div className="pp-screen">
            <svg
              key={theme}
              viewBox="0 0 128 66"
              preserveAspectRatio="none"
              shapeRendering="crispEdges"
              aria-hidden
            >
              <defs>
                <linearGradient id={id + "sky"} x2="0" y2="100%">
                  <stop stopColor={sky} />
                  <stop offset="1" stopColor={horizon} />
                </linearGradient>
              </defs>
              <path fill={`url(#${id}sky)`} d="M0 0h128v66H0z" />
              <g fill="#fff7c4">
                {Array.from({ length: 23 }, (_, i) => (
                  <path
                    key={i}
                    transform={`translate(${(i * 41) % 126},${2 + ((i * i * 7) % 25)})`}
                    d={i % 7 ? "M0 0h1v1H0z" : "M0 -1h1v1h1v1h-1v1H0V1h-1V0H0z"}
                  />
                ))}
                <path
                  transform={`translate(${91 - theme * 6},${16 - theme * 2})`}
                  d="M-5 0h10v1h3v2h2v2h1v3h1v8h-1v3h-2v2h-2v2H-7v-2h-2v-2h-2v-3h-1V8h1V5h1V3h2V1h3z"
                />
                <path
                  opacity=".76"
                  d="M8 20h5v-2h5v-2h8v2h4v3h6v1H8zM53 13h9v-2h7v2h5v1H53zM102 24h6v-2h8v2h6v1h-20z"
                />
              </g>
              <path
                fill={far}
                d="M0 29h16v3h8v-4h5v-3h4v-3h7v4h5v3h4v-4h5v-3h4v-4h5v3h3v3h5v4h4v3h7v4h19v-3h8v-4h12v-2h7v21H0z"
              />
              <path
                fill={mid}
                d="M0 27h7v4h5v2h8v3h11v-3h6v-3h5v-2h5v2h6v3h4v2h5v2h10v3H0zM128 28h-7v4h-7v3h-6v2h-7v3h27z"
              />
              <path fill={far} d="M0 40h128v26H0z" opacity=".55" />
              <g fill="#fff4ab">
                {Array.from({ length: 13 }, (_, i) => (
                  <rect
                    key={i}
                    x={84 - theme * 6 + ((i * 7) % 11)}
                    y={40 + 2 * i}
                    width={4 + ((i * 3) % 10)}
                    height="1"
                  />
                ))}
              </g>
              <g fill={front}>
                <path d="M0 28h6v2h7v4h6v3h5v3h8v3h8v4h10v2H32v3h-7v3h10v3h14v4h14v4H0zM128 32h-5v5h-7v4h-4v4h-5v2h9v4h12zm0 24h-7v2h-12v2h-7v3h-8v3h34z" />
                {[3, 9, 15, 23, 110, 119, 125].map((x, i) => (
                  <path
                    key={x}
                    transform={`translate(${x} ${[14, 20, 25, 32, 33, 23, 16][i]})`}
                    d="M0 0h1v4h1v3h1v2H2v2h2v3H1v6h-2v-6h-3v-3h2V9h-1V7h1V4h2z"
                  />
                ))}
                <path d="M62 49h12v1h-1v1h-1v1h-9zM68 38h1v11h-1zM53 10h2v1h2v-1h2v1h-2v1h-2v-1h-2z" />
              </g>
              <path fill="#fffce4" d="M67 39v9h-6v-2h2v-3h2v-2h1v-2zM70 41v7h4v-2h-1v-2h-2v-3z" />
            </svg>
            <div className="pp-led" aria-live="polite">
              <span>▶ {title}</span>
              <span>0{theme + 1}/04</span>
            </div>
          </div>
          <b>
            <i /> Pocket Pixel
          </b>
          <small>PX – 08</small>
        </div>
        <div className="pp-controls">
          <div
            className="pp-pad"
            role="group"
            aria-label="Đổi giao diện"
            onKeyDown={(e) => {
              const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 2, ArrowDown: -2 }
              if (step[e.key]) {
                e.preventDefault()
                turn(step[e.key])
              }
            }}
          >
            {["Trước", "Tiếp", "Lên", "Xuống"].map((t, i) => (
              <button
                type="button"
                key={t}
                className={i === 1 ? "pp-next" : ""}
                aria-label={t}
                onClick={() => turn([-1, 1, 2, -2][i])}
              >
                {"◀▶▲▼"[i]}
              </button>
            ))}
          </div>
          <div className="pp-grid">
            {themes.map(([name, c], i) => (
              <button
                type="button"
                key={name}
                aria-label={name}
                aria-pressed={theme === i}
                style={{ backgroundColor: c }}
                onClick={() => {
                  change(i)
                  ack(0)
                }}
              />
            ))}
          </div>
          <div className="pp-action">
            {["B", "A"].map((t, i) => (
              <button
                type="button"
                key={t}
                aria-label={i ? "Giao diện tiếp" : "Giao diện trước"}
                onClick={() => turn(i ? 1 : -1)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="pp-sale">
          <div>
            <small>Máy chơi game</small>
            <strong>1.650.000 ₫</strong>
          </div>
          <button
            type="button"
            className="buy"
            onClick={() => {
              onAdd?.("Pocket Pixel", title, 1650000)
              ack((v) => v + 1)
            }}
            aria-live="polite"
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
      <style>{`
.fg-pocketpixel{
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
background:linear-gradient(132deg,#fff08f,#ffcc32 42%,#ffb019);box-shadow:inset 0 3px 3px #fff9,inset 0 -5px 2px #b56a17,inset 0 -8px 2px #f1950d;color:#282031;
& .pp-bezel{position:relative;display:flex;align-items:center;justify-content:space-between;margin:6cqw 6cqw 0;padding:4cqw 4cqw 1cqw;height:56cqw;flex-wrap:wrap;background:linear-gradient(145deg,#514752,#211d29 75%);border-radius:5cqw 5cqw 9cqw 5cqw;box-shadow:inset 0 .45cqw .4cqw #776576,0 .7cqw #fff6;color:#ffe7c3}
& .pp-screen{position:relative;width:100%;height:42cqw;box-shadow:0 0 0 1cqw #15121a;overflow:hidden;border-radius:1.4cqw;background:#201529}
& .pp-screen svg{display:block;width:100%;height:100%;animation:pp-boot .32s ease-out}
& .pp-screen:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(#27264219 0 .3cqw,transparent .3cqw .7cqw);box-shadow:inset .6cqw 1cqw 1.5cqw #0005}
& .pp-led{position:absolute;display:flex;justify-content:space-between;bottom:0;left:0;right:0;padding:1.2cqw 2cqw;font:bold 3.5cqw var(--fg-mono,monospace);background:#1c1227dd;color:#fff6d1}
& b{display:flex;align-items:center;gap:2cqw;font:bold italic 5.6cqw/1 var(--fg-sans,Arial);letter-spacing:-.06em}
& b i{width:1.6cqw;height:1.6cqw;background:#ff554d;border-radius:50%;box-shadow:0 0 2cqw red}
& small{font:700 3cqw var(--fg-mono,monospace);letter-spacing:.02em;text-transform:uppercase}
& .pp-controls,& .pp-sale{display:flex;align-items:center;justify-content:space-between;padding:0 7cqw}
& .pp-controls{height:39cqw}
& .pp-pad{position:relative;width:30cqw;height:30cqw;border-radius:50%;background:#592d071c;box-shadow:inset 0 .4cqw 1cqw #5c220227,0 .6cqw .5cqw #fff6}
& .pp-pad:before{content:'';position:absolute;inset:7%;background:#292334;clip-path:polygon(32% 0,68% 0,68% 32%,100% 32%,100% 68%,68% 68%,68% 100%,32% 100%,32% 68%,0 68%,0 32%,32% 32%)}
& .pp-pad button{position:absolute;top:34%;left:4%;border-radius:1.2cqw;background:linear-gradient(#483f50,#262431);color:#121117;text-shadow:0 .4cqw #ffffff33;font-size:4cqw;width:32%;height:32%;box-shadow:0 1cqw #16131a,inset 0 .5cqw .5cqw #ffffff33}
& .pp-pad button:nth-child(2){left:64%}
& .pp-pad button:nth-child(3){top:4%;left:34%}
& .pp-pad button:nth-child(4){top:64%;left:34%}
& .pp-action{display:flex;gap:2cqw;padding:1.7cqw;border-radius:13cqw;background:#b6671b88;rotate:-25deg;box-shadow:0 .6cqw #fff6,inset 0 .8cqw 1cqw #ab6407}
& .pp-action button{width:12cqw;height:12cqw;border-radius:50%;rotate:25deg;background:linear-gradient(#ff6a40,#d3281e);font-weight:900;font-size:5cqw;color:#fff3cc;box-shadow:0 1.3cqw #971e20,inset .5cqw .7cqw .6cqw #ffffff60,0 1.5cqw 2cqw #81220055}
& .pp-controls button:active{translate:0 1cqw;box-shadow:inset 0 .8cqw 1cqw #0005}
& .pp-grid{display:grid;grid-template-columns:repeat(2,7cqw);gap:1cqw}
& .pp-grid button{height:7cqw;border-radius:1.6cqw;box-shadow:inset 0 .5cqw #0003}
& .pp-grid button[aria-pressed=true]{outline:.7cqw solid #241831;outline-offset:.15cqw}
& .pp-sale{border-top:.4cqw solid #ad590c66;box-shadow:inset 0 .4cqw #fff6;height:21cqw}
& strong{display:block;font-size:5.2cqw;letter-spacing:-.05em}
& .buy{width:45cqw;height:13cqw;background:#2a2430;color:#fff3dc;font-size:4cqw;border-radius:3cqw;box-shadow:0 1cqw #000;transition:background .2s}
& .buy:hover{background:#494054}
 @container product (aspect-ratio > 1) {
   & .pp-bezel{position:absolute;left:3%;top:50%;translate:0 -50%;width:52%;height:35cqw;margin:0;padding:2.5cqw 2.5cqw .5cqw;border-radius:3cqw 3cqw 5cqw 3cqw;container-type:inline-size}
   & .pp-screen{height:52cqw}
   & .pp-led{font-size:4.6cqw}
   & b{font-size:6.5cqw}
   & small{font-size:4.5cqw}
   & .pp-controls,& .pp-sale{position:absolute;right:4%;width:38%;padding:0;container-type:inline-size}
   & .pp-controls{top:8%;height:37%}
   & .pp-pad{width:38cqw;height:38cqw}
   & .pp-pad button{font-size:5cqw}
   & .pp-grid{grid-template-columns:repeat(2,9cqw);gap:2cqw}
   & .pp-grid button{height:9cqw}
   & .pp-action button{width:14cqw;height:14cqw;font-size:6cqw}
   & .pp-sale{bottom:11%;height:39%;flex-direction:column;justify-content:space-evenly;border-width:1px}
   & .pp-sale>div{width:100%;display:flex;align-items:center;justify-content:space-between}
   & .pp-sale small{width:38%;font-size:6.2cqw}
   & strong{font-size:9.4cqw}
   & .buy{width:100%;height:20cqw;font-size:7cqw;gap:3cqw}
   & .buy svg{width:8cqw;height:8cqw}
 }
}
@keyframes pp-boot{0%{transform:translateY(-60%);opacity:0}75%{transform:translateY(3%)}100%{transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.fg-pocketpixel *,.fg-pocketpixel *::before,.fg-pocketpixel *::after{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
