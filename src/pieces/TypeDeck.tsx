import { useEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"
import { Check, Plus, ArrowUpRight } from "lucide-react"

const finishes = [
  {
    name: "Việt quất",
    floor: "#b6b9fe",
    shell: "#6b5fe6",
    cap: "#fff9ed",
    mod: "#a092f4",
    accent: "#fe7e49",
    space: "#ffe76b",
  },
  {
    name: "Bạc hà",
    floor: "#aff1c4",
    shell: "#318a78",
    cap: "#fff9e7",
    mod: "#6fd8b1",
    accent: "#facf42",
    space: "#a6ef75",
  },
  {
    name: "Đào",
    floor: "#ffc9b7",
    shell: "#db5f60",
    cap: "#ffefe2",
    mod: "#ff9f9c",
    accent: "#93ddfb",
    space: "#ffdc6e",
  },
]
const rows = [
  ["esc 1 2 3 4 5 6 7 8 9 0 - = ⌫ del", { 0: 1, 13: 2 }],
  ["tab Q W E R T Y U I O P [ ] \\ home", { 0: 1.5, 13: 1.5 }],
  ["caps A S D F G H J K L ; ' enter pg↑", { 0: 1.75, 12: 2.25 }],
  ["shift Z X C V B N M , . / shift ↑ pg↓", { 0: 2.25, 11: 1.75 }],
  ["ctrl ⌘ alt space alt fn ctrl ← ↓ →", { 0: 1.25, 1: 1.25, 2: 1.25, 3: 6.25 }],
] as const
const board = rows.map(([line, units], y) => {
  let x = 0
  const labels = line.split(" ")
  return labels.map((label, k) => {
    const width = (units as Record<number, number>)[k] ?? 1
    const color =
      label === "esc" || label === "enter"
        ? "accent"
        : label === "space"
          ? "space"
          : width > 1 || k === labels.length - 1 || y === 4 || label === "↑"
            ? "mod"
            : "cap"
    x += width
    return { label, width, color, x: x - width / 2, y }
  })
})
const aliases: Record<string, string> = {
  Backspace: "⌫",
  ArrowUp: "↑",
  ArrowRight: "→",
  ArrowLeft: "←",
  ArrowDown: "↓",
}

export default function TypeDeck({
  onAdd,
}: { onAdd?: (name: string, variant: string, price: number) => void } = {}) {
  const [index, pick] = useState(0)
  const [added, note] = useState(false)
  const [pressed, show] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const plate = useRef<HTMLButtonElement>(null)
  const finish = finishes[index]
  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(reset.current)
    },
    [],
  )
  function wave(start: number, paint = false) {
    const el = plate.current
    if (!el) return
    const keys = el.querySelectorAll<HTMLElement>(".td-cap")
    const key = keys[start] || keys[0]
    const x = Number(key.dataset.x)
    const y = Number(key.dataset.y)
    const flat = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!paint) {
      show(key.dataset.label || "")
      clearTimeout(reset.current)
      reset.current = setTimeout(() => show(""), 1250)
    }
    keys.forEach((tile, i) => {
      tile.getAnimations().forEach((anim) => anim.cancel())
      if (flat) return
      const distance = Math.hypot(Number(tile.dataset.x) - x, Number(tile.dataset.y) - y)
      const hit = i === start
      if (distance > 4.8 && !paint) return
      tile.animate(
        [
          { transform: "translateY(0)", filter: "brightness(1)" },
          {
            transform: paint ? "translateY(-18%)" : hit ? "translateY(14%)" : "translateY(-8%)",
            filter: paint ? "brightness(1.2)" : hit ? "brightness(.82)" : "brightness(1.18)",
            offset: 0.38,
          },
          { transform: "translateY(0)", filter: "brightness(1)" },
        ],
        { duration: paint ? 310 : 225, delay: distance * (paint ? 24 : 32), easing: "ease-out" },
      )
    })
  }
  function add() {
    onAdd?.("Miso 68", finish.name, 1490000)
    clearTimeout(timer.current)
    note(true)
    wave(61, true)
    timer.current = setTimeout(() => note(false), 1350)
  }
  return (
    <div
      className="fg-typedeck"
      style={
        {
          "--floor": finish.floor,
          "--case": finish.shell,
          "--cap": finish.cap,
          "--mod": finish.mod,
          "--space": finish.space,
          "--accent": finish.accent,
        } as CSSProperties
      }
    >
      <div className="pc-surface">
        <div className="td-paper" aria-hidden="true" />
        <div className="td-intro">
          <div>
            <strong>Miso</strong>
            <b>68</b>
          </div>
          <div className="td-stamp">
            <small>PBT</small>
            <small>65%</small>
          </div>
        </div>
        <button
          type="button"
          className="td-board"
          ref={plate}
          aria-label="Gõ thử bàn phím Miso 68"
          onKeyDown={(e) => {
            if (e.metaKey || e.altKey || e.ctrlKey || e.repeat || e.key === " ") return
            const idx = board
              .flat()
              .findIndex(
                (k) => k.label === (Object.hasOwn(aliases, e.key) ? aliases[e.key] : e.key.toUpperCase()),
              )
            if (idx >= 0) {
              e.preventDefault()
              wave(idx)
            }
          }}
          onClick={(e) => {
            const nodes = e.currentTarget.querySelectorAll(".td-cap")
            const target = (e.target as Element).closest(".td-cap")
            wave(target ? Array.prototype.indexOf.call(nodes, target) : 61)
          }}
        >
          {board.map((row, j) => (
            <span className="td-row" key={j}>
              {row.map(({ label, width, x, y, color }, k) => (
                <span
                  className="td-cap"
                  key={k}
                  data-label={label}
                  data-x={x}
                  data-y={y}
                  style={
                    {
                      width: (100 * width) / 16 + "%",
                      "--td-key": "var(--" + color + ")",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontSize: label.length > 2 ? "1.44cqw" : "2.13cqw" }}>
                    {label === "space" ? <i>✳ &nbsp; MISO LAB</i> : label}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </button>
        <div className="td-hint" aria-live="polite">
          {pressed ? (
            <b key={pressed}>{pressed.toUpperCase()}</b>
          ) : (
            <>
              <ArrowUpRight /> Gõ thử
            </>
          )}
        </div>
        <div className="td-bottom">
          <div className="td-spec">
            <span>Bàn phím cơ</span>
            <b>1.490.000 ₫</b>
          </div>
          <div role="group" aria-label="Chọn phối màu" className="td-picker">
            {finishes.map((s, j) => (
              <button
                key={s.name}
                type="button"
                title={s.name}
                aria-label={s.name}
                aria-pressed={index === j}
                onClick={() => {
                  pick(j)
                  wave(j === 1 ? 61 : j === 0 ? 0 : 14, true)
                  note(false)
                }}
              >
                <i
                  style={{
                    background:
                      "linear-gradient(120deg," + s.mod + " 36%," + s.cap + " 36% 64%," + s.accent + " 64%)",
                  }}
                />
              </button>
            ))}
            <strong aria-live="polite">{finish.name}</strong>
          </div>
          <button type="button" className="td-buy" aria-live="polite" onClick={add}>
            {added ? "Đã thêm" : "Thêm vào giỏ"}
            {added ? <Check /> : <Plus />}
          </button>
        </div>
      </div>
      <style>{`
.fg-typedeck{
 width:100%;height:auto;border-radius:var(--fg-radius,20px);box-sizing:border-box;position:relative;isolation:isolate;container-type:inline-size;overflow:hidden;
 color:#211c38;background:var(--floor);font-family:var(--fg-sans,Inter,sans-serif);transition:background .32s;
 & .pc-surface{position:relative;isolation:isolate;width:100%;container:product / size;aspect-ratio:var(--fg-product-ratio,4/5)}
 @container (min-width:600px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,1.6)}}
 @container (min-width:840px){& .pc-surface{aspect-ratio:var(--fg-product-ratio,2.2)}}
 & *{box-sizing:border-box}
 & button{color:inherit;font:inherit;border:none;appearance:none;padding:0;background:none;cursor:pointer;touch-action:manipulation}
 & button:focus-visible{outline:2px solid #211c38;outline-offset:3px}
 & .td-paper{position:absolute;inset:0;background:linear-gradient(90deg,#34365f11 1px,transparent 1px) 0 0/7cqw 7cqw,linear-gradient(#34365f11 1px,transparent 1px) 0 0/7cqw 7cqw,radial-gradient(ellipse at 21% 12%,#ffffff77,transparent 71%);z-index:-1}
 & .td-intro{position:absolute;top:5.1cqw;left:5.8cqw;right:6.3cqw;display:flex;justify-content:space-between;align-items:center}
 & .td-intro>div:first-child{display:flex;align-items:flex-start;gap:4cqw;transform:skew(-9deg);line-height:1}
 & .td-intro strong{font-size:19cqw;font-weight:860;letter-spacing:-1.6cqw}
 & .td-intro b{background:var(--space);color:#211c38;border-radius:2.3cqw;padding:.6cqw 1.35cqw;font-size:7.6cqw;margin-top:1.45cqw;letter-spacing:-.55cqw;font-weight:810}
 & .td-stamp{display:flex;gap:1.1cqw;font:600 4.5cqw/1 var(--fg-mono,Jet,monospace);border:1.5px solid;border-radius:1cqw;padding:1.25cqw 1.6cqw;transform:rotate(5deg)}
 & .td-stamp small+small{border-left:1px solid;padding-left:1.1cqw}
 & .td-board{display:flex;flex-direction:column;position:absolute;top:34.4cqw;left:4.7cqw;width:90.6cqw;padding:2.6cqw 2.3cqw 3.4cqw;transform:perspective(160cqw) rotateZ(-10deg) rotateX(16deg);background:linear-gradient(140deg,#ffffff45,transparent 65%),var(--case);border:1px solid #201a425e;border-radius:3.4cqw;box-shadow:inset 0 .4cqw .25cqw #fff7,inset 0 -.45cqw .15cqw #25143d3d,0 2cqw 0 -.2cqw color-mix(in srgb,var(--case),#150624 32%),.3cqw 2.7cqw .8cqw -.2cqw #27193b66,.5cqw 6cqw 5cqw -1cqw #26193965;transition:background-color .24s;user-select:none}
 & .td-row{display:flex;width:100%;background:#1c183ba3;border-inline:.24cqw solid #1d143d1f}
 & .td-row:first-child{padding-top:.42cqw;border-radius:1.3cqw 1.3cqw 0 0}
 & .td-row:last-child{padding-bottom:1cqw;border-radius:0 0 1.3cqw 1.3cqw}
 & .td-cap{position:relative;padding:.17cqw .18cqw .64cqw;display:block;height:5.72cqw}
 & .td-cap>span{display:flex;align-items:center;justify-content:center;border-radius:.9cqw;height:100%;width:100%;background:linear-gradient(153deg,#fff5 0%,transparent 45%,#15112a19),var(--td-key);color:#281e3e;font-family:var(--fg-mono,Jet,monospace);font-weight:700;line-height:1;letter-spacing:-.07cqw;box-shadow:inset .13cqw .18cqw .15cqw #fffc,inset -.2cqw -.3cqw .21cqw #34153124,0 .64cqw .06cqw color-mix(in srgb,var(--td-key),#130729 35%),.12cqw .91cqw .35cqw #15092cf0;transition:background-color .22s,transform .1s}
 & .td-cap i{font-style:normal;font-size:1.9cqw;letter-spacing:.12cqw}
 & .td-cap:active>span{transform:translateY(12%)}
 & .td-hint{position:absolute;right:7cqw;top:70.6cqw;display:flex;align-items:center;gap:.9cqw;font-weight:600;font-size:3.6cqw;letter-spacing:-.11cqw}
 & .td-hint svg{width:4.5cqw;height:4.5cqw;transform:rotate(-72deg)}
 & .td-hint b{font:700 3.55cqw/1 var(--fg-mono,Jet,monospace);background:#211c38;color:var(--floor);padding:.74cqw 1.65cqw;border-radius:1cqw;animation:td-hit calc(.24s / var(--fg-rate,1)) ease-out}
 & .td-bottom{position:absolute;left:6cqw;right:6cqw;bottom:5.2cqw}
 & .td-spec{display:flex;align-items:baseline;justify-content:space-between;border-bottom:1.5px solid #231e39;padding-bottom:2.1cqw;letter-spacing:-.27cqw}
 & .td-spec span{font-size:5.3cqw;font-weight:620}
 & .td-spec b{font-size:6.35cqw;font-weight:790;letter-spacing:-.35cqw}
 & .td-picker{display:flex;align-items:center;gap:1cqw;margin:1.45cqw 0 2cqw -1cqw}
 & .td-picker button{width:11.6cqw;height:12.2cqw;display:grid;place-items:center;border-radius:2.5cqw}
 & .td-picker i{display:block;width:8.9cqw;height:8.9cqw;border-radius:2.1cqw;box-shadow:inset 0 0 0 1px #0002}
 & .td-picker [aria-pressed=true] i{outline:2px solid #211c38;outline-offset:.6cqw}
 & .td-picker strong{font-size:4.15cqw;letter-spacing:-.14cqw;margin-left:auto}
 & .td-buy{color:#fff;background:#211c38;box-shadow:0 .94cqw 0 #594e7b;border-radius:3.2cqw;display:flex;width:100%;height:13cqw;align-items:center;justify-content:space-between;padding-inline:5cqw 4cqw;font-size:4.6cqw;font-weight:660;letter-spacing:-.18cqw;transition:transform .12s,box-shadow .12s}
 & .td-buy svg{height:6.6cqw;width:6.6cqw;animation:td-hit .32s ease-out}
 & .td-buy:active{transform:translateY(.75cqw);box-shadow:0 .2cqw 0 #594e7b}
 @container product (aspect-ratio > 1) {
   & .td-intro{position:static}
   & .td-intro>div:first-child{position:absolute;left:58%;top:7%;gap:1.8cqw}
   & .td-intro strong{font-size:min(11.6cqw,21cqh);letter-spacing:-.075em}
   & .td-intro b{font-size:min(4.3cqw,8cqh);letter-spacing:-.06em;padding:.1em .22em;border-radius:.3em;margin-top:1cqh}
   & .td-stamp{position:absolute;top:8%;left:5%;font-size:min(3.2cqw,5.4cqh);padding:.22em .42em;transform:rotate(-5deg)}
   & .td-board{container-type:inline-size;left:3.5%;top:52%;translate:0 -50%;width:51%;padding:1.5cqw 1.3cqw 1.9cqw;border-radius:2cqw;transform:perspective(110cqw) rotateZ(-13deg) rotateX(16deg);box-shadow:inset 0 .25cqw .15cqw #fff7,inset 0 -.3cqw .1cqw #25143d3d,0 1.2cqw 0 -.1cqw color-mix(in srgb,var(--case),#150624 32%),.4cqw 3.3cqw 3cqw -.6cqw #26193965}
   & .td-hint{top:auto;bottom:8%;right:47%;font-size:min(2.9cqw,5.4cqh);letter-spacing:-.03em}
   & .td-hint b{font-size:1em}
   & .td-hint svg{width:1.2em;height:1.2em}
   & .td-bottom{container-type:inline-size;inset:34% 4% 7% 58%;display:flex;flex-direction:column;justify-content:space-between}
   & .td-spec{flex-direction:column;gap:1cqw;line-height:1.1;padding-bottom:3cqw}
   & .td-spec span{font-size:7cqw}
   & .td-spec b{font-size:10cqw}
   & .td-picker button{width:17cqw;height:17cqw}
   & .td-picker i{width:12cqw;height:12cqw}
   & .td-picker strong{font-size:6.5cqw}
   & .td-buy{height:19cqw;font-size:7cqw}
   & .td-buy svg{width:9cqw;height:9cqw}
 }
}
@keyframes td-hit{from{transform:scale(.68) rotate(-12deg)}}
@media (prefers-reduced-motion:reduce){.fg-typedeck,.fg-typedeck *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
