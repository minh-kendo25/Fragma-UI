import { useRef, useState } from "react"
import { Scan, Search, X } from "lucide-react"

export default function SearchHeader({ onSearch }: { onSearch?: (q: string) => void } = {}) {
  const [open, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    toggle(false)
    trigger.current?.focus()
  }
  return (
    <div className="fg-searchheader">
      <header data-open={open}>
        {open ? (
          <form
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault()
                e.stopPropagation()
                close()
              }
            }}
            onSubmit={(e) => {
              e.preventDefault()
              onSearch?.(String(new FormData(e.currentTarget).get("q")))
              close()
            }}
          >
            <input autoFocus name="q" aria-label="Search" placeholder="Search archive…" required />
          </form>
        ) : (
          <span>
            <Scan /> Archive
          </span>
        )}
        <button
          type="button"
          ref={trigger}
          aria-expanded={open}
          onClick={() => toggle(!open)}
          aria-label={open ? "Close" : "Search"}
        >
          {open ? <X size={18} /> : <Search size={18} />}
        </button>
      </header>
      <style>{`
.fg-searchheader {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & header { display:flex; align-items:center; gap:9px; width:300px; padding:12px 16px; border-radius:16px; background:#fff; color:#162839; font-size:18px; font-weight:650; box-shadow:0 6px 24px #3331 }
  & input { border:0; width:205px; font:inherit; font-size:14px; font-weight:450 }
  & button { display:grid; place-items:center; margin-left:auto; width:38px; height:38px; border-radius:50%; background:var(--fg-accent,#eef2f7) }
}
.fg-searchheader header {position:relative}
.fg-searchheader header>span {display:flex;align-items:center;gap:9px}
.fg-searchheader form {flex:1;min-width:0;display:flex;margin:0;animation:SearchHeaderOpen calc(320ms / var(--fg-rate,1)) cubic-bezier(.2,.8,.2,1)}
.fg-searchheader form input {width:100%;height:38px;min-width:0;border-radius:10px;padding:7px;background:#f3f4fa}
.fg-searchheader button {transition:rotate calc(320ms / var(--fg-rate,1)) cubic-bezier(.2,1.3,.4,1),scale calc(120ms / var(--fg-rate,1))}
.fg-searchheader button:active {scale:.88}
.fg-searchheader [data-open=true] button {rotate:90deg}
@keyframes SearchHeaderOpen {from{clip-path:inset(0 0 0 98% round 18px);translate:6px 0}to{clip-path:inset(0 round 10px);translate:0 0}}
@media(prefers-reduced-motion:reduce){ .fg-searchheader * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
