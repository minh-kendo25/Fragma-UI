import { useEffect, useId, useState } from "react"
import { Check, ShoppingBag } from "lucide-react"

const dials = [
  { name: "Xanh hồ", tone: "#146c71", light: "#62d7c6", dark: "#031822", price: 8790000 },
  { name: "Hổ phách", tone: "#ad642e", light: "#ffcd84", dark: "#321009", price: 8990000 },
  { name: "Thiên thanh", tone: "#324d99", light: "#a6bfff", dark: "#080f2a", price: 8990000 },
]
const steel = [
  "#3b4144",
  "#f1f0e8",
  "#777c82",
  "#d4cec5",
  "#45454b",
  "#181c1f",
  "#9c9fa1",
  "#faf7ef",
  "#575a5e",
]
const ring = ["#161819", "#888a88", "#f8f8ee", "#454546", "#0a0d13", "#b0adab", "#e9eae9", "#22272a", "#707677"]
export default function OrbitDial({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const id = useId()
  const paint = (name: string) => "url(#" + id + name + ")"
  const [index, select] = useState(0)
  const [added, confirm] = useState(0)
  const { name, tone, light, dark, price } = dials[index]
  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => confirm(0), 1300)
    return () => window.clearTimeout(timer)
  }, [added])

  function gradient(n: string, colors: string[], x2 = "100%", y2 = "0%") {
    return (
      <linearGradient id={id + n} x2={x2} y2={y2}>
        {colors.map((color, i) => (
          <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />
        ))}
      </linearGradient>
    )
  }
  return (
    <div className="fg-orbitdial">
      <div className="pc-surface">
        <svg viewBox="0 0 400 500" className="watch" aria-hidden="true">
          <defs>
            {gradient("body", steel)}
            {gradient("edge", ring, "86%", "70%")}
            {gradient("bevel", steel, "12%", "100%")}
            {gradient("link", ["#fdf9f3", "#8f9294", "#555759", "#171b20", "#46494b"], "0%", "100%")}
            {gradient("street", ["#303538", "#9ba1a5", "#636971", "#262930", "#55585e", "#1b1e20", "#555559"])}
            {gradient("sunburst", [dark, tone, light, tone, dark], "95%", "72%")}
            {gradient("glare", ["#ffffff00", "#ffffff05", "#ffffff9c", "#ffffff15", "#ffffff00"], "83%", "44%")}
            {gradient("blade", ["#f5eee1", "#ced4db", "#787879", "#efefec"])}
            <radialGradient id={id + "shade"}>
              <stop offset="0%" stopColor="#01070c" stopOpacity=".52" />
              <stop offset="63%" stopColor="#031320" stopOpacity=".07" />
              <stop offset="90%" stopColor="#111719" stopOpacity=".25" />
              <stop offset="100%" stopColor="#080910" stopOpacity=".88" />
            </radialGradient>
            <clipPath id={id + "glass"}>
              <circle r="99" />
            </clipPath>
            <g id={id + "bracelet"}>
              {Array.from({ length: 9 }, (_, i) => {
                const w = 60 - Math.min(i * 2, 9)
                return (
                  <g key={i} transform={`translate(0 ${106 + i * 30})`}>
                    <rect
                      x={-w}
                      width={2 * w}
                      height="32"
                      rx="5"
                      fill={paint("link")}
                      stroke="#0d0e12"
                      strokeWidth="1.8"
                    />
                    <rect x={-w + 2} y="1" width={2 * w - 4} height="28" rx="4" fill={paint("street")} />
                    <path
                      d={`M${-w + 3} 3V25 M${w - 3} 3V25 M${-w + 4} 1h${2 * w - 8}`}
                      fill="none"
                      stroke="#deddd5"
                      opacity=".47"
                    />
                    <rect
                      x="-25"
                      y="-12"
                      width="50"
                      height="34"
                      rx="4"
                      fill={paint("body")}
                      stroke="#161a1c"
                      strokeWidth="1.6"
                    />
                    <rect x="-23" y="-10" width="46" height="29" rx="3" fill={paint("link")} opacity=".4" />
                    <path d="M-21 -10H21M-22 17H22" stroke="#fff" opacity=".6" />
                  </g>
                )
              })}
              {[-1, 1].map((dir) => (
                <g key={dir} transform={`scale(${dir} 1)`}>
                  <path d="M48 88L45 137L67 137L88 79Z" fill={paint("edge")} stroke="#8d8b89" />
                  <path d="M48 105L49 134L61 134L72 92Z" fill={paint("link")} />
                </g>
              ))}
            </g>
          </defs>
          <g transform="translate(172 232) rotate(26)">
            <use href={"#" + id + "bracelet"} />
            <use href={"#" + id + "bracelet"} transform="rotate(180)" />
            <rect x="109" y="-15" width="25" height="30" fill={paint("bevel")} rx="5" stroke="#242528" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M119 ${-11 + i * 3}h14`} stroke="#141311" strokeWidth="1.6" />
            ))}
            <circle r="121" fill={paint("body")} stroke="#111" strokeWidth="2" />
            <circle r="118" fill={paint("edge")} stroke="#dbd6ce" strokeWidth="1.5" />
            <circle r="112" fill={paint("bevel")} stroke="#101115" strokeWidth="2.5" />
            <circle r="107" fill={paint("edge")} stroke="#dedfd7" strokeWidth="1" />
            <circle r="101" fill="#020303" stroke="#535659" strokeWidth="2" />
            <g key={index} className="face">
              <circle r="99" fill={paint("sunburst")} />
              <circle r="99" fill={paint("shade")} />
              <g clipPath={paint("glass")}>
                {Array.from({ length: 42 }, (_, i) => (
                  <path
                    key={i}
                    d={`M-105 ${-102 + 5 * i} q10 -7 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0`}
                    fill="none"
                    stroke="#060e14"
                    strokeOpacity=".27"
                    strokeWidth="1.5"
                  />
                ))}
                <rect
                  className="flash"
                  x="-80"
                  y="-160"
                  width="160"
                  height="320"
                  fill={paint("glare")}
                  opacity="0"
                />
              </g>
            </g>
            {Array.from({ length: 60 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 6})`}>
                <path
                  d={i % 5 === 0 ? "M0-96v7" : "M0-96v4"}
                  stroke="#fef8e4"
                  strokeWidth={i % 5 === 0 ? 2 : 1}
                />
                {i % 5 === 0 && (
                  <g>
                    <path d="M-4-86H4L3-66H-3Z" stroke="#121b20" fill={paint("blade")} />
                    <path d="M0-84v15" stroke="#f8f5df" strokeWidth={i === 0 ? 5 : 2.5} />
                  </g>
                )}
              </g>
            ))}
            <g textAnchor="middle" fill="#fff6e1" fontFamily="Georgia,serif">
              <path d="M0-60Q1-51 8-50Q1-49 0-41Q-1-49-8-50Q-1-51 0-60" />
              <text y="-30" letterSpacing="1.1" fontSize="11">
                ÉQUINOXE
              </text>
              <text y="25" fontFamily="Arial" fontSize="6" letterSpacing="1.2">
                AUTOMATIQUE
              </text>
              <text y="36" fontSize="8" fontStyle="italic">
                100 m
              </text>
              <rect x="45" y="-8" width="18" height="16" fill="#f7eddd" stroke="#13161a" strokeWidth="1.8" />
              <text x="54" y="4" fontFamily="Arial" fontWeight="bold" fontSize="11" fill="#1b1a1a">
                28
              </text>
            </g>
            {[-55, 60].map((rot, i) => (
              <g key={rot} transform={`rotate(${rot}) scale(1 ${i ? 1 : 0.7})`}>
                <path d="M0-80L5-61L3 9H-3L-5-61Z" fill={paint("blade")} stroke="#12171a" strokeWidth="1.3" />
                <path d="M0-65V-12" stroke="#ffffed" strokeWidth="4" />
              </g>
            ))}
            <g transform="rotate(191)">
              <path d="M0-92V25" stroke="#ffa25d" strokeWidth="1.6" />
              <circle cy="-77" r="3.1" fill="#ffbd72" />
            </g>
            <circle r="5.2" fill={paint("bevel")} stroke="#272726" />
            <circle r="2" fill="#171d21" />
            <path d="M-96-9A96 96 0 0 1 78-56Q-47-88-72 62Z" fill="white" opacity=".066" />
          </g>
        </svg>
        <div className="brand">
          Équinoxe<span>ĐỒNG HỒ CƠ　·　38 MM</span>
        </div>
        <div className="finish" role="group" aria-label="Màu mặt đồng hồ">
          {dials.map((d, i) => (
            <button
              type="button"
              aria-label={d.name}
              aria-pressed={i === index}
              title={d.name}
              key={i}
              onClick={() => {
                select(i)
                confirm(0)
              }}
            >
              <span
                style={{ background: `linear-gradient(135deg,${d.dark},${d.light} 32%,${d.tone} 57%,${d.dark})` }}
              />
            </button>
          ))}
        </div>
        <div className="dock">
          <div aria-live="polite">
            <small>{name}</small>
            <strong>{price.toLocaleString("vi-VN")} ₫</strong>
          </div>
          <button
            type="button"
            className="buy"
            data-done={!!added}
            onClick={() => {
              onAdd?.("Équinoxe", name, price)
              confirm((n) => n + 1)
            }}
          >
            <span aria-live="polite" key={added}>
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
      </div>
      <style>{`
.fg-orbitdial{
  position:relative;width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;container-type:inline-size;isolation:isolate;overflow:hidden;
  background:radial-gradient(ellipse at 29% 26%,#363e41,#171d20 49%,#06080a 95%);color:#fff9ec;font-family:var(--fg-sans,Inter,sans-serif);
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
  & .watch{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(2cqw 4cqw 3cqw #0009)}
  & .face{animation:OrbitDialFace calc(.43s / var(--fg-rate,1)) ease-out both}
  & .flash{animation:OrbitDialGlint calc(.67s / var(--fg-rate,1)) ease both}
  & .brand{position:absolute;left:6cqw;top:5cqw;font:500 9cqw/1.2 var(--fg-serif,Fraunces,Georgia,serif);letter-spacing:-.045em}
  & .brand span{display:block;font:500 2.8cqw/1.5 var(--fg-mono,Jet,monospace);letter-spacing:.06em;margin-top:1.2cqw;color:#c7c7bf}
  & button{display:grid;place-items:center;color:inherit;font:inherit;cursor:pointer;padding:0;border:0;background:none;transition:transform .15s}
  & button:focus-visible{outline:2px solid #f4d291;outline-offset:2px}
  & button:active{transform:scale(.92)}
  & .finish{position:absolute;right:3.3cqw;top:34cqw;display:grid}
  & .finish button{width:12.5cqw;aspect-ratio:1;border-radius:50%}
  & .finish span{display:block;width:7.1cqw;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 .34cqw #ebeae96b;transition:box-shadow .25s,transform .25s}
  & button[aria-pressed=true] span{box-shadow:0 0 0 .7cqw #101112,0 0 0 1.12cqw #f9f3e6;transform:scale(1.09)}
  & .dock{position:absolute;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;padding:4.6cqw 6cqw 5.5cqw;background:#0b0d0f;border-top:1px solid #fff3;box-shadow:0 -6cqw 9cqw #08090ad9}
  & .dock small{display:block;font:500 3.45cqw/1.4 var(--fg-sans,Inter,sans-serif);color:#cecac3;margin-bottom:.7cqw}
  & .dock strong{font:620 5.55cqw/1.14 var(--fg-sans,Inter,sans-serif);letter-spacing:-.038em}
  & .buy{width:42cqw;height:12.7cqw;border-radius:1.8cqw;color:#13181b;background:linear-gradient(130deg,#fffefa,#d3cfc4);font:650 3.72cqw/1 var(--fg-sans,Inter,sans-serif);letter-spacing:-.03em}
  & .buy span{display:flex;align-items:center;gap:1.9cqw}
  & .buy[data-done=true] span{animation:OrbitDialCheck calc(.37s / var(--fg-rate,1)) ease-out}
  & .buy svg{width:4.5cqw;height:4.5cqw}
  @container product (aspect-ratio > 1) {
    & .watch{inset:50% auto auto 26%;width:min(72cqw,116cqh);height:auto;translate:-43% -46.4%}
    & .brand{top:8%;left:55%;font-size:min(8.4cqw,16cqh)}
    & .brand span{font-size:min(2.2cqw,4.6cqh);margin-top:1.2cqh}
    & .finish{top:39%;left:54%;right:auto;display:flex;gap:1cqw}
    & .finish button{width:min(10.8cqw,17cqh)}
    & .finish span{width:62%;box-shadow:0 0 0 .35cqh #ebeae96b}
    & button[aria-pressed=true] span{box-shadow:0 0 0 .75cqh #101112,0 0 0 1.2cqh #f9f3e6}
    & .dock{inset:auto 5% 8% 55%;padding:3.5cqh 0 0;flex-direction:column;gap:4cqh;background:none;box-shadow:none}
    & .dock div{width:100%;display:flex;align-items:baseline;justify-content:space-between}
    & .dock small{margin:0;font-size:min(2.7cqw,5.2cqh)}
    & .dock strong{font-size:min(3.7cqw,7cqh)}
    & .buy{width:100%;height:16cqh;font-size:min(3.2cqw,5.6cqh);border-radius:2.4cqh}
    & .buy svg{width:1.2em;height:1.2em}
  }
}
@keyframes OrbitDialFace{from{opacity:.35;transform:rotate(-20deg)}to{opacity:1;transform:rotate(0deg)}}
@keyframes OrbitDialGlint{0%{transform:translateX(-200px);opacity:0}45%{opacity:.58}100%{transform:translateX(200px);opacity:0}}
@keyframes OrbitDialCheck{from{opacity:.1;transform:translateY(.6em)}to{opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.fg-orbitdial *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
