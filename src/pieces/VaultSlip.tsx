import { useState } from "react"
import { Check, RotateCw } from "lucide-react"
export default function VaultSlip() {
  const [done, set] = useState(false)
  const [files, show] = useState(false)
  return (
    <div className="fg-vaultslip">
      <div className="sample-body">
        <section>
          <div data-top="" className="spread">
            Camera backup
            <i />
          </div>
          <aside key={String(done)}>
            <b className="spread">
              ROLL 08 <span>{done ? "3/3" : "2/3"}</span>
            </b>
            {(files
              ? ["IMG_741.jpg", "IMG_742.jpg", "IMG_743.jpg"]
              : ["Photos", "Size", "Pending"]
            ).map((s, i) => (
              <div className="spread" key={s}>
                {s}
                <span>
                  {files
                    ? i === 2 && !done
                      ? "Retry"
                      : "OK"
                    : [done ? "3" : "2", done ? "4.3 MB" : "3.1 MB", done ? "0" : "1"][i]}
                </span>
              </div>
            ))}
            <strong aria-live="polite">{done ? "SAVED" : "1 MISSED"}</strong>
          </aside>
          <div data-foot="" className="spread">
            <button onClick={() => show(!files)}>{files ? "Summary" : "Files"}</button>
            <button onClick={() => set(!done)}>
              {done ? (
                <>
                  <Check />
                  Reset
                </>
              ) : (
                <>
                  <RotateCw />
                  Retry
                </>
              )}
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-vaultslip{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#261b17;color:#322720;--tone:var(--fg-accent,#bc3f29);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{width:16em}& [data-top]{color:white;background:linear-gradient(#6a5248,#35251c);border:1px solid #ffffff50;padding:.5em 1em 1em;border-radius:.9em}& i{background:#6ffabc;box-shadow:0 0 .6em #6ffabc;width:.55em;height:.55em;border-radius:50%}& aside{margin:-.72em .75em .65em;padding:.8em 1.15em 1.15em;font:.94em/1.42 monospace;background:linear-gradient(#c6bcac,#fffaf0 12%);mask:linear-gradient(#000 0 0) top/100% calc(100% - .46em) no-repeat,conic-gradient(from -45deg at bottom,black 90deg,transparent 0) bottom/1em .5em repeat-x;animation:VaultSlipIn .5s ease-out}& b{border-bottom:1px dashed;padding-bottom:.35em;margin-bottom:.3em}& strong{display:block;width:max-content;margin:.4em 0 0 auto;transform:rotate(-6deg);border:.16em double;padding:.05em .45em;color:var(--tone);animation:VaultSlipStamp .24s .32s both}& button{background:#ffffff21;color:white;flex:1;border-radius:2em}& button:last-child{background:var(--tone)}
}
@keyframes VaultSlipIn{from{clip-path:inset(0 0 96%)}to{clip-path:inset(0)}}@keyframes VaultSlipStamp{from{opacity:0;transform:rotate(-15deg) scale(1.5)}}
@media(prefers-reduced-motion:reduce){.fg-vaultslip *,.fg-vaultslip *::before,.fg-vaultslip *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
