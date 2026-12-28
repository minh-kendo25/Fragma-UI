import { useState } from "react"
import { Layers, LayoutDashboard, Folder, Inbox, Settings, PanelLeft } from "lucide-react"

export default function StudioRail({ onChange }: { onChange?: (tab: string) => void } = {}) {
  const [open, toggle] = useState(true)
  const [tab, select] = useState(0)
  const names = ["Overview", "Projects", "Inbox", "Settings"]
  return (
    <div className="fg-studiorail">
      <aside
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return
          const items = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button:not(:disabled)[aria-pressed]",
            ),
          )
          const i = items.indexOf(e.target as HTMLButtonElement)
          if (i < 0) return
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? items.length - 1
                : e.key === "ArrowDown"
                  ? (i + 1) % items.length
                  : e.key === "ArrowUp"
                    ? (i + items.length - 1) % items.length
                    : -1
          if (next < 0) return
          e.preventDefault()
          items[next].focus()
        }}
        data-open={open}
      >
        <button aria-label="Toggle sidebar" aria-expanded={open} onClick={() => toggle(!open)}>
          <Layers size={20} />
          <span>Studio</span>
          {open && <PanelLeft size={15} />}
        </button>
        {[LayoutDashboard, Folder, Inbox, Settings].map((Icon, i) => (
          <button
            key={i}
            aria-pressed={i === tab}
            aria-label={names[i]}
            onClick={() => {
              select(i)
              onChange?.(names[i])
            }}
          >
            <Icon size={16} />
            <span>{names[i]}</span>
          </button>
        ))}
      </aside>
      <style>{`
.fg-studiorail {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & aside { background:white; padding:10px; width:190px; border-radius:16px; color:#63636a; box-shadow:0 12px 32px #2d335722,0 1px 3px #24284b24; transition:width calc(.3s / var(--fg-rate,1)); overflow:hidden }
  & button { width:100%; display:flex; align-items:center; text-align:left; gap:11px; padding:9px 11px; border-radius:8px; font-size:13px }
  & button:first-child { color:#141419; margin-bottom:8px; font-weight:700; font-size:15px }
  & span { flex:1 }
  & [data-open=false] { width:62px }
  & [data-open=false] span { display:none }
  & button:hover { background:#f6f6f9 }
  & [aria-pressed=true] { color:var(--fg-accent,#5842df); background:#efedff }
}
.fg-studiorail span {white-space:nowrap}
.fg-studiorail [data-open=true] span {animation:StudioRailLabel calc(230ms / var(--fg-rate,1)) calc(90ms / var(--fg-rate,1)) ease-out backwards}
.fg-studiorail button svg:first-child {transition:translate calc(250ms / var(--fg-rate,1)) cubic-bezier(.2,1.6,.4,1)}
.fg-studiorail [aria-pressed=true] svg:first-child {translate:3px 0}
@keyframes StudioRailLabel {from{opacity:0;translate:-8px 0}}
@media(prefers-reduced-motion:reduce){ .fg-studiorail * { transition:none!important; animation:none!important } }

.fg-studiorail button[aria-pressed=true]{box-shadow:inset 3px 0 #6247d8;font-weight:650}
.fg-studiorail aside button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`}</style>
    </div>
  )
}
