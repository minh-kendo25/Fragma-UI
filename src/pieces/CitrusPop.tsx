import { useEffect, useId, useState } from "react"
import { ArrowLeft, ArrowRight, Check, ShoppingBag } from "lucide-react"

const flavors = [
  {
    name: "Cam đỏ",
    print: "BLOOD ORANGE",
    bg: "#ffc949",
    light: "#fff198",
    ink: "#39180d",
    can: "#ff4c13",
    fruit: "#ff7c12",
    pulp: "#ed351c",
    text: "#fffbc7",
  },
  {
    name: "Chanh xanh",
    print: "KEY LIME",
    bg: "#c5f39b",
    light: "#f7ffac",
    ink: "#073e33",
    can: "#087958",
    fruit: "#b9e436",
    pulp: "#7ab91e",
    text: "#efff95",
  },
  {
    name: "Bưởi hồng",
    print: "PINK GRAPEFRUIT",
    bg: "#ffc1d1",
    light: "#ffe0cf",
    ink: "#440d32",
    can: "#be1855",
    fruit: "#ffb63c",
    pulp: "#fe6883",
    text: "#ffe3a1",
  },
]

export default function CitrusPop({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const paint = (name: string) => "url(#cp" + uid + name + ")"
  const [{ page, direction }, setPage] = useState({ page: 0, direction: 0 })
  const index = ((page % flavors.length) + flavors.length) % flavors.length
  const f = flavors[index]
  const [added, setAdded] = useState(0)
  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(0), 1450)
    return () => window.clearTimeout(timer)
  }, [added])
  function change(n: number) {
    setPage((p) => ({ page: p.page + n, direction: n }))
    setAdded(0)
  }
  function buy() {
    onAdd?.("Citrus Pop", f.name + " · 330 ml", 38000)
    setAdded((v) => v + 1)
  }
  return (
    <div className="fg-citruspop" style={{ color: f.ink, backgroundColor: f.bg }}>
      <div className="pc-surface">
        <div
          className="cp-sky"
          style={{ backgroundImage: "radial-gradient(closest-side," + f.light + ",transparent)" }}
        />
        <div className="cp-brand">
          <svg viewBox="-25 -25 50 50" width="24" aria-hidden="true">
            <path d="M0-21 A21 21 0 1 1 -0.01 -21" fill="none" stroke="currentColor" strokeWidth="4" />
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d="M0 -3 L-5 -14 Q0 -17 5 -14 Z"
                transform={"rotate(" + i * 45 + ")"}
                fill="currentColor"
              />
            ))}
          </svg>
          Citrus Pop
          <small>330 ML</small>
        </div>
        <div className="cp-stage" aria-hidden="true" key={page} data-dir={direction}>
          <div className="cp-shadow" />
          <svg className="cp-scene" viewBox="0 0 400 300">
            <defs>
              <linearGradient id={"cp" + uid + "foil"}>
                {[
                  "#596169",
                  "#d3d4cc",
                  "#fff",
                  "#b6b8b5",
                  "#f7f8fe",
                  "#999693",
                  "#58595a",
                  "#f0e9e4",
                  "#a8a099",
                ].map((s, i) => (
                  <stop key={i} offset={i / 8} stopColor={s} />
                ))}
              </linearGradient>
              <linearGradient id={"cp" + uid + "shade"}>
                {[
                  [0, "#210608", 0.22],
                  [0.08, "#480f08", 0],
                  [0.19, "white", 0.33],
                  [0.27, "white", 0.08],
                  [0.41, "#fff", 0],
                  [0.67, "#43100b", 0],
                  [0.89, "#2e0913", 0.35],
                  [0.96, "#80140d", 0.22],
                  [1, "white", 0.18],
                ].map(([o, c, a], i) => (
                  <stop key={i} offset={o} stopColor={String(c)} stopOpacity={a} />
                ))}
              </linearGradient>
              <linearGradient id={"cp" + uid + "lid"} x2="0" y2="1">
                <stop stopColor="#200806" stopOpacity=".45" />
                <stop offset=".033" stopColor="white" stopOpacity=".4" />
                <stop offset=".057" stopColor="#ffdba4" stopOpacity=".01" />
                <stop offset=".93" stopColor="#38191d" stopOpacity="0" />
                <stop offset=".975" stopColor="#4a0919" stopOpacity=".27" />
                <stop offset="1" stopColor="white" stopOpacity=".38" />
              </linearGradient>
              <radialGradient id={"cp" + uid + "drop"} cx=".28" cy=".2" r=".85">
                <stop stopColor="white" stopOpacity=".9" />
                <stop offset=".24" stopColor="white" stopOpacity=".15" />
                <stop offset=".69" stopColor="#351109" stopOpacity=".16" />
                <stop offset="1" stopColor="#fff7d0" stopOpacity=".68" />
              </radialGradient>
              <path
                id={"cp" + uid + "body"}
                d="M-57 -120 Q0 -114 57 -120 C58 -107 66 -108 66 -94V104 C66 115 59 115 58 122Q0 132 -58 122C-59 115 -66 115 -66 104V-94C-66 -108 -58 -107 -57 -120Z"
              />
              <clipPath id={"cp" + uid + "clip"}>
                <use href={"#cp" + uid + "body"} />
              </clipPath>
              <g id={"cp" + uid + "slice"}>
                <circle r="53" cy="6" fill={f.can} />
                <circle r="53" fill={f.fruit} />
                <circle r="48" fill="#fff5c6" />
                {Array.from({ length: 10 }, (_, i) => (
                  <g key={i} transform={"rotate(" + i * 36 + ")"}>
                    <path
                      d="M0-5 Q-3 -5 -12 -40 Q-12 -44 -1 -45 Q13 -45 12 -39 Q3 -5 0 -5Z"
                      fill={i % 2 ? f.pulp : f.fruit}
                    />
                    <path
                      d="M-8-39l4 15 M-5-42L-1-27 M1-41L1-32 M8-38L3-21 M-1-22L-1-12"
                      stroke="#fff3ae"
                      opacity=".51"
                      strokeLinecap="round"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M-5-50h2 m4 0h1"
                      stroke="#fff"
                      opacity=".6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </g>
              <g id={"cp" + uid + "leaf"}>
                <path d="M0 0Q2-51 69-37Q47 10 0 0" fill="#185e31" />
                <path d="M0 0Q32-30 69-37Q47 10 0 0" fill="#43953f" />
                <path d="M2 -2L54 -31" stroke="#e9f568" strokeWidth="1.6" />
              </g>
            </defs>
            {[
              [83, 79, 9],
              [61, 105, 3],
              [107, 62, 6],
              [119, 225, 4],
              [92, 213, 10],
              [83, 240, 4],
              [326, 197, 5],
              [307, 210, 11],
              [294, 235, 4],
              [300, 178, 4],
              [302, 42, 6],
              [320, 57, 3],
            ].map(([x, y, r], i) => (
              <g key={i} transform={"translate(" + x + " " + y + ")"}>
                <circle
                  r={r}
                  className="cp-fizz"
                  style={{ animationDelay: i * 0.02 + "s" }}
                  fill={paint("drop")}
                  stroke="#fff"
                  strokeOpacity=".63"
                />
              </g>
            ))}
            <g transform="translate(286 93) rotate(41) scale(.94 .69)">
              <g className="cp-zing">
                <use href={"#cp" + uid + "slice"} />
              </g>
            </g>
            <g transform="translate(268 69) rotate(-39) scale(.77)">
              <use href={"#cp" + uid + "leaf"} />
            </g>
            <g transform="translate(200 146) rotate(-13)">
              <g className="cp-bottle">
                <ellipse cy="-122" rx="58" ry="6.5" fill={paint("foil")} stroke="#887d6b" strokeWidth=".6" />
                <ellipse cy="-122" rx="53" ry="4.5" fill="#746c63" />
                <ellipse cy="-122" rx="50" ry="3.5" fill={paint("foil")} />
                <ellipse cy="-122" rx="14" ry="2.1" fill="#646155" />
                <use href={"#cp" + uid + "body"} fill={f.can} />
                <g clipPath={paint("clip")}>
                  <path d="M-72 39 Q-5 16 28 32 T77 56L77 129H-72Z" fill={f.fruit} />
                  <path d="M-72 24 Q-12 44 16 23T70 19" fill="none" stroke={f.text} strokeWidth="3" />
                  <g transform="translate(1 54) rotate(10) scale(.71)">
                    <use href={"#cp" + uid + "slice"} />
                  </g>
                  <g transform="translate(2 27) rotate(15) scale(.75)">
                    <use href={"#cp" + uid + "leaf"} />
                  </g>
                  <g transform="translate(-2 27) rotate(-25) scale(-.64 .62)">
                    <use href={"#cp" + uid + "leaf"} />
                  </g>
                  <g
                    style={{ fontFamily: "Inter,sans-serif", fontWeight: 850 }}
                    textAnchor="middle"
                    fill={f.text}
                  >
                    <text y="-87" fontSize="8.5" letterSpacing="2">
                      SPARKLING
                    </text>
                    <text
                      x="-2"
                      y="-40"
                      fontSize="55"
                      letterSpacing="-4"
                      style={{ fontFamily: "Fraunces, Georgia,serif", fontWeight: 900, fontStyle: "italic" }}
                      textLength="118"
                      lengthAdjust="spacingAndGlyphs"
                      transform="rotate(-7)"
                    >
                      Citrus
                    </text>
                    <text
                      x="-3"
                      y="9"
                      style={{ fontFamily: "Fraunces, Georgia,serif", fontWeight: 900, fontStyle: "italic" }}
                      fontSize="70"
                      letterSpacing="-5"
                      textLength="116"
                      lengthAdjust="spacingAndGlyphs"
                      transform="rotate(-7)"
                    >
                      Pop
                    </text>
                    <rect x="-55" y="92" width="110" height="19" rx="9.5" fill={f.ink} />
                    <text y="105" fill="#fff8da" fontSize="8.9" letterSpacing=".65">
                      {f.print}
                    </text>
                  </g>
                  <use href={"#cp" + uid + "body"} fill={paint("shade")} />
                  <use href={"#cp" + uid + "body"} fill={paint("lid")} />
                  {Array.from({ length: 54 }, (_, i) => (
                    <circle
                      key={i}
                      cx={i % 2 === 0 ? -65 + ((i * 13) % 30) : 63 - ((i * 17) % 34)}
                      cy={-104 + ((i * i * 7 + 15 * i) % 216)}
                      r={0.78 + ((i * 17) % 31) / 13}
                      fill={paint("drop")}
                      opacity=".86"
                    />
                  ))}
                </g>
                <path
                  d="M-58 121Q0 131 58 121L56 127Q0 136 -56 127Z M-58-123Q0-115 58-123L58-117Q0-109 -58-117Z"
                  fill={paint("foil")}
                />
              </g>
            </g>
            <g transform="translate(116 247) rotate(-25) scale(.87 .55)">
              <g className="cp-zing">
                <use href={"#cp" + uid + "slice"} />
              </g>
            </g>
            <g transform="translate(135 243) rotate(-43) scale(-.81 .76)">
              <use href={"#cp" + uid + "leaf"} />
            </g>
          </svg>
        </div>
        <button className="cp-arrow cp-back" type="button" aria-label="Vị trước" onClick={() => change(-1)}>
          <ArrowLeft />
        </button>
        <button className="cp-arrow cp-next" type="button" aria-label="Vị tiếp theo" onClick={() => change(1)}>
          <ArrowRight />
        </button>
        <div className="cp-row" aria-live="polite">
          <strong>Soda <span>{f.name.toLocaleLowerCase("vi")}</span></strong>
          <span className="cp-pages" aria-hidden="true">
            {flavors.map((item, n) => (
              <i key={item.print} data-active={n === index} />
            ))}
          </span>
        </div>
        <button className="cp-buy" type="button" onClick={buy} style={{ backgroundColor: f.ink }}>
          38.000 ₫
          <span key={added} aria-live="polite" className={added ? "cp-ok" : ""}>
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
      <style>{`
.fg-citruspop{
 position:relative;width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;overflow:hidden;isolation:isolate;
 font:600 16px/1 var(--fg-sans,Inter,system-ui,sans-serif);transition:background-color calc(.32s / var(--fg-rate,1));
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 }
.fg-citruspop *{box-sizing:border-box}
.fg-citruspop .cp-brand,.fg-citruspop .cp-row,.fg-citruspop .cp-buy{position:absolute;left:6%;width:88%;display:flex;align-items:center}
.fg-citruspop .cp-brand{top:4%;font-weight:850;font-size:5.6cqw;letter-spacing:-.29cqw;gap:1.5cqw}
.fg-citruspop .cp-brand svg{width:6.1cqw}
.fg-citruspop .cp-brand small{margin-left:auto;font:600 3.4cqw/1 var(--fg-mono,Jet,monospace);letter-spacing:.12cqw}
.fg-citruspop .cp-sky{position:absolute;inset:-7% -17% 8%;z-index:-1}
.fg-citruspop .cp-stage{position:absolute;inset:10% 0 auto;height:60%}
.fg-citruspop .cp-shadow{position:absolute;bottom:0;left:15%;width:74%;height:12%;background:radial-gradient(ellipse closest-side,#49140d47,transparent);transform:rotate(-3deg)}
.fg-citruspop .cp-scene{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fg-citruspop .cp-row{top:71.7%;justify-content:space-between}
.fg-citruspop strong{font:740 7.1cqw/1.2 var(--fg-sans,Inter,system-ui,sans-serif);letter-spacing:-.38cqw}
.fg-citruspop .cp-pages{display:flex;gap:1cqw}
.fg-citruspop .cp-pages i{border-radius:5cqw;background:currentColor;opacity:.32;height:1.9cqw;width:1.9cqw;transition:width calc(.22s / var(--fg-rate,1))}
.fg-citruspop .cp-pages [data-active=true]{opacity:1;width:5.3cqw}
.fg-citruspop button{padding:0;border:0;background:transparent;cursor:pointer;color:inherit;font:inherit;transition:transform calc(.16s / var(--fg-rate,1))}
.fg-citruspop button:focus-visible{outline:.65cqw solid #1422ab;outline-offset:.7cqw}
.fg-citruspop button:active{transform:scale(.94)}
.fg-citruspop .cp-arrow{position:absolute;top:34%;width:13.5cqw;aspect-ratio:1;border-radius:50%;border:.42cqw solid;display:grid;place-items:center}
.fg-citruspop .cp-arrow:hover{background:#fff5}
.fg-citruspop .cp-back{left:5%}
.fg-citruspop .cp-next{right:5%}
.fg-citruspop .cp-arrow svg{width:6.7cqw;height:6.7cqw;stroke-width:2.2}
.fg-citruspop .cp-buy{bottom:4%;height:13%;border-radius:15cqw;color:#fffbea;padding:0 6cqw;justify-content:space-between;font-weight:700;font-size:4.45cqw;letter-spacing:-.16cqw}
.fg-citruspop .cp-buy span{display:flex;align-items:center;gap:2.2cqw;font-size:4.2cqw}
.fg-citruspop .cp-buy svg{width:5.4cqw;height:5.4cqw}
.fg-citruspop .cp-ok{animation:fgCpOk calc(.32s / var(--fg-rate,1)) ease}
.fg-citruspop [data-dir="-1"]{--side:-1}
.fg-citruspop [data-dir="1"]{--side:1}
.fg-citruspop [data-dir]:not([data-dir="0"]) .cp-bottle{animation:fgCpRoll calc(.6s / var(--fg-rate,1)) cubic-bezier(.19,.7,.15,1)}
.fg-citruspop [data-dir]:not([data-dir="0"]) .cp-zing{animation:fgCpZing calc(.59s / var(--fg-rate,1)) cubic-bezier(.18,.71,.28,1.19)}
.fg-citruspop [data-dir]:not([data-dir="0"]) .cp-fizz{animation:fgCpFizz calc(.49s / var(--fg-rate,1)) ease-out backwards}
@container product (aspect-ratio > 1) {
  .fg-citruspop .cp-sky{inset:-20% 35% -20% -14%}
  .fg-citruspop .cp-stage{inset:6% 47% 6% -1%;height:auto}
  .fg-citruspop .cp-shadow{bottom:max(0%,calc(44cqh - 20.25cqw))}
  .fg-citruspop .cp-brand,.fg-citruspop .cp-row,.fg-citruspop .cp-buy{left:55%;width:40%}
  .fg-citruspop .cp-brand{top:8%;font-size:min(3.8cqw,7cqh);letter-spacing:-.05em;gap:1cqw}
  .fg-citruspop .cp-brand svg{width:1.2em}
  .fg-citruspop .cp-brand small{font-size:min(2.35cqw,4.3cqh)}
  .fg-citruspop .cp-row{top:26%;pointer-events:none}
  .fg-citruspop strong{font-size:min(6.6cqw,12cqh);line-height:1.03;letter-spacing:-.065em}
  .fg-citruspop strong span{display:block}
  .fg-citruspop .cp-pages{position:absolute;left:50%;top:39cqh;translate:-50% -50%}
  .fg-citruspop .cp-pages i{width:1.2cqw;height:1.2cqw}
  .fg-citruspop .cp-pages [data-active=true]{width:3.3cqw}
  .fg-citruspop .cp-arrow{top:65%;translate:0 -50%;width:min(11cqw,16cqh);border-width:.6cqh}
  .fg-citruspop .cp-back{left:55%}
  .fg-citruspop .cp-arrow svg{width:52%;height:52%}
  .fg-citruspop .cp-buy{bottom:6%;height:15%;font-size:2.7cqw;padding-inline:2.5cqw;letter-spacing:-.035em}
  .fg-citruspop .cp-buy span{gap:1cqw;font-size:2.65cqw}
  .fg-citruspop .cp-buy svg{width:1.25em;height:1.25em}
}
@keyframes fgCpRoll{0%{opacity:.15;transform:translate(calc(119px * var(--side)),20px) rotate(calc(57deg * var(--side))) scale(.7)}55%{opacity:1;transform:translate(calc(-10px * var(--side)),-9px) rotate(calc(-8deg * var(--side))) scale(1.03)}}
@keyframes fgCpZing{0%{opacity:0;transform:scale(.2) rotate(-140deg)}}
@keyframes fgCpFizz{0%{opacity:0;transform:translateY(60px)}}
@keyframes fgCpOk{0%{opacity:.2;transform:translateY(2cqw)}55%{transform:translateY(-.9cqw)}}
@media(prefers-reduced-motion:reduce){.fg-citruspop,.fg-citruspop *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
