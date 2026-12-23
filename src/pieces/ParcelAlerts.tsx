import { useRef, useState } from "react"
export default function ParcelAlerts() {
  const [open, toggle] = useState(false)
  const [read, mark] = useState([false, false, true])
  const trigger = useRef<HTMLButtonElement>(null)
  const count = read.filter((v) => !v).length
  return (
    <div
      className="fg-parcelalerts"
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
            <path d="M3 7l9 -4 9 4v10l-9 4 -9 -4Z M3 7l9 5 9 -5M12 12v9" />
          </svg>
          <b>Parcel</b>
          <span>Orders</span>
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
            {["Package delivered", "Courier assigned", "Return approved"].map((label, i) => (
              <button
                type="button"
                key={label}
                aria-pressed={read[i]}
                aria-label={label + " · read"}
                onClick={() => mark(read.map((v, j) => (i === j ? !v : v)))}
              >
                <span>
                  <b>#{[182, 176, 155][i]}</b>　{label}
                </span>
                <time>{["09:42", "09:15", "08:36"][i]}</time>
              </button>
            ))}
          </aside>
        )}
      </section>
      <style>{`.fg-parcelalerts{background:repeating-linear-gradient(135deg,#ffcfa6 0 3em,#ffdab8 3em 6em);position:relative;isolation:isolate;width:100%;height:100%;container-type:size;min-height:180px;display:grid;place-items:start center;overflow:hidden;font:500 14px/1.3 var(--fg-sans,Arial);color:#301d18}
.fg-parcelalerts *{box-sizing:border-box}
.fg-parcelalerts section{position:relative;width:92%;margin-top:4%;font-size:min(2.8cqw,3.82cqh,24px)}
.fg-parcelalerts header{display:flex;align-items:center;padding:.72em 1em;gap:.85em;background:#ffede0;border-radius:.35em;box-shadow:0 .32em #301d18,0 0 0 2px #301d18}
.fg-parcelalerts svg{width:1.6em;height:1.6em;display:block;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;fill:none}
.fg-parcelalerts header>svg{color:#fe602d}
.fg-parcelalerts b{font:800 1.55em var(--fg-sans,Arial);letter-spacing:-.055em}
.fg-parcelalerts header span{margin-left:auto}
.fg-parcelalerts button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:.65em}
.fg-parcelalerts button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
.fg-parcelalerts button:hover{background:#8882}
.fg-parcelalerts header button{position:relative;background:#fe602d;color:#172125;border-radius:50%}
.fg-parcelalerts header button:hover{background:#fe602d;box-shadow:0 0 0 3px #7776}
.fg-parcelalerts sup{position:absolute;right:-.42em;top:-.25em;background:#bf1c40;color:white;border-radius:2em;padding:.2em .5em;font-weight:800}
.fg-parcelalerts aside{position:absolute;right:0;top:calc(100% + .85em);width:100%;background:#ffede0;padding:.8em;border-radius:.35em;box-shadow:0 1em 2em #0002,inset 0 0 0 1px #301d18;animation:ParcelAlertsShow .28s ease-out}
.fg-parcelalerts aside div,.fg-parcelalerts aside>button{display:flex;align-items:center;justify-content:space-between;width:100%;gap:.75em;padding:.75em;text-align:left;border-radius:.65em}
.fg-parcelalerts aside div{padding:.1em .7em;font-weight:700}
.fg-parcelalerts aside div button{text-decoration:underline;font-size:.9em}
.fg-parcelalerts aside button[aria-disabled=true]{opacity:.62;cursor:default}
.fg-parcelalerts aside>button:before{content:"";width:.68em;height:.68em;background:#fe602d;border-radius:0}
.fg-parcelalerts aside>button[aria-pressed=true]:before{background:transparent;border:1px solid currentColor}
.fg-parcelalerts time{margin-left:auto;font-size:.88em}
.fg-parcelalerts aside>button{border-top:1px dashed #301d1866;border-radius:0}
@keyframes ParcelAlertsShow{from{opacity:0;clip-path:inset(0 0 100%)}}
@media(prefers-reduced-motion:reduce){.fg-parcelalerts aside{animation:none!important}}`}</style>
    </div>
  )
}
