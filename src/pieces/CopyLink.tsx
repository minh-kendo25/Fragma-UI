import { useEffect, useState } from "react"
import { Link2, Check } from "lucide-react"

export default function CopyLink({ url }: { url?: string } = {}) {
  const [receipt, confirm] = useState(0)
  useEffect(() => {
    if (!receipt) return
    const timeout = window.setTimeout(() => confirm(0), 1800)
    return () => clearTimeout(timeout)
  }, [receipt])
  async function copy() {
    const target = url ?? window.location.href
    try {
      await navigator.clipboard.writeText(target)
      confirm((n) => n + 1)
    } catch {
      confirm(0)
      window.prompt("Copy this link", target)
    }
  }
  return (
    <div className="fg-copylink">
      <button onClick={copy} aria-live="polite" type="button" data-done={!!receipt}>
        <span aria-hidden="true">
          <Link2 size={20} />
          <Check size={20} />
        </span>
        {receipt ? "Copied!" : "Copy link"}
      </button>
      <style>{`
.fg-copylink {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { display:flex; gap:10px; align-items:center; justify-content:center; background:white; color:#151527; border-radius:16px; height:54px; width:154px; font-size:16px; font-weight:600; box-shadow:0 6px 0 var(--fg-accent,#cad1f1),0 10px 2px #17229d55,0 18px 25px #00136155; transition:transform calc(.16s / var(--fg-rate,1)), box-shadow .16s, background-color .22s }
  & button:hover { transform:translateY(-2px) }
  & button:active { transform:translateY(5px); box-shadow:0 1px 0 var(--fg-accent,#cad1f1) }
  & button:focus-visible { outline:3px solid white;outline-offset:8px }
  & span { display:grid;overflow:hidden;width:22px;height:22px;place-items:center }
  & span svg {grid-area:1/1;transition:transform calc(.32s / var(--fg-rate,1)) cubic-bezier(.2,.85,.3,1)}
  & svg:last-child {transform:translateY(125%)}
  & [data-done=true] {background:#d6fff0;color:#116444}
  & [data-done=true] svg:first-child {transform:translateY(-125%)}
  & [data-done=true] svg:last-child {transform:none}
}
@media(prefers-reduced-motion:reduce){ .fg-copylink * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
