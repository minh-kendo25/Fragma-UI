import { useState } from "react"
import { House, Compass, Heart, UserRound } from "lucide-react"

const defaultLabels = {
  home: "Home",
  explore: "Explore",
  saved: "Saved",
  profile: "Profile",
  travel: "Travel",
}

export default function DriftTabs({
  labels = defaultLabels,
  onChange,
}: { labels?: typeof defaultLabels; onChange?: (name: string) => void } = {}) {
  const [index, set] = useState(0)
  const names = [labels.home, labels.explore, labels.saved, labels.profile]
  const photos = [
    "/images/1507525428034-b723cf961d3e.webp",
    "/images/1464822759023-fed622ff2c3b.webp",
    "/images/1470770841072-f978cf4d019e.webp",
    "/images/1500534314209-a25ddb2bd429.webp",
  ]
  return (
    <div className="fg-drifttabs">
      <img key={index} src={photos[index]} alt="" />
      <strong aria-live="polite">{names[index]}</strong>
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
        aria-label={labels.travel}
      >
        <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
        {[House, Compass, Heart, UserRound].map((Icon, i) => (
          <button
            key={i}
            aria-pressed={index === i}
            aria-label={names[i]}
            onClick={() => {
              set(i)
              onChange?.(["Home", "Explore", "Saved", "Profile"][i])
            }}
          >
            <Icon size={19} />
          </button>
        ))}
      </nav>
      <style>{`
.fg-drifttabs {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 var(--fg-sans, Inter,system-ui,sans-serif);
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  background:#153638;display:grid;place-items:center;color:white;
  & img {position:absolute;width:100%;height:100%;object-fit:cover;filter:brightness(.74);animation:driftIn calc(.65s / var(--fg-rate,1)) ease-out}
  & strong {position:absolute;top:34%;font-size:clamp(30px,10cqw,65px);letter-spacing:-.065em;text-shadow:0 2px 12px #0003}
  & nav{position:absolute;bottom:max(8%,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(4,1fr);width:min(76%,320px);padding:6px;border-radius:36px;background:#112426aa;backdrop-filter:blur(20px);box-shadow:0 7px 22px #0003,inset 0 1px #ffffff66}
  & i{width:100%;grid-area:1/1;transition:transform calc(.44s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.3,1.42,.35,1));background:#fff;border-radius:28px;pointer-events:none}
  & button{z-index:1;height:44px;transition:color calc(.28s / var(--fg-rate,1));border-radius:30px}
  & button:first-of-type{grid-area:1/1}
  & button[aria-pressed=true]{color:var(--fg-accent,#154646)}
  @keyframes driftIn{from{opacity:.45;transform:scale(1.14)}}
}
@media(prefers-reduced-motion:reduce){.fg-drifttabs *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}

.fg-drifttabs button[aria-pressed=true] svg{fill:#15464633;stroke-width:2.6}
.fg-drifttabs nav button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`}</style>
    </div>
  )
}
