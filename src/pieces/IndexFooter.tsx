import { useState } from "react"
import { Plus, Minus } from "lucide-react"

export default function IndexFooter() {
  const [tab, select] = useState("")
  return (
    <div className="fg-indexfooter">
      <footer>
        {Object.entries({
          Product: ["Pricing", "Changelog"],
          Company: ["About", "Careers"],
          Help: ["Docs", "Contact"],
        }).map(([name, links]) => (
          <div key={name}>
            <button aria-expanded={tab === name} onClick={() => select(tab === name ? "" : name)}>
              {name}
              {tab === name ? <Minus size={16} /> : <Plus size={16} />}
            </button>
            <div className="fold" inert={tab !== name}>
              <div>
                {links.map((link) => (
                  <a key={link} href={"#" + link}>
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
        <small>© {new Date().getFullYear()} Forma Studio</small>
      </footer>
      <style>{`
.fg-indexfooter {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & footer { width:295px; background:var(--fg-accent,#151518); color:white; padding:9px 22px; border-radius:17px }
  & button { display:flex; width:100%; justify-content:space-between; padding:10px 0 }
  & footer>div { border-bottom:1px solid #fff2 }
  & a { display:inline-block; color:#bbb; margin:0 14px 8px 0; font-size:12px }
  & small { display:block; color:#999; margin:7px 0 0 }
}
.fg-indexfooter .fold {display:grid;grid-template-rows:1fr;transition:grid-template-rows calc(280ms / var(--fg-rate,1)) cubic-bezier(.25,.8,.32,1)}
.fg-indexfooter .fold[inert] {grid-template-rows:0fr}
.fg-indexfooter .fold>div {min-height:0;overflow:clip}
.fg-indexfooter .fold a {transition:opacity calc(160ms / var(--fg-rate,1)),translate calc(240ms / var(--fg-rate,1)) ease-out}
.fg-indexfooter .fold:not([inert]) a:nth-child(2) {transition-delay:calc(60ms / var(--fg-rate,1))}
.fg-indexfooter .fold[inert] a {opacity:0;translate:0 -9px}
.fg-indexfooter button svg {transition:transform calc(260ms / var(--fg-rate,1)) cubic-bezier(.3,1.32,.5,1)}
.fg-indexfooter .fold a:focus-visible {outline:2px solid currentColor;outline-offset:-2px}
.fg-indexfooter [aria-expanded=true] svg{transform:rotate(180deg)}
@media(prefers-reduced-motion:reduce){ .fg-indexfooter * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
