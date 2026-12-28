import { useState } from "react"
import { ShoppingBag, PackageCheck, RotateCcw } from "lucide-react"
const orders = [
  { name: "Mango", color: "#ff913e", qty: 2, price: 18 },
  { name: "Fern", color: "#c2de7f", qty: 1, price: 14 },
  { name: "Sky", color: "#8fc4ff", qty: 3, price: 12 },
]
export default function CounterClub({ glyph }: { glyph?: React.ReactNode } = {}) {
  const [packed, pack] = useState<number[]>([]),
    [pick, select] = useState(0)
  const complete = packed.length === orders.length
  const revenue = packed.reduce((n, id) => n + orders[id].price * orders[id].qty, 0)
  function fulfill() {
    if (complete) {
      pack([])
      select(0)
      return
    }
    const next = packed.concat(pick)
    pack(next)
    const i = orders.findIndex((_, id) => !next.includes(id))
    if (i >= 0) select(i)
  }
  return (
    <div className="fg-counterclub">
      <div className="db" lang="en">
        <div className="cc-stock">
          <div>
            <b>
              {glyph ?? <ShoppingBag />} Paperclub.
            </b>
            <span className="code">
              {" "}
              {42 - packed.reduce((n, i) => n + orders[i].qty, 0)} IN STOCK
            </span>
          </div>
          <div className="cc-art" key={pick + ":" + packed.length}>
            {[2, 1, 0].map((i) => (
              <div
                key={i}
                style={{ rotate: i * 10 - 9 + "deg", background: orders[(pick + i) % 3].color }}
              >
                <span className="code">NOTE / 0{((pick + i) % 3) + 1}</span>
                <strong>{orders[(pick + i) % 3].name}</strong>
                <div />
              </div>
            ))}
          </div>
          <div aria-live="polite">
            <span>Packed sales</span>
            <strong>${revenue}.00</strong>
          </div>
        </div>
        <div className="cc-list">
          <div>
            <b>Orders</b>
            <span>{packed.length} / 3 packed</span>
          </div>
          {orders.map((o, i) => (
            <button
              type="button"
              key={o.name}
              aria-pressed={i === pick}
              disabled={packed.includes(i)}
              onClick={() => select(i)}
            >
              <span style={{ background: o.color }}>
                {packed.includes(i) ? <PackageCheck /> : o.name[0]}
              </span>
              <b>
                {o.name}
                <small>
                  #{738 + i} · Qty {o.qty}
                </small>
              </b>
              <b>${o.price * o.qty}</b>
            </button>
          ))}
          <button type="button" className="cc-do" onClick={fulfill}>
            {complete ? (
              <>
                <RotateCcw /> New batch
              </>
            ) : (
              <>
                Pack #{738 + pick} <PackageCheck />
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`.fg-counterclub{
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
color:#282011;background:#fff9f0;
& .db{flex-direction:row}
& .cc-stock,& .cc-list{padding:1.05em;display:flex;flex-direction:column;justify-content:space-between;min-height:0}
& .cc-stock{width:48%;background:#f3c8e8}
& .cc-stock>div:not(.cc-art),& .cc-list>div{display:flex;align-items:center;justify-content:space-between;gap:.3em}
& .cc-stock .code{font-size:.61em}
& .cc-stock>div:last-child{font-size:.78em}
& .cc-stock strong{font:900 1.9em/1 Georgia;letter-spacing:-.05em}
& .cc-art{flex:1;display:grid;place-items:center;min-height:0;container-type:size}
& .cc-art>div{display:flex;flex-direction:column;padding:.7em .5em .4em 1em;grid-area:1/1;height:min(69cqh,85cqw);aspect-ratio:.73;box-shadow:inset .6em 0 #0001,.16em .25em 0 #fff,.23em .31em 0 #251d16,0 1em 1.8em #562f3638;border:1px solid;border-radius:.25em;transform-origin:bottom center;font-size:min(8.2cqh,9.2cqw);animation:ccSnap calc(.38s / var(--fg-rate,1)) ease-out}
& .cc-art>div>div{margin-top:auto;height:45%;background:repeating-radial-gradient(ellipse at 50% 100%,#292119 0 .13em,transparent .14em .36em);border-radius:100% 100% 0 0}
& .cc-list{flex:1}
& .cc-list>div span{font-size:.77em}
& .cc-list button{display:flex;align-items:center;gap:.65em;padding:.44em .6em;border-radius:.46em;border:1px solid transparent;font-size:.88em;text-align:left}
& .cc-list button[aria-pressed=true]:enabled{border-color:#382b16;background:#ffe9c4}
& .cc-list button span{display:grid;place-items:center;width:2.15em;height:2.15em;border-radius:.35em;font:bold 1.15em Georgia}
& .cc-list small{display:block;font-size:.78em;font-weight:500}
& .cc-list button b:last-child{margin-left:auto}
& .cc-list .cc-do{background:#241912;padding:.8em;color:white;justify-content:center;font-weight:700}
@keyframes ccSnap{from{transform:translateY(-14%) rotate(17deg)}}
@container (aspect-ratio < 1){& .db{flex-direction:column}& .cc-stock{width:100%;height:39%;flex-direction:row;align-items:center;position:relative}& .cc-art{position:absolute;inset:-4% 4% 5% 38%}& .cc-stock>div:not(.cc-art){flex-direction:column;align-items:start;position:absolute;left:1em;top:1em}& .cc-stock>div:last-child{top:auto;bottom:1em}}
}
@media(prefers-reduced-motion:reduce){.fg-counterclub *,.fg-counterclub *::before,.fg-counterclub *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
