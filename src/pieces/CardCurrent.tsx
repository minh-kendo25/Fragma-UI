import { useState, useRef } from "react"
import { ArrowLeft, ArrowRight, Nfc, Microchip } from "lucide-react"
const wallet = [
  {
    name: "Personal",
    end: "0824",
    balance: "3,240.80",
    color: "#cbacff",
    line: "L19 24 38 37 69 19 94 29 116 21 128 30 165 11 181 16 210 6",
    items: [
      ["Metro", "−$3.20"],
      ["Coffee lab", "−$5.00"],
      ["Refund", "+$32.00"],
    ],
  },
  {
    name: "Travel",
    end: "3046",
    balance: "865.10",
    color: "#ff9f82",
    line: "L26 11 44 8 67 10 99 28 114 11 149 38 188 44 210 31",
    items: [
      ["Rail", "−$90.00"],
      ["Hostel", "−$120.00"],
      ["Transfer", "+$500.00"],
    ],
  },
  {
    name: "Studio",
    end: "8821",
    balance: "6,472.50",
    color: "#99efca",
    line: "L22 42 50 46 74 14 96 18 130 35 164 41 177 8 210 11",
    items: [
      ["Printing", "−$64.50"],
      ["Invoice 27", "+$820.00"],
      ["Rent", "−$465.00"],
    ],
  },
]
export default function CardCurrent() {
  const [index, select] = useState(0),
    start = useRef<number | null>(null)
  const change = (d: number) => select((i) => (i + d + wallet.length) % wallet.length)
  const card = wallet[index]
  return (
    <div className="fg-cardcurrent">
      <div className="db" lang="en">
        <div className="cw-stage">
          <div className="cw-top">
            <b>Current.</b>
            <span className="code">0{index + 1} / 03</span>
          </div>
          <div
            className="cw-stack"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              start.current = e.clientX
            }}
            onPointerUp={(e) => {
              if (start.current !== null && Math.abs(e.clientX - start.current) > 26)
                change(e.clientX < start.current ? 1 : -1)
              start.current = null
            }}
            onPointerCancel={() => (start.current = null)}
          >
            {[2, 1, 0].map((n) => {
              const item = wallet[(index + n) % 3]
              return (
                <div
                  key={item.name}
                  className="cw-card"
                  style={{
                    backgroundColor: item.color,
                    transform:
                      "translate(" +
                      n * 2 +
                      "%," +
                      (4 - n * 8) +
                      "%) rotate(" +
                      (-6 + n * 9) +
                      "deg)",
                  }}
                  aria-hidden={n !== 0}
                >
                  <div>
                    <b>{item.name}</b>
                    <Nfc />
                  </div>
                  <Microchip />
                  <span className="code">•••• •••• {item.end}</span>
                </div>
              )
            })}
          </div>
          <div className="cw-nav">
            <button type="button" aria-label="Previous card" onClick={() => change(-1)}>
              <ArrowLeft />
            </button>{" "}
            Switch card{" "}
            <button type="button" aria-label="Next card" onClick={() => change(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="cw-info" key={index} aria-live="polite">
          <span>{card.name} balance</span>
          <b>${card.balance}</b>
          <svg
            viewBox="0 0 210 55"
            preserveAspectRatio="none"
            role="img"
            aria-label="Weekly balance"
          >
            <path d={"M0 46 " + card.line + " L210 55 H0Z"} fill={card.color} opacity=".12" />
            <path
              d={"M0 46 " + card.line}
              fill="none"
              strokeWidth="2.4"
              stroke={card.color}
              pathLength="100"
            />
          </svg>
          <b>Latest activity</b>
          {card.items.map(([name, amount]) => (
            <div key={name}>
              <span>{name}</span>
              <b>{amount}</b>
            </div>
          ))}
        </div>
      </div>
      <style>{`.fg-cardcurrent{
position:relative;width:100%;height:100%;container-type:size;contain-intrinsic-height:440px;isolation:isolate;overflow:hidden;text-align:left;font-variant-numeric:tabular-nums;
& *{box-sizing:border-box}
& .db{position:relative;height:100%;display:flex;flex-direction:column;font:520 min(3.5cqw,6.15cqh,32px)/1.22 var(--fg-sans,Inter,Arial,sans-serif);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
& button{font:inherit;letter-spacing:inherit;border:0;padding:0;background:none;color:inherit;cursor:pointer;touch-action:manipulation}
& button:disabled{opacity:.45;cursor:default}
& button:active:enabled{scale:.97}
& :focus-visible{outline:2px solid currentColor;outline-offset:-2px;box-shadow:0 0 0 2px #808080}
& .lucide{width:1.15em;height:1.15em;flex:none;vertical-align:middle}
& .code{font:600 .76em/1.35 var(--fg-mono,ui-monospace,monospace);letter-spacing:.04em}
@container (aspect-ratio < 1){& .db{font-size:min(4cqw,3.72cqh,27px)}}
background:#181823;color:#fffcf6;
& .db{flex-direction:row}
& .cw-stage,& .cw-info{display:flex;flex-direction:column;justify-content:space-between;min-height:0;padding:1.05em 1.25em;gap:.6em;width:50%}
& .cw-stage{background:radial-gradient(ellipse at center,#443566,#242233 70%)}
& .cw-top,& .cw-nav,& .cw-info div,& .cw-card div{display:flex;justify-content:space-between;align-items:center}
& .cw-stack{display:grid;place-items:center;flex:1;min-height:0;touch-action:pan-y;cursor:grab;container-type:size;user-select:none}
& .cw-card{grid-area:1/1;position:relative;width:min(89cqw,108cqh);aspect-ratio:1.62;box-shadow:0 .4em 1.4em #1d14357a,inset 0 0 0 1px #ffffff6b;border-radius:.9em;display:flex;flex-direction:column;justify-content:space-between;padding:1em;color:#1b1925;background-image:repeating-radial-gradient(ellipse at 90% 80%,#fff7 0 1px,transparent 1.2px .34em),linear-gradient(125deg,#fff4,transparent 45%,#0002);font-size:min(8cqw,10cqh);transition:transform calc(.48s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.8,.3,1.15))}
& .cw-card .code{white-space:nowrap;font-size:.8em}& .cw-card:last-child{animation:cwPull calc(.43s / var(--fg-rate,1))}
& .cw-nav{font-size:.86em}
& .cw-nav button{border-radius:50%;background:#fff2;width:2.55em;height:2.55em}
& .cw-info>span{color:#bfbed0;font-size:.85em}
& .cw-info>b:first-of-type{font-size:2.08em;letter-spacing:-.06em;line-height:1}
& .cw-info svg{width:100%;flex:1;min-height:0}
& .cw-info svg path+path{stroke-dasharray:100;animation:cwTrace calc(.7s / var(--fg-rate,1))}
& .cw-info div{font-size:.81em;border-top:1px solid #fff2;padding-top:.5em}
@keyframes cwTrace{from{stroke-dashoffset:100}}
@keyframes cwPull{from{translate:-30% 15%;opacity:.45}}
@container (aspect-ratio < 1){& .db{flex-direction:column}& .cw-stage,& .cw-info{width:100%;height:50%;padding:.8em 1.2em}& .cw-info{gap:.35em}}
}
@media(prefers-reduced-motion:reduce){.fg-cardcurrent *,.fg-cardcurrent *::before,.fg-cardcurrent *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
