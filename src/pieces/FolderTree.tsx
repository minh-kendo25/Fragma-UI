import { useState } from "react"
import { ChevronRight, Folder, File } from "lucide-react"

export default function FolderTree() {
  const [active, set] = useState("Design")
  const [selected, choose] = useState("")
  return (
    <div className="fg-foldertree">
      <aside>
        {["Design", "Development", "Marketing"].map((name) => (
          <div key={name}>
            <button
              aria-expanded={active === name}
              onClick={() => set(active === name ? "" : name)}
            >
              <ChevronRight size={15} />
              <Folder size={16} />
              {name}
            </button>
            <div className="fold" inert={active !== name}>
              <div>
                {["Brief", "Notes"].map((file) => (
                  <a
                    key={file}
                    aria-current={selected === name + file ? "page" : undefined}
                    onClick={() => choose(name + file)}
                    href={"#" + name + "-" + file}
                  >
                    <File size={14} />
                    {file}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </aside>
      <style>{`
.fg-foldertree {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & aside { width:217px; padding:12px; background:#222728; color:#f5f7f6; border-radius:16px }
  & button,& a { display:flex; gap:9px; padding:8px 10px; align-items:center; border-radius:7px; width:100% }
  & a { padding-left:36px; color:#acb6b1; font-size:13px }
  & a:hover,& button:hover { background:#ffffff14 }
  & [aria-expanded=true] svg:first-child { transform:rotate(90deg) }
  & [aria-expanded=true] { color:var(--fg-accent,#b1f5cc) }
}
.fg-foldertree .fold {display:grid;grid-template-rows:1fr;transition:grid-template-rows calc(280ms / var(--fg-rate,1)) cubic-bezier(.25,.8,.32,1)}
.fg-foldertree .fold[inert] {grid-template-rows:0fr}
.fg-foldertree .fold>div {min-height:0;overflow:clip}
.fg-foldertree .fold a {transition:opacity calc(160ms / var(--fg-rate,1)),translate calc(240ms / var(--fg-rate,1)) ease-out}
.fg-foldertree .fold:not([inert]) a:nth-child(2) {transition-delay:calc(60ms / var(--fg-rate,1))}
.fg-foldertree .fold[inert] a {opacity:0;translate:-12px 0}
.fg-foldertree button svg {transition:transform calc(260ms / var(--fg-rate,1)) cubic-bezier(.3,1.32,.5,1)}
.fg-foldertree .fold a:focus-visible {outline:2px solid currentColor;outline-offset:-2px}
.fg-foldertree [aria-expanded=true] svg:nth-child(2){transform:perspective(50px) rotateX(-23deg);transform-origin:bottom}
@media(prefers-reduced-motion:reduce){ .fg-foldertree * { transition:none!important; animation:none!important } }

.fg-foldertree a[aria-current]{background:#395245;color:#fff}
.fg-foldertree :focus-visible{outline:2px solid #b1f5cc;outline-offset:-2px}
.fg-foldertree a{background-image:linear-gradient(#62756c,#62756c);background-size:1px 100%;background-position:18px center;background-repeat:no-repeat}
`}</style>
    </div>
  )
}
