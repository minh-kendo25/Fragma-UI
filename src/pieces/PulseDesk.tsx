import { useRef, useState } from "react"
export default function PulseDesk() {
  const [open, toggle] = useState(false)
  const [read, mark] = useState([false, false, true])
  const trigger = useRef<HTMLButtonElement>(null)
  const count = read.filter((v) => !v).length
  return (
    <div
      className="fg-pulsedesk"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) toggle(false)
      }}
    >
      <div className="context" aria-hidden="true">
        <small>PRODUCTION　/　24 H</small>
        <strong>
          99.98% <em>uptime</em>
        </strong>
        <div>
          {[
            32, 48, 39, 70, 50, 68, 77, 85, 68, 50, 46, 65, 70, 74, 91, 86, 71, 60, 47, 51, 57, 64,
            83, 94,
          ].map((v, i) => (
            <i key={i} style={{ height: v + "%" }} />
          ))}
        </div>
        <span>Build #128　·　Deployed</span>
      </div>
      <section
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(false)
        }}
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault()
            e.stopPropagation()
            toggle(false)
            trigger.current?.focus()
          }
        }}
      >
        <header>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 7h9M8 12h9M8 17h5" />
          </svg>
          <b>Pulse</b>
          <span>Workspace</span>
          <button
            type="button"
            ref={trigger}
            aria-label={"Notifications, " + count + " unread"}
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2 -2 2 -7M10 21h4M12 2V1" />
            </svg>
            {count > 0 && <sup>{count}</sup>}
          </button>
        </header>
        {open && (
          <aside aria-label="Notifications">
            <div>
              <span aria-live="polite">{count} unread</span>
              <button
                type="button"
                aria-disabled={!count}
                onClick={() => mark(read.map(() => true))}
              >
                Mark all read
              </button>
            </div>
            {["Build complete", "New comment", "Release ready"].map((label, i) => (
              <button
                type="button"
                key={label}
                aria-pressed={read[i]}
                aria-label={label + " · read"}
                onClick={() => mark(read.map((v, j) => (i === j ? !v : v)))}
              >
                {label}
                <time>{["09:42", "09:15", "08:36"][i]}</time>
              </button>
            ))}
          </aside>
        )}
      </section>
      <style>{`.fg-pulsedesk{background:radial-gradient(ellipse at 90% 65%,#235878,transparent 57%),#0b152b;position:relative;isolation:isolate;width:100%;height:100%;container-type:size;min-height:180px;display:grid;place-items:start center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,Arial);color:#ffffff}
.fg-pulsedesk *{box-sizing:border-box}
.fg-pulsedesk section{position:relative;width:92%;margin-top:4%;font-size:min(2.8cqw,3.82cqh,24px)}
.fg-pulsedesk header{display:flex;align-items:center;padding:.72em 1em;gap:.85em;background:#14213b;border-radius:1.2em;box-shadow:0 .6em 2em #0003,inset 0 0 0 1px #fff3}
.fg-pulsedesk svg{width:1.6em;height:1.6em;display:block;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;fill:none}
.fg-pulsedesk header>svg{color:#78edd8}
.fg-pulsedesk b{font:800 1.55em var(--fg-sans,Arial);letter-spacing:-.055em}
.fg-pulsedesk header span{margin-left:auto}
.fg-pulsedesk button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:.65em}
.fg-pulsedesk button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
.fg-pulsedesk button:hover{background:#8882}
.fg-pulsedesk header button{position:relative;background:#78edd8;color:#172125;border-radius:50%}
.fg-pulsedesk header button:hover{background:#78edd8;box-shadow:0 0 0 3px #7776}
.fg-pulsedesk sup{position:absolute;right:-.42em;top:-.25em;background:#bf1c40;color:white;border-radius:2em;padding:.2em .5em;font-weight:800}
.fg-pulsedesk aside{position:absolute;right:0;top:calc(100% + .85em);width:22em;background:#14213b;padding:.8em;border-radius:1.4em;box-shadow:0 1em 2em #0002,inset 0 0 0 1px #fff3;animation:PulseDeskShow .28s ease-out}
.fg-pulsedesk aside div,.fg-pulsedesk aside>button{display:flex;align-items:center;justify-content:space-between;width:100%;gap:.75em;padding:.75em;text-align:left;border-radius:.65em}
.fg-pulsedesk aside div{padding:.1em .7em;font-weight:700}
.fg-pulsedesk aside div button{text-decoration:underline;font-size:.9em}
.fg-pulsedesk aside button[aria-disabled=true]{opacity:.62;cursor:default}
.fg-pulsedesk aside>button:before{content:"";width:.68em;height:.68em;background:#78edd8;border-radius:50%}
.fg-pulsedesk aside>button[aria-pressed=true]:before{background:transparent;border:1px solid currentColor}
.fg-pulsedesk time{margin-left:auto;font-size:.88em}

@keyframes PulseDeskShow{from{opacity:0;transform:translateY(-.7em) scale(.95);transform-origin:top right}}
@media(prefers-reduced-motion:reduce){.fg-pulsedesk aside{animation:none!important}}

.fg-pulsedesk .context{position:absolute;inset:calc(min(4cqw,4cqh) + 5.6em) 4% 6%;font-size:min(3cqw,4.1cqh,26px);isolation:isolate;pointer-events:none}
.fg-pulsedesk .context small{font:650 .95em var(--fg-mono,monospace);letter-spacing:.08em}
.fg-pulsedesk section{margin-top:min(4cqw,4cqh);font-size:min(3.2cqw,4.1cqh,26px)}
.fg-pulsedesk aside{max-height:calc(94cqh - 5.6em);overflow:auto;max-width:100%}
.fg-pulsedesk header button{min-width:28px;min-height:28px}

.fg-pulsedesk .context{color:#78edd8;padding:1em 1.5em;background:linear-gradient(90deg,#101e35,#10234055);border-left:1px solid}
.fg-pulsedesk .context strong{display:block;font-size:2.7em;letter-spacing:-.05em;color:white}
.fg-pulsedesk .context em{font:500 .45em var(--fg-sans,Arial);letter-spacing:0}
.fg-pulsedesk .context div{height:5.2em;display:flex;gap:.45em;align-items:end;margin:.7em 0;border-bottom:1px solid #78edd866;background:repeating-linear-gradient(transparent 0 31%,#fff2 32% 33%)}
.fg-pulsedesk .context i{flex:1;background:linear-gradient(#78edd8,#388ba4);border-radius:2px 2px 0 0}
`}</style>
    </div>
  )
}
