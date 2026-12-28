import { useState } from "react"
import { Globe, AudioLines } from "lucide-react"

export default function LocaleFooter({ onChange }: { onChange?: (value: string) => void } = {}) {
  const [lang, set] = useState("EN")
  return (
    <div className="fg-localefooter">
      <footer>
        <strong>
          <AudioLines /> Echo
        </strong>
        <label data-language={lang}>
          <Globe size={16} />
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => {
              set(e.target.value)
              onChange?.(e.target.value)
            }}
          >
            <option>EN</option>
            <option>VI</option>
          </select>
        </label>
        <section key={lang}>
          © Echo <a href="#privacy">{lang === "EN" ? "Privacy" : "Bảo mật"}</a>
          <a href="#terms">{lang === "EN" ? "Terms" : "Điều khoản"}</a>
        </section>
      </footer>
      <style>{`
.fg-localefooter {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & footer { width:300px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; background:white; color:var(--fg-accent,#292942); border-radius:18px; padding:20px }
  & strong,& label { display:flex; align-items:center; gap:6px }
  & strong { font-size:20px }
  & select { color:inherit; background:white; border:none; cursor:pointer }
  & section { display:flex; justify-content:space-between; width:100%; font-size:12px; margin-top:20px; border-top:1px solid #ddd; padding-top:14px }
  & a:hover { text-decoration:underline }
}
.fg-localefooter label svg {transition:rotate calc(410ms / var(--fg-rate,1)) cubic-bezier(.23,1.18,.44,1)}
.fg-localefooter [data-language=VI] svg {rotate:180deg}
.fg-localefooter section a {animation:LocaleFooterTurn calc(300ms / var(--fg-rate,1)) ease-out}
.fg-localefooter section a:last-child {animation-delay:calc(55ms / var(--fg-rate,1));animation-fill-mode:backwards}
@keyframes LocaleFooterTurn {from{opacity:0;transform:perspective(140px) rotateX(-65deg)}}
@media(prefers-reduced-motion:reduce){ .fg-localefooter * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
