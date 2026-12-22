import { useState } from "react"
import { Send, Stamp, TreePine, RotateCcw } from "lucide-react"

const defaultLabels = {
  title: "North Pole",
  greeting: "Season’s greetings",
  input: "Your greeting",
  wish: "Wish you were here!",
  posted: "POSTED",
  again: "Write again",
  send: "Send preview",
  stamped: "Stamped · local demo",
  express: "Polar express · 90° N",
}

export default function PolarPost({
  labels = defaultLabels,
}: { labels?: typeof defaultLabels } = {}) {
  const [sent, send] = useState(false)
  const [custom, edit] = useState<string | null>(null)
  const note = custom ?? labels.wish
  return (
    <div className="fg-polarpost">
      <div className="art" data-sent={sent}>
        <div className="post">
          <div className="stamp">
            <TreePine />
            <small>25¢</small>
          </div>
          <strong>{labels.title}</strong>
          <label>
            {labels.greeting}
            <input
              aria-label={labels.input}
              maxLength={29}
              value={note}
              onChange={(e) => edit(e.target.value)}
              readOnly={sent}
            />
          </label>
          <div className="seal" aria-hidden="true">
            <Stamp />
            {labels.posted}
          </div>
        </div>
        <button
          disabled={!note.trim()}
          onClick={() => {
            edit(note)
            send(!sent)
          }}
        >
          {sent ? <RotateCcw /> : <Send />}
          {sent ? labels.again : labels.send}
        </button>
        <span role="status">{sent ? labels.stamped : labels.express}</span>
      </div>
      <style>{`
.fg-polarpost{
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  display:grid;place-items:center;--rate:var(--fg-rate,1);
  font:500 16px/1.35 var(--fg-sans, "Inter Variable",system-ui,sans-serif);
  & *{box-sizing:border-box}
  & button{color:inherit;font:inherit;border:none;padding:0;background:none;cursor:pointer}
  & button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
  & .art{position:absolute;width:min(100cqw,150cqh);height:min(66.6667cqw,100cqh);font-size:min(3cqw,4.5cqh)}

background:repeating-linear-gradient(115deg,#ffffff07 0 3px,transparent 4px 7px),#87bbda;color:#183454;
& .post{position:absolute;left:10%;top:13%;width:80%;height:59%;rotate:-5deg;padding:2.05em 1.85em;background:linear-gradient(#fff9ec,#ffefd5) padding-box,repeating-linear-gradient(125deg,#ca3534 0 1em,#fff7e5 1em 2em,#245577 2em 3em,#fff7e5 3em 4em) border-box;border:.63em solid transparent;border-radius:.36em;box-shadow:.1em .7em 1.4em #092d5460;transition:rotate .55s}
& strong{display:block;font:italic bold 2.66em/.93 var(--fg-serif, Georgia,serif);letter-spacing:-.06em;color:#b22b2b}
& .stamp{position:absolute;top:1em;right:1em;display:grid;justify-items:center;padding:.44em;background:#156451;color:#ffedb3;border:.29em dashed #fff5df}
& .stamp svg{width:2.8em;height:2.8em}
& label{display:block;margin-top:.91em;font:600 .8em var(--fg-mono, monospace);letter-spacing:.08em;text-transform:uppercase}
& input{display:block;width:100%;font:italic 1.6em/1.6 var(--fg-serif, Georgia,serif);border:0;border-bottom:1px solid #24476966;color:#19304b;margin-top:.77em;padding:0;background:transparent}
& [data-sent=true] input{font-size:1.28em}
& .seal{display:grid;place-items:center;font:bold .7em var(--fg-mono, monospace);position:absolute;top:9%;right:17%;rotate:-18deg;color:#b31c30;padding:1em;border:.32em double;border-radius:50%;opacity:0;scale:2.2}
& .seal svg{height:2.65em;width:2.65em}
& [data-sent=true] .post{rotate:3deg}
& [data-sent=true] .seal{transition:scale calc(.35s / var(--rate)) .22s,opacity .1s .22s;opacity:1;scale:1}
& button{display:flex;align-items:center;gap:.6em;position:absolute;bottom:8%;right:10%;background:#152f51;color:white;padding:.76em 1.12em;border-radius:.6em;font-weight:600}
& button svg{width:1em;height:1em}
& button:disabled{opacity:.55}
& [role=status]{position:absolute;bottom:12%;left:10%;font:bold .86em var(--fg-mono, monospace)}

& strong{line-height:1.13} & strong:is(:lang(ja),:lang(ko),:lang(zh)){font-style:normal;letter-spacing:0}
}

@media(prefers-reduced-motion:reduce){.fg-polarpost *,.fg-polarpost *::before,.fg-polarpost *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
