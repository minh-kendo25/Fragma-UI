import { useState, useRef, useLayoutEffect } from "react"
export default function TeamThread() {
  const [messages, set] = useState<string[]>([])
  const history = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const log = history.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages.length])
  const [text, edit] = useState("")
  return (
    <div className="fg-teamthread">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Studio chat</strong>
          <small>Local demo</small>
        </header>
        <div className="history" ref={history} role="log" aria-label="Messages">
          <div className="tile">Mai · Ready for review?</div>
          <button type="button" onClick={() => set([...messages, "On it!"])}>
            On it!
          </button>
          {messages.map((x, i) => (
            <p className="on" key={i}>
              {x}
            </p>
          ))}
        </div>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) {
              set([...messages, text.trim()])
              edit("")
            }
          }}
        >
          <input
            aria-label="Message"
            placeholder="Reply…"
            value={text}
            maxLength={80}
            onChange={(e) => edit(e.target.value)}
          />
          <button type="submit" className="on">
            Send
          </button>
        </form>
      </section>
      <style>{`.fg-teamthread{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.9em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& p{width:fit-content;max-width:90%;margin:.4em 0 .4em auto;padding:.5em .8em;border-radius:1em 1em 0 1em;overflow-wrap:anywhere}& input{flex:1}& form{margin-top:.6em}& .tile{margin-bottom:.55em}
& input::placeholder{color:inherit;opacity:.74}
& form{position:sticky;bottom:0;background:#073f36;padding:.26em 0;z-index:1}
&{background:linear-gradient(145deg,#9edbc2,#fff3bb);color:#123931;--tile:white;--ink:#fff;--accent:#114b40}
& section{background:#fcfff6aa;border-radius:1.6em;padding:1em}
& .tile{border-radius:1.4em 1.4em 1.4em .2em;background:white;padding:.8em;width:max-content}
& .history>button{display:block;margin:.55em 0 .6em auto;background:var(--accent);color:white;border-radius:1.5em 1.5em .2em 1.5em}
& form{padding:.25em;background:white;border-radius:2em}
& input{background:transparent}
& input::placeholder{color:#385648}
& form input{color:#0b443d}
& p.on{border-radius:1.35em 1.35em .2em 1.35em;max-width:85%;overflow-wrap:anywhere;transform-origin:bottom right;margin:.42em 0 .42em auto}
& p.on:after{content:" ✓";opacity:.76}
& p.on{animation:TeamThreadFx0 calc(400ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& section{height:16em;display:flex;flex-direction:column;overflow:clip}& .history{overflow-y:auto;overflow-x:hidden;min-height:0;flex:1;scrollbar-width:thin}& form{position:static;flex:none}
}
@keyframes TeamThreadFx0{from{opacity:.2;scale:.45;translate:0 .75em}55%{scale:1.06}79%{scale:.97}}
.fg-teamthread section:not([data-motion]) :is(*),.fg-teamthread section:not([data-motion]) *::before,.fg-teamthread section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-teamthread *,.fg-teamthread *::before,.fg-teamthread *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
