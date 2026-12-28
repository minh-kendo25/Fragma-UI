import { useState } from "react"
import { Heart } from "lucide-react"

export default function PulseLike({ glyph, onChange }: { glyph?: React.ReactNode; onChange?: (liked: boolean) => void } = {}) {
  const [liked, set] = useState(false)
  return (
    <div className="fg-pulselike">
      <button
        type="button"
        aria-label="Like"
        aria-pressed={liked}
        onClick={() => {
          set(!liked)
          onChange?.(!liked)
        }}
      >
        {glyph ?? <Heart fill={liked ? "currentColor" : "none"} />}
        <b aria-live="polite">{liked ? 129 : 128}</b>
      </button>
      <style>{`
.fg-pulselike {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { padding:16px 26px; border-radius:50px; display:flex; gap:12px; align-items:center; color:var(--fg-accent,#fa3357); background:white; font-size:19px; box-shadow:0 8px 24px #a4245833 }
  & [aria-pressed=true] svg { animation:fgBeat calc(.5s / var(--fg-rate,1)) }
  @keyframes fgBeat { 40% { transform:scale(1.55) rotate(-15deg) } }
}
@media(prefers-reduced-motion:reduce){ .fg-pulselike * { transition:none!important; animation:none!important } }


.fg-pulselike button b{font-size:1.23em;font-weight:740;font-variant-numeric:tabular-nums}
.fg-pulselike button[aria-pressed=true]{background:#ab153a;color:white}
.fg-pulselike button:focus-visible{outline:2px solid #851030;outline-offset:4px}
.fg-pulselike button[aria-pressed=true] b{animation:PulseLikeCount calc(.34s / var(--fg-rate,1)) ease-out}
@keyframes PulseLikeCount{from{opacity:.55;transform:translateY(.32em)}60%{transform:translateY(-.09em)}}
`}</style>
    </div>
  )
}
