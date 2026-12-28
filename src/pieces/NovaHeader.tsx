import { useState } from "react"
import { Asterisk, Menu, X, ArrowUpRight } from "lucide-react"

export default function NovaHeader() {
  const [open, toggle] = useState(false)
  return (
    <div className="fg-novaheader">
      <header>
        <Asterisk size={26} /> Nova
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          {open ? "Close" : "Menu"}
          {open ? <X size={15} /> : <Menu size={15} />}
        </button>
        <nav data-open={open} inert={!open}>
          <div>
            {["Work", "Studio", "Contact"].map((label) => (
              <a key={label} href={"#" + label.toLowerCase()} onClick={() => toggle(false)}>
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </nav>
      </header>
      <style>{`
.fg-novaheader {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & header { width:306px; padding:12px 14px; color:white; font-size:19px; font-weight:650; letter-spacing:-1px; border-radius:18px; background:#171421e8; border:1px solid #ffffff29; display:flex; align-items:center; flex-wrap:wrap; gap:5px; box-shadow:0 12px 22px #0004 }
  & button { margin-left:auto; display:flex; align-items:center; gap:8px; background:var(--fg-accent,#f6f4ff); border-radius:20px; color:#171421; padding:8px 13px; font-size:12px; letter-spacing:0 }
  & nav { width:100% }
  & a { display:flex; justify-content:space-between; padding:8px; font-size:14px; font-weight:450; letter-spacing:0 }
  & a:hover { color:#c6b3ff }
  & nav[data-open=false] { grid-template-rows:0fr; margin-top:-5px }
  @container (min-width:650px) {
    & header { width:500px; padding:16px 22px }
    & button { display:none }
    & nav[data-open] { display:flex; width:auto; margin-left:auto; gap:8px }
    & a { gap:5px }
  }
}
.fg-novaheader nav {display:grid;grid-template-rows:1fr;transition:grid-template-rows calc(310ms / var(--fg-rate,1)) ease,margin-top calc(230ms / var(--fg-rate,1))}
.fg-novaheader nav>div {min-height:0;overflow:clip}
.fg-novaheader a {transition:opacity calc(180ms / var(--fg-rate,1)),translate calc(240ms / var(--fg-rate,1)) ease-out}
.fg-novaheader a:focus-visible {outline-offset:-2px}
.fg-novaheader [inert] a {translate:15px 0;opacity:0}
.fg-novaheader [data-open=true] a:nth-child(2) {transition-delay:calc(55ms / var(--fg-rate,1))}
.fg-novaheader [data-open=true] a:nth-child(3) {transition-delay:calc(95ms / var(--fg-rate,1))}
.fg-novaheader header>svg {transition:rotate calc(430ms / var(--fg-rate,1)) cubic-bezier(.3,1.22,.5,1)}
.fg-novaheader header:has([aria-expanded=true])>svg {rotate:150deg}
@media(prefers-reduced-motion:reduce){ .fg-novaheader * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
