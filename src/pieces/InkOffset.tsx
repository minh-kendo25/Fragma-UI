import { useState } from "react"
export default function InkOffset() {
  const [offset, set] = useState(6)
  return (
    <div className="fg-inkoffset">
      <section>
        <header>
          ✳　RISOGRAPH <span>PRINT　/　07</span>
        </header>
        <div>
          <b aria-hidden="true" style={{ translate: offset + "% 5%" }}>
            ECHO
          </b>
          <b>ECHO</b>
        </div>
        <footer>
          <button onClick={() => set(offset === 0 ? 6 : 0)}>
            {offset === 0 ? "Offset" : "Align"}
          </button>
          <input
            aria-label="Plate offset"
            type="range"
            min="-10"
            max="10"
            value={offset}
            onChange={(e) => set(+e.target.value)}
          />
          <output>{offset}%</output>
        </footer>
      </section>
      <style>{`
.fg-inkoffset{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:radial-gradient(#b823531c .08em,transparent .1em) 0 0/.4em .4em,#ff99c0;color:#1427bd;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{width:32em}
& header,& footer{display:flex;align-items:center;justify-content:space-between;font:700 1em var(--fg-mono,monospace)}
& div{display:grid;place-items:center;margin:1.2em 0 1.8em;border-block:2px solid;padding:1.5em 0}
& b{grid-area:1/1;font:950 9.4em/1.05 var(--fg-sans,Arial);letter-spacing:-.1em;padding-right:.1em;mix-blend-mode:multiply;transform:scaleY(1.24)}
& b:first-child{color:#fc3d24;transition:translate .18s ease-out}
& button{background:#1427bd;color:white;border-radius:3em;padding:.9em 1.7em}
& button:hover{background:#13113b}
& input{width:55%;accent-color:#1427bd}
& output{width:4em;text-align:right}
}

@media(prefers-reduced-motion:reduce){.fg-inkoffset *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
