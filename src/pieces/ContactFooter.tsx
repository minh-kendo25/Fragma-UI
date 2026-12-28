import { Mail, ArrowUpRight } from "lucide-react"

const defaultLabels = { word: "Let’s talk." }

export default function ContactFooter({
  labels = defaultLabels,
  email = "hello@example.com",
}: { labels?: typeof defaultLabels; email?: string } = {}) {
  return (
    <div className="fg-contactfooter">
      <footer>
        <strong>{labels.word}</strong>
        <a href={"mailto:" + email}>
          <Mail size={16} />
          {email}
          <ArrowUpRight size={17} />
        </a>
        <small>© Studio North</small>
      </footer>
      <style>{`
.fg-contactfooter {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  container-type:inline-size;width:320px;max-width:100%;display:grid;place-items:center;
  & footer { width:min(92cqw,305px); background:var(--fg-accent,#ee552e); color:#211107; padding:24px; border-radius:9px }
  & strong { display:block; font-size:40px; line-height:1.22;letter-spacing:-.05em }
  & a { display:flex; align-items:center; gap:10px; padding:13px 0; border-bottom:1px solid #32190844 }
  & a:hover { text-decoration:underline }
  & small { display:block; margin-top:18px }
}
.fg-contactfooter a svg {transition:transform calc(280ms / var(--fg-rate,1)) cubic-bezier(.24,1.5,.4,1)}
.fg-contactfooter a:is(:hover,:focus-visible) svg:first-child {transform:rotate(-14deg) scale(1.14)}
.fg-contactfooter a:is(:hover,:focus-visible) svg:last-child {transform:translate(4px,-4px)}
.fg-contactfooter a:active svg:last-child {transform:translate(-2px,2px)}
@media(prefers-reduced-motion:reduce){ .fg-contactfooter * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
