import { ArrowUpRight } from "lucide-react"

const defaultLabels = { action: "Explore work" }

export default function LaunchButton({
  glyph,
  href = "#work",
  labels = defaultLabels,
}: { glyph?: React.ReactNode; href?: string; labels?: typeof defaultLabels } = {}) {
  return (
    <div className="fg-launchbutton">
      <a href={href}>
        {labels.action}{" "}
        <span>
          {glyph ?? <ArrowUpRight size={20} />}
        </span>
      </a>
      <style>{`
.fg-launchbutton {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & a { display:flex; align-items:center; gap:20px; background:var(--fg-accent,#ceff67); color:#131911; padding:7px 7px 7px 22px; border-radius:40px; font-weight:650 }
  & span { display:grid; place-items:center; width:40px; height:40px; border-radius:100%; background:#151811; color:white; transition:calc(.3s / var(--fg-rate,1)) }
  & a:hover span { transform:rotate(45deg) scale(.9) }
}
.fg-launchbutton span {overflow:hidden}
.fg-launchbutton a:is(:hover,:focus-visible) svg {animation:LaunchButtonFly calc(410ms / var(--fg-rate,1)) ease-in-out}
.fg-launchbutton a:active span {scale:.84}
@keyframes LaunchButtonFly {44%{translate:26px -26px;opacity:0}45%{translate:-26px 26px;opacity:0}100%{translate:0 0;opacity:1}}
@media(prefers-reduced-motion:reduce){ .fg-launchbutton * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
