import { useState } from "react"
export default function MetroRibbon() {
  const [stop, set] = useState(2)
  const names = ["Museum", "Opera", "Market", "Harbor"]
  return (
    <div className="fg-metroribbon">
      <section>
        <header>
          <strong>M1</strong>
          <b>{names[stop]}</b>
          <output>{[3, 7, 12, 16][stop]} min</output>
        </header>
        <svg viewBox="0 0 360 148" aria-hidden="true">
          <path stroke="#fc5214" strokeWidth="10" fill="none" d="M-8 116H99 Q118 116 118 97V10" />
          <path stroke="#cdc9b8" strokeWidth="13" fill="none" d="M16 31H166L252 117H340" />
          <path
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - [16, 45, 73, 100][stop]}
            stroke="#1635c7"
            strokeWidth="13"
            fill="none"
            d="M16 31H166L252 117H340"
          />
          {[
            [16, 31],
            [72, 31],
            [177, 42],
            [252, 117],
            [340, 117],
          ].map(([x, y], i) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r={stop + 1 === i ? 12 : 7}
              fill={stop + 1 === i ? "#fc5214" : "#fff7df"}
              stroke="#101d3a"
              strokeWidth="4"
            />
          ))}
        </svg>
        <footer>
          {names.map((n, i) => (
            <button key={n} aria-pressed={stop === i} onClick={() => set(i)}>
              {n}
            </button>
          ))}
        </footer>
      </section>
      <style>{`
.fg-metroribbon{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:#fff7df;color:#101d3a;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{width:33em}
& header,& footer{display:flex;align-items:center;gap:1em}
& strong{background:#1635c7;color:white;padding:.44em;border-radius:.35em;font-size:1.6em}
& b{font-size:2.6em;letter-spacing:-.065em}
& output{margin-left:auto;font-weight:700}
& svg{width:100%;margin:1em 0;background:radial-gradient(#101d3a22 1px,transparent 1px) 0 0/1em 1em}
& path{transition:stroke-dashoffset .55s cubic-bezier(.2,.7,.2,1)}
& button{flex:1;border:1px solid;border-radius:2em;padding:.8em 0;font-weight:650}
& button:hover,& button[aria-pressed=true]{background:#101d3a;color:#fff7df}
}

@media(prefers-reduced-motion:reduce){.fg-metroribbon *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
