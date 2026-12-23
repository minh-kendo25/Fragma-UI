import { useRef, useState } from "react"
export default function FieldJournal() {
  const [unreadOnly, filter] = useState(false)
  const [open, toggle] = useState(false)
  const [read, mark] = useState([false, false, true])
  const trigger = useRef<HTMLButtonElement>(null)
  const count = read.filter((v) => !v).length
  return (
    <div
      className="fg-fieldjournal"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) toggle(false)
      }}
    >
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
            <path d="M2 19L10 5L15 13L18 9L23 19Z" />
          </svg>
          <b>Field</b>
          <span>Journal</span>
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
              <button type="button" aria-pressed={unreadOnly} onClick={() => filter(!unreadOnly)}>
                {unreadOnly ? "Show all" : count + " unread"}
              </button>
              <button
                type="button"
                aria-disabled={!count}
                onClick={() => mark(read.map(() => true))}
              >
                Mark all read
              </button>
            </div>
            {["New field note", "Trail updated", "Map shared"].map((label, i) =>
              unreadOnly && read[i] ? null : (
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
              ),
            )}
            {unreadOnly && !count && <div role="status">All caught up</div>}{" "}
          </aside>
        )}
      </section>
      <style>{`.fg-fieldjournal{background:radial-gradient(ellipse at 15% 90%,#82994c,transparent 62%),linear-gradient(140deg,#0a201f,#4c7659);position:relative;isolation:isolate;width:100%;height:100%;container-type:size;min-height:180px;display:grid;place-items:start center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,Arial);color:#ffffff}
.fg-fieldjournal *{box-sizing:border-box}
.fg-fieldjournal section{position:relative;width:92%;margin-top:4%;font-size:min(2.8cqw,3.82cqh,24px)}
.fg-fieldjournal header{display:flex;align-items:center;padding:.72em 1em;gap:.85em;background:#153f36;border-radius:4em;box-shadow:0 .6em 2em #0003,inset 0 0 0 1px #fff3}
.fg-fieldjournal svg{width:1.6em;height:1.6em;display:block;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;fill:none}
.fg-fieldjournal header>svg{color:#e5f593}
.fg-fieldjournal b{font:italic 700 1.9em var(--fg-serif,Georgia);letter-spacing:-.055em}
.fg-fieldjournal header span{margin-left:auto}
.fg-fieldjournal button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:.65em}
.fg-fieldjournal button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
.fg-fieldjournal button:hover{background:#8882}
.fg-fieldjournal header button{position:relative;background:#e5f593;color:#172125;border-radius:50%}
.fg-fieldjournal header button:hover{background:#e5f593;box-shadow:0 0 0 3px #7776}
.fg-fieldjournal sup{position:absolute;right:-.42em;top:-.25em;background:#bf1c40;color:white;border-radius:2em;padding:.2em .5em;font-weight:800}
.fg-fieldjournal aside{position:absolute;right:0;top:calc(100% + .85em);width:26em;background:#153f36;padding:.8em;border-radius:1.4em;box-shadow:0 1em 2em #0002,inset 0 0 0 1px #fff3;animation:FieldJournalShow .28s ease-out}
.fg-fieldjournal aside div,.fg-fieldjournal aside>button{display:flex;align-items:center;justify-content:space-between;width:100%;gap:.75em;padding:.75em;text-align:left;border-radius:.65em}
.fg-fieldjournal aside div{padding:.1em .7em;font-weight:700}
.fg-fieldjournal aside div button{text-decoration:underline;font-size:.9em}
.fg-fieldjournal aside button[aria-disabled=true]{opacity:.62;cursor:default}
.fg-fieldjournal aside>button:before{content:"";width:.68em;height:.68em;background:#e5f593;border-radius:50%}
.fg-fieldjournal aside>button[aria-pressed=true]:before{background:transparent;border:1px solid currentColor}
.fg-fieldjournal time{margin-left:auto;font-size:.88em}
.fg-fieldjournal aside>button{background:#ffffff12;margin-top:.4em}
@keyframes FieldJournalShow{from{opacity:0;translate:2em 0}}
@media(prefers-reduced-motion:reduce){.fg-fieldjournal aside{animation:none!important}}`}</style>
    </div>
  )
}
