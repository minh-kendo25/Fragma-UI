import { useState } from "react"
export default function VelvetCinema() {
  const [seats, set] = useState<number[]>([9, 10])
  return (
    <div className="fg-velvetcinema">
      <section>
        <header>
          <span>VELVET / 02</span>
          <span>20:45 · 2D</span>
        </header>
        <div className="screen">SCREEN</div>
        <div className="seats">
          {Array.from({ length: 24 }, (_, i) => {
            const name = "ABC"[Math.floor(i / 8)] + ((i % 8) + 1)
            return (
              <button
                key={name}
                disabled={[2, 6, 12, 13, 19].includes(i)}
                aria-label={"Seat " + name}
                aria-pressed={seats.includes(i)}
                onClick={() =>
                  set(seats.includes(i) ? seats.filter((n) => n !== i) : [...seats, i])
                }
              >
                {name}
              </button>
            )
          })}
        </div>
        <footer>
          <span>{seats.length} × $12</span>
          <output>${seats.length * 12}</output>
        </footer>
      </section>
      <style>{`
.fg-velvetcinema{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:radial-gradient(ellipse at top,#68222d,#1c1119 70%);color:#fff2da;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{width:31em}
& header,& footer{display:flex;align-items:center;justify-content:space-between;font-weight:700;letter-spacing:.1em}
& .screen{margin:2em auto 1em;width:91%;border-radius:50%;height:2.8em;text-align:center;padding-top:.8em;border-top:2px solid #ffb2a1;box-shadow:0 -1em 2em #ff57494d;font-size:.8em;letter-spacing:.5em}
& .seats{display:grid;grid-template-columns:repeat(4,1fr) 1.25em repeat(4,1fr);gap:.5em}
& button{height:2.65em;background:#fff2da19;border-radius:.85em .85em .38em .38em;box-shadow:inset 0 -.25em #0004;transition:translate .2s,background .2s}
& button:nth-child(8n+5){grid-column:6}
& button:disabled{opacity:.36;cursor:not-allowed;text-decoration:line-through}
& button:enabled:hover{translate:0 -.17em}
& button[aria-pressed=true]{background:#ff5749;color:#190d15;font-weight:800;translate:0 -.2em}
& footer{border-top:1px dashed #fff4;margin-top:1.3em;padding-top:.7em}
& output{font-size:1.65em}
}

@media(prefers-reduced-motion:reduce){.fg-velvetcinema *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
