import { useState } from "react"
import { House, Search, Heart, Bell, UserRound } from "lucide-react"

export default function OrbitDock({ onChange }: { onChange?: (label: string) => void } = {}) {
  const [active, select] = useState(0)
  const items = [House, Search, Heart, Bell, UserRound]
  const labels = ["Home", "Search", "Likes", "Alerts", "Profile"]
  return (
    <div className="fg-orbitdock">
      <nav
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return
          const items = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
          )
          const i = items.indexOf(e.target as HTMLButtonElement)
          if (i < 0) return
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? items.length - 1
                : e.key === "ArrowRight"
                  ? (i + 1) % items.length
                  : e.key === "ArrowLeft"
                    ? (i + items.length - 1) % items.length
                    : -1
          if (next < 0) return
          e.preventDefault()
          items[next].focus()
        }}
        aria-label="Main"
      >
        {items.map((Icon, i) => (
          <button
            key={i}
            aria-label={labels[i]}
            aria-pressed={i === active}
            onClick={() => {
              select(i)
              onChange?.(labels[i])
            }}
          >
            <Icon size={20} />
            <span>{labels[i]}</span>
          </button>
        ))}
      </nav>
      <style>{`
.fg-orbitdock {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  color: #dedee1;
  & nav { display:flex; padding:7px; border-radius:40px; background:linear-gradient(#303033,#19191c); box-shadow:0 12px 28px #0008,inset 0 1px 1px #ffffff42,0 0 0 1px #080809; }
  & button { display:flex; align-items:center; justify-content:center; height:44px; width:44px; transition:all calc(.32s / var(--fg-rate,1)); border-radius:30px; }
  & button:hover { background:#ffffff13 }
  & span { max-width:0; opacity:0; overflow:hidden; transition:all calc(.32s / var(--fg-rate,1)); font-size:13px; font-weight:600 }
  & button[aria-pressed=true] { background:var(--fg-accent,#c3fa68); color:#121509; width:100px }
  & button[aria-pressed=true] span { max-width:60px; margin-left:7px; opacity:1 }
}
@media(prefers-reduced-motion:reduce){ .fg-orbitdock * { transition:none!important; animation:none!important } }

.fg-orbitdock button[aria-pressed=true]{font-weight:700;box-shadow:inset 0 1px 1px #fff9}
.fg-orbitdock nav button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`}</style>
    </div>
  )
}
