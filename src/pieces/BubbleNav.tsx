import { useState } from "react"
import { Compass, Radio, Music2, Library } from "lucide-react"

export default function BubbleNav({ onChange }: { onChange?: (value: string) => void } = {}) {
  const [active, set] = useState(1)
  const labels = ["Discover", "Radio", "Songs", "Library"]
  return (
    <div className="fg-bubblenav">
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
        aria-label="Music"
      >
        {[Compass, Radio, Music2, Library].map((Icon, i) => (
          <button
            key={i}
            aria-label={labels[i]}
            aria-pressed={active === i}
            onClick={() => {
              set(i)
              onChange?.(labels[i])
            }}
          >
            <Icon size={21} />
            <span>{labels[i]}</span>
          </button>
        ))}
      </nav>
      <style>{`
.fg-bubblenav {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & nav { display:flex; border-radius:24px; padding:8px; gap:8px; background:#fff; box-shadow:0 12px 30px #30244c33 }
  & button { display:grid; place-items:center; width:55px; height:55px; border-radius:22px; color:#706485; transition:calc(.3s / var(--fg-rate,1)) }
  & [aria-pressed=true] { background:var(--fg-accent,#8056ed); color:white; transform:translateY(-16px); box-shadow:0 6px 15px #7648dc55 }
  & span { position:absolute; font-size:10px; opacity:0; color:#482a83; transition:calc(.3s / var(--fg-rate,1)) }
  & [aria-pressed=true] span { opacity:1; transform:translateY(44px) }
}
.fg-bubblenav button {transition-timing-function:cubic-bezier(.23,1.35,.36,1)}
.fg-bubblenav [aria-pressed=true] svg {animation:BubbleNavFloat calc(390ms / var(--fg-rate,1)) ease-in-out}
@keyframes BubbleNavFloat {25%{scale:1.09 .8}64%{scale:.92 1.13;translate:0 -3px}}
@media(prefers-reduced-motion:reduce){ .fg-bubblenav * { transition:none!important; animation:none!important } }

.fg-bubblenav button[aria-pressed=true] span{font-weight:700;color:#362451}
.fg-bubblenav nav button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`}</style>
    </div>
  )
}
