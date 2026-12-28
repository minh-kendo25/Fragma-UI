import { useState } from "react"
import { ShoppingBag, Flower } from "lucide-react"

export default function ShopHeader({ glyph, items = [] }: { glyph?: React.ReactNode; items?: string[] } = {}) {
  const [open, set] = useState(false)
  return (
    <div className="fg-shopheader">
      <header>
        {glyph ?? <Flower />} Flora
        <button aria-expanded={open} onClick={() => set(!open)}>
          <ShoppingBag size={17} /> Bag ({items.length})
        </button>
        {open && (
          <section>
            {items.length ? items.map((item, i) => <div key={i}>{item}</div>) : "Your bag is empty"}
          </section>
        )}
      </header>
      <style>{`
.fg-shopheader {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & header { background:var(--fg-accent,#fffaec); color:#234329; display:flex; align-items:center; flex-wrap:wrap; width:300px; padding:16px; gap:7px; border-radius:6px; font:italic 26px var(--fg-serif, Georgia) }
  & button { display:flex; gap:7px; align-items:center; margin-left:auto; font:13px var(--fg-sans, system-ui); border:1px solid; border-radius:40px; padding:8px 12px }
  & section { width:100%; padding-top:14px; font:14px var(--fg-sans, system-ui); border-top:1px solid #0002 }
}
.fg-shopheader button {transition:background-color calc(180ms / var(--fg-rate,1)),color calc(180ms / var(--fg-rate,1))}
.fg-shopheader button svg {transition:rotate calc(280ms / var(--fg-rate,1)) cubic-bezier(.2,1.65,.5,1);transform-origin:50% 10%}
.fg-shopheader [aria-expanded=true] svg {rotate:-14deg}
.fg-shopheader section {transform-origin:90% 0;animation:ShopHeaderDrop calc(320ms / var(--fg-rate,1)) cubic-bezier(.25,1.25,.35,1)}
@keyframes ShopHeaderDrop {from{opacity:0;transform:perspective(320px) rotateX(-50deg) translateY(-8px)}}
@media(prefers-reduced-motion:reduce){ .fg-shopheader * { transition:none!important; animation:none!important } }

.fg-shopheader section{overflow-wrap:anywhere;max-height:8em;overflow:auto}
.fg-shopheader section div{padding:.45em 0;border-bottom:1px dotted #23432955}
.fg-shopheader button[aria-expanded=true]{color:#fff;background:#234329}
`}</style>
    </div>
  )
}
