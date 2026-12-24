import { useState, useEffect, useRef } from "react"
import { Copy, Check, Link } from "lucide-react"

export default function ClipTicket({ url }: { url?: string } = {}) {
  const [status, set] = useState("Copy link")
  const [attempt, retry] = useState(0)
  const latest = useRef(0)
  useEffect(() => {
    if (status !== "Copied") return
    const id = setTimeout(() => set("Copy link"), 2300)
    return () => clearTimeout(id)
  }, [status, attempt])
  async function copy() {
    const request = ++latest.current
    try {
      await navigator.clipboard.writeText(url ?? window.location.href)
      if (request === latest.current) {
        set("Copied")
        retry((n) => n + 1)
      }
    } catch {
      if (request === latest.current) set("Copy failed")
    }
  }
  return (
    <div className="fg-clipticket">
      <div className="scene14">
        <button type="button" onClick={copy} aria-live="polite" data-copied={status === "Copied"}>
          <span>{status === "Copied" ? <Check /> : <Link />}</span>
          <b>{status}</b>
          <small className="tag14">Nº 84</small>
        </button>
        {status === "Copy failed" && (
          <input
            readOnly
            aria-label="Select link to copy manually"
            value={url ?? window.location.href}
            onFocus={(e) => e.currentTarget.select()}
            onClick={(e) => e.currentTarget.select()}
          />
        )}
      </div>
      <style>{`
.fg-clipticket{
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

background:repeating-linear-gradient(104deg,#0000000b 0 1px,transparent 1px 3px),#ea6429;
& button{rotate:-6deg;border-radius:.6em;color:#26211b;background:#fff2be;padding:0 1.6em;height:5.8em;gap:1em;box-shadow:0 .32em #ae3914,0 1em 1.6em #8a300960}
& b{font-size:1.36em;letter-spacing:-.05em}
& small{padding:2.95em 0 2.95em 1.6em;border-left:2px dashed #87774c}
& [data-copied=true] small{animation:fgTear14 calc(.55s / var(--rate)) both}
& [data-copied=true] b{color:#b23216;outline:.11em solid;outline-offset:.23em;rotate:-7deg}

}
@keyframes fgTear14{50%{transform:translate(2em,1em) rotate(19deg)}100%{transform:translateX(.6em) rotate(7deg)}}
@media(prefers-reduced-motion:reduce){.fg-clipticket *,.fg-clipticket *::before,.fg-clipticket *::after{animation:none!important;transition:none!important}}


.fg-clipticket .scene14 input{position:absolute;top:70%;width:80%;padding:.85em;background:#fff;color:#18212a;border-radius:.4em;box-shadow:0 .4em 1em #13213a40}
.fg-clipticket button:focus-visible{outline:3px solid #291809;outline-offset:.5em}
.fg-clipticket [data-copied=true] b{text-decoration:underline;text-underline-offset:.3em}
`}</style>
    </div>
  )
}
