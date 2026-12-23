import { useState } from "react"
export default function StudioHours() {
  const [day, date] = useState(1),
    [slot, time] = useState<number | null>(0)
  const hours = ["09:00", "10:30", "14:00", "15:30"]
  return (
    <div className="fg-studiohours">
      <section>
        <header>
          Studio visits <span>JUN　2027</span>
        </header>
        <div>
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
            <button
              key={d}
              aria-pressed={day === i}
              onClick={() => {
                if (day !== i) {
                  date(i)
                  time(null)
                }
              }}
            >
              {d}
              <b>{14 + i}</b>
            </button>
          ))}
        </div>
        <nav aria-label="Appointments">
          {hours.map((h, i) => (
            <button
              key={h}
              disabled={i === (day + 1) % 4}
              aria-pressed={slot === i}
              onClick={() => time(i)}
            >
              {h}
            </button>
          ))}
        </nav>
        <output aria-live="polite">
          ●　June {14 + day}　/　{slot === null ? "Select a time" : hours[slot] + " · 45 min"}
        </output>
      </section>
      <style>{`
.fg-studiohours{position:relative;isolation:isolate;container-type:size;width:100%;height:100%;min-height:180px;display:grid;place-items:center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,"Inter Variable",system-ui,sans-serif);background:repeating-linear-gradient(120deg,#bedacc 0 2em,#b6d5c6 2em 4em);color:#155443;
& *{box-sizing:border-box}
& section{font-size:min(2.72cqw,3.85cqh,24px)}
& button{font:inherit;border:0;background:none;color:inherit;padding:0;cursor:pointer;touch-action:manipulation}
& :focus-visible{outline:2px solid currentColor;outline-offset:2px;box-shadow:0 0 0 3px #fff,0 0 0 5px #141414}

& section{width:32em;background:#fffaee;padding:1.8em;border-radius:1.6em;box-shadow:0 1.1em 2em #15544325}
& header{display:flex;align-items:center;justify-content:space-between;font:2.35em var(--fg-serif,Georgia);letter-spacing:-.05em}
& span{font:600 .42em var(--fg-mono,monospace);letter-spacing:.03em}
& div,& nav{display:flex;gap:.6em;margin:1.2em 0}
& button{flex:1;padding:.85em 0;border:1px solid #15544344;border-radius:.8em;transition:background .18s}
& b{display:block;font-size:1.9em}
& button:enabled:hover{box-shadow:inset 0 0 0 2px #155443}
& button[aria-pressed=true]{background:#155443;color:white}
& button:disabled{text-decoration:line-through;opacity:.48;cursor:not-allowed}
& nav button[aria-pressed=true]{background:#ffb25b;color:#192820}
& output{display:block;border-top:1px dashed #15544355;padding-top:1em;font-weight:650}
}

@media(prefers-reduced-motion:reduce){.fg-studiohours *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
