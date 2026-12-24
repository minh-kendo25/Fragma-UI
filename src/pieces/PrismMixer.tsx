import { useState } from "react"
export default function PrismMixer() {
  const [hue, set] = useState(262)
  return (
    <div className="fg-prismmixer">
      <section style={{ "--h": hue } as React.CSSProperties}>
        <div className="lens" aria-hidden="true" />
        <aside>
          <header>PRISM　/　01</header>
          <output>{hue}°</output>
          <input
            aria-label="Glass hue"
            aria-valuetext={hue + " degrees"}
            type="range"
            max="359"
            value={hue}
            onChange={(e) => set(+e.target.value)}
          />
          <footer>
            {[30, 168, 262, 335].map((n) => (
              <button
                key={n}
                aria-label={"Hue " + n}
                aria-pressed={n === hue}
                style={{ background: "hsl(" + n + " 95% 74%)" }}
                onClick={() => set(n)}
              />
            ))}
          </footer>
        </aside>
      </section>
      <style>{`
.fg-prismmixer{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:#151322;color:white;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:radial-gradient(ellipse at 29% 36%,hsl(var(--h) 93% 72%),transparent 52%),radial-gradient(ellipse at 65% 85%,hsl(calc(var(--h) + 72) 95% 67%),transparent 54%),#151322}
& .lens{width:18em;height:18em;border-radius:61% 39% 47% 53% / 46% 60% 40% 54%;background:radial-gradient(ellipse at 27% 14%,#fff 0 2%,transparent 12%),repeating-radial-gradient(ellipse at 68% 61%,transparent 0 6%,#ffffff29 7%,transparent 9%),linear-gradient(135deg,#fff5,#1114);box-shadow:inset .4em .2em .6em #ffffffe0,inset -.6em -.5em .9em #fff9,0 2em 3em #10092c55;transform:rotate(calc(var(--h) * 1deg));transition:transform .36s ease-out}
& aside{width:15em;margin-left:-4.2em;padding:1.6em;border-radius:2em;background:#15132255;backdrop-filter:blur(15px);box-shadow:inset 0 0 0 1px #fffa,inset 0 1em 2em #fff1,0 1em 3em #1113}
& header{font:600 .92em var(--fg-mono,monospace)}
& output{display:block;font-size:4.6em;letter-spacing:-.09em;line-height:1.5}
& input{margin:0;width:100%;accent-color:white}
& footer{display:flex;justify-content:space-between;margin-top:1.2em}
& button{width:2.25em;height:2.25em;border-radius:50%}
& button[aria-pressed=true],& button:hover{box-shadow:0 0 0 2px #151322,0 0 0 4px white}
}

@media(prefers-reduced-motion:reduce){.fg-prismmixer *{transition:none!important;animation:none!important}}

.fg-prismmixer output{font-variant-numeric:tabular-nums;letter-spacing:-.055em;font-size:4.15em}
.fg-prismmixer input:focus-visible{outline:2px solid white;outline-offset:3px}
`}</style>
    </div>
  )
}
