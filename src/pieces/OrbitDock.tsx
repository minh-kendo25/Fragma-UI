import { useState, type CSSProperties } from "react"
import { House, Search, Heart, Bell, UserRound } from "lucide-react"

export default function OrbitDock({ onChange }: { onChange?: (label: string) => void } = {}) {
  const [active, select] = useState(0)
  const items = [House, Search, Heart, Bell, UserRound]
  const labels = ["Home", "Search", "Likes", "Alerts", "Profile"]
  return (
    <div className="fg-orbitdock">
      <nav
        style={{ "--slot": active } as CSSProperties}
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
  & nav { position:relative; isolation:isolate; display:flex; padding:7px; border-radius:40px; background:linear-gradient(#303033,#19191c); box-shadow:0 12px 28px #0008,inset 0 1px 1px #ffffff42,0 0 0 1px #080809; }
  & nav:before{content:"";position:absolute;left:7px;top:7px;z-index:-1;width:100px;height:44px;background:var(--fg-accent,#c3fa68);border-radius:24px;box-shadow:inset 0 1px 1px #fff9;transform:translateX(calc(var(--slot)*44px));transition:transform calc(.36s / var(--fg-rate,1)) cubic-bezier(.3,.05,.2,1)}
& button[aria-pressed=true]:after{content:"";position:absolute;width:7px;height:7px;background:#172306;border-radius:50%;border:1px solid #fff;offset-path:inset(1px round 23px);animation:OrbitDockLap calc(.67s / var(--fg-rate,1)) calc(.23s / var(--fg-rate,1)) cubic-bezier(.35,0,.21,1) both;pointer-events:none}
& button { position:relative;display:flex; align-items:center; justify-content:center; height:44px; width:44px; transition:all calc(.32s / var(--fg-rate,1)); border-radius:30px; }
  & button:hover { background:#ffffff13 }
  & span { max-width:0; opacity:0; overflow:hidden; transition:all calc(.32s / var(--fg-rate,1)); font-size:13px; font-weight:600 }
  & button[aria-pressed=true] { color:#121509; width:100px }
  & button[aria-pressed=true] span { max-width:60px; margin-left:7px; opacity:1 }
}
@keyframes OrbitDockLap{0%{offset-distance:0%;opacity:0}15%,80%{opacity:1}100%{offset-distance:100%;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-orbitdock button:after{display:none} .fg-orbitdock nav:before,.fg-orbitdock *,.fg-orbitdock button:after { transition:none!important; animation:none!important } }

.fg-orbitdock button[aria-pressed=true]{font-weight:700}
.fg-orbitdock nav button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`}</style>
    </div>
  )
}
