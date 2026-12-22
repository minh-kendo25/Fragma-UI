import { useState } from "react"
import { ArrowUpRight, Plus, Minus } from "lucide-react"

const defaultLabels = {
  index: "Index",
  journal: "Studio journal",
  work: "Work",
  archive: "Archive",
  about: "About",
  contact: "Contact",
}

export default function FolioFooter({
  labels = defaultLabels,
}: { labels?: typeof defaultLabels } = {}) {
  const sections = {
    work: labels.work,
    archive: labels.archive,
    about: labels.about,
    contact: labels.contact,
  }
  const [open, toggle] = useState(false)
  return (
    <div className="fg-foliofooter">
      <footer>
        <span>
          {labels.journal} <small>© {new Date().getFullYear()}</small>
        </span>
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          {labels.index}
          {open ? <Minus size={28} /> : <Plus size={28} />}
        </button>
        <nav>
          {(open
            ? (["work", "archive", "about", "contact"] as const)
            : (["work", "about"] as const)
          ).map((name) => (
            <a key={name} href={"#" + name}>
              {sections[name]}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
      </footer>
      <style>{`
.fg-foliofooter {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 var(--fg-sans, Inter,system-ui,sans-serif);
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  display:grid;place-items:center;background:var(--fg-accent,#f6fa88);color:#242417;
  & footer {width:82%}
  & span, & button, & nav{display:flex;justify-content:space-between;align-items:center;width:100%;gap:6px;flex-wrap:wrap}
  & span{font:12px var(--fg-mono, monospace)}
  & button {font:italic min(19cqw,32cqh,130px)/1.17 var(--fg-serif, Georgia);letter-spacing:-.052em;border-bottom:1px solid;margin:8px 0 12px;padding-bottom:5px}
  & button svg {transition:rotate calc(.42s / var(--fg-rate,1))}
  & [aria-expanded=true] svg {rotate:180deg}
  & nav{justify-content:start;gap:4px 3%}
  & a{display:flex;align-items:center;gap:3px;color:inherit;text-decoration:none;animation:folioUp calc(.32s / var(--fg-rate,1)) ease-out;font-size:clamp(11px,3.3cqw,16px)}
  & a:hover{text-decoration:underline}
  @keyframes folioUp{from{opacity:0;transform:translateY(8px)}}
}
@media(prefers-reduced-motion:reduce){.fg-foliofooter *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
