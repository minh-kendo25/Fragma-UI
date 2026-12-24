import { useState } from "react"
import { KeyRound, ShieldCheck } from "lucide-react"

export default function KeyReset() {
  const [a, first] = useState("demo123")
  const [b, second] = useState("")
  const [status, set] = useState("")
  const done = status === "Match confirmed"
  return (
    <div className="fg-keyreset">
      <div className="scene14">
        <section
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.nativeEvent.isComposing &&
              e.target instanceof HTMLInputElement
            ) {
              e.preventDefault()
              e.currentTarget.querySelector("button")?.click()
            }
          }}
        >
          <div className="row14 tag14">
            <KeyRound />
            Recovery　/　{done ? "02" : "01"} of 02
          </div>
          <strong className="headline14">{done ? "Key verified" : "Verify recovery key"}</strong>
          {done ? (
            <ShieldCheck />
          ) : (
            <>
              <input
                aria-label="Sample key"
                autoComplete="off"
                value={a}
                onChange={(e) => {
                  first(e.target.value)
                  set("")
                }}
              />
              <input
                aria-label="Repeat demo text"
                aria-invalid={!!status && !done}
                autoComplete="off"
                value={b}
                placeholder="Repeat the sample"
                onChange={(e) => {
                  second(e.target.value)
                  set("")
                }}
              />
            </>
          )}
          <p role="status">{status || "Sample text only · No real passwords"}</p>
          <button
            type="button"
            onClick={() => {
              if (done) {
                second("")
                set("")
              } else set(a.trim() && a === b ? "Match confirmed" : "Try matching both fields")
            }}
          >
            {done ? "Try again" : "Check match"}
          </button>
        </section>
      </div>
      <style>{`
.fg-keyreset{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 var(--fg-mono, ui-monospace,monospace);text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}
& section{width:23.2em;padding:1.58em;border-radius:1.5em;display:grid;gap:1.05em;box-shadow:0 .8em 2em #0002}
& input{width:100%;padding:.85em 1em;background:#81839c18;border-radius:.68em;font-size:1em}
& button{font-weight:660;padding:.89em;border-radius:.85em;flex:1}
& p{margin:0;font-size:.9em}

background:radial-gradient(ellipse at bottom,#486cf2,#14204a 70%);color:#fff;
& section{background:#0b1230;border:1px solid #83abe155;gap:.72em}
& p{color:#accaff}
& button{background:#85cfff;color:#151f44}
& section>svg.lucide{width:4em;height:4em;color:#91ffc9}
}

@media(prefers-reduced-motion:reduce){.fg-keyreset *,.fg-keyreset *::before,.fg-keyreset *::after{animation:none!important;transition:none!important}}


.fg-keyreset .scene14{background:repeating-linear-gradient(90deg,#b6cef5 0 1px,transparent 1px 2.5em),#cddfff;color:#0b193d}
.fg-keyreset .scene14 section{background:#fbfcff;border-radius:.25em;border-left:.55em solid #2348b0;box-shadow:.6em .7em 0 #14204a22;gap:.65em;padding:1.3em;width:25em}
.fg-keyreset .headline14{font:600 1.86em var(--fg-serif,Georgia)}
.fg-keyreset .scene14 input:first-of-type{font:700 1.2em var(--fg-mono,monospace);letter-spacing:.12em;background:#e2ecff;border:1px dashed #4362a7;border-radius:.2em;padding:.55em}
.fg-keyreset .scene14 p,.fg-keyreset section>svg.lucide{color:#26458e}
.fg-keyreset .scene14 button{background:#183e9c;color:white;border-radius:.4em}
.fg-keyreset input[aria-invalid=true]{box-shadow:inset 0 0 0 2px #a73323}
`}</style>
    </div>
  )
}
