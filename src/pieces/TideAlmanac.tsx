import { useState } from "react"
export default function TideAlmanac() {
  const [hour, set] = useState(8)
  const height = (h: number) =>
    1.7 + 1.1 * Math.sin(((h - 5) * Math.PI) / 6) + 0.24 * Math.cos((h * Math.PI) / 12)
  const y = (h: number) => 119 - height(h) * 34
  const line = Array.from({ length: 97 }, (_, i) => i * 3.75 + "," + y(i / 4).toFixed(2)).join(" ")
  return (
    <div className="fg-tidealmanac">
      <section>
        <header>
          HÒN TRE　/　TIDE TABLE <output>{String(hour).padStart(2, "0")}:00</output>
        </header>
        <b>
          {height(hour).toFixed(2)}
          <small> m</small>
        </b>
        <svg viewBox="0 0 360 130" aria-hidden="true">
          {[3, 2, 1].map((n) => (
            <polygon
              key={n}
              points={"0,130 " + line + " 360,130"}
              transform={"translate(0 " + (n - 1) * 9 + ")"}
              fill="#79f4dc22"
              stroke={n === 1 ? "#79f4dc" : "#79f4dc55"}
            />
          ))}
          <path stroke="#fff9" strokeDasharray="3 3" d={"M" + hour * 15 + " 0v130"} />
          <circle
            key={hour}
            className="ripple"
            cx={hour * 15}
            cy={y(hour)}
            r="5"
            fill="none"
            stroke="#79f4dc"
          />
          <circle cx={hour * 15} cy={y(hour)} r="5" fill="white" />
        </svg>
        <input
          aria-label="Tide hour"
          type="range"
          min="0"
          max="24"
          value={hour}
          onChange={(e) => set(+e.target.value)}
        />
        <footer>
          {[0, 6, 12, 18].map((h) => (
            <button key={h} aria-pressed={hour === h} onClick={() => set(h)}>
              {String(h).padStart(2, "0")}:00
            </button>
          ))}
        </footer>
      </section>
      <style>{`
.fg-tidealmanac{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:radial-gradient(ellipse at 85% 85%,#135675,#092552 75%);color:#d7fffa;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{width:32em}
& header,& footer{display:flex;justify-content:space-between;font:600 1em var(--fg-mono,monospace)}
& output,& small{color:#79f4dc}
& b{font:italic 4.4em/1.15 var(--fg-serif,Georgia);letter-spacing:-.07em}
& small{font-size:.5em}
& svg{display:block;width:100%;background:repeating-linear-gradient(90deg,#ffffff17 0 1px,transparent 1px 25%);overflow:visible}
& circle{filter:drop-shadow(0 0 5px #79f4dc)}
& input{width:100%;margin:.6em 0;accent-color:#79f4dc}
& button{padding:.48em .8em;border-radius:2em}
& button:hover,& button[aria-pressed=true]{color:#092552;background:#79f4dc}
}

.fg-tidealmanac .ripple {transform-box:fill-box;transform-origin:center;opacity:0;animation:TideAlmanacRing calc(510ms / var(--fg-rate,1)) ease-out}
.fg-tidealmanac button {transition:background-color calc(150ms / var(--fg-rate,1))}
@keyframes TideAlmanacRing {from{opacity:.9;scale:1}to{opacity:0;scale:3}}
@media(prefers-reduced-motion:reduce){.fg-tidealmanac *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
