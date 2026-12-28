import { useRef, useState } from "react"
export default function PocketTasks() {
  const [tasks, save] = useState([
    { id: 1, title: "Water plants" },
    { id: 2, title: "Call May" },
  ])
  const serial = useRef(3)
  const [text, edit] = useState("")
  const [page, go] = useState(0)
  const [finished, finish] = useState<{ id: number; title: string; slot: number } | null>(null)
  const pages = Math.max(1, Math.ceil(tasks.length / 2))
  return (
    <div className="fg-pockettasks">
      <section>
        <header>
          <strong>Today</strong>
          {pages > 1 && (
            <div className="pages">
              <button
                type="button"
                aria-label="Previous tasks"
                disabled={!page}
                onClick={() => {
                  finish(null)
                  go(page - 1)
                }}
              >
                ‹
              </button>
              <small>
                {page + 1}/{pages}
              </small>
              <button
                type="button"
                aria-label="Next tasks"
                disabled={page + 1 >= pages}
                onClick={() => {
                  finish(null)
                  go(page + 1)
                }}
              >
                ›
              </button>
            </div>
          )}
          <output>{tasks.length} left</output>
        </header>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            if (!text.trim()) return
            save([{ id: serial.current++, title: text.trim() }, ...tasks])
            edit("")
            go(0)
            finish(null)
          }}
        >
          <input
            aria-label="New task"
            value={text}
            maxLength={50}
            placeholder="What’s next?"
            onChange={(e) => edit(e.target.value)}
          />
          <button type="submit" className="on" disabled={!text.trim()}>
            Add
          </button>
        </form>
        <div className="notes">
          {tasks.slice(page * 2, page * 2 + 2).map(({ id, title }, slot) => (
            <div key={id} className="row">
              <span style={title.length > 38 ? { fontSize: ".75em" } : undefined}>{title}</span>
              <button
                type="button"
                aria-label={"Finish " + title}
                onClick={(e) => {
                  const remaining = tasks.filter((t) => t.id !== id)
                  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                    finish({ id, title, slot })
                  save(remaining)
                  go(Math.min(page, Math.max(0, Math.ceil(remaining.length / 2) - 1)))
                  if (e.detail === 0) {
                    const panel = e.currentTarget.closest("section")
                    requestAnimationFrame(() => {
                      const buttons = panel?.querySelectorAll<HTMLButtonElement>(".notes button")
                      const target =
                        buttons?.[slot] ?? buttons?.[0] ?? panel?.querySelector("input")
                      target?.focus({ preventScroll: true })
                    })
                  }
                }}
              >
                ✓
              </button>
            </div>
          ))}
          {!tasks.length && <div className="pt-empty">All done ✓</div>}
          {finished && (
            <div
              key={"done-" + finished.id}
              aria-hidden="true"
              className="finished"
              style={{ top: finished.slot * 50 + "%" }}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) finish(null)
              }}
            >
              <span>{finished.title}</span>
            </div>
          )}
        </div>
      </section>
      <style>{`.fg-pockettasks{width:100%;height:100%;container-type:size;display:grid;place-items:center;overflow:clip;background:#cdacf3;color:#401a4f;--accent:var(--fg-accent,#62248e);
 & *{box-sizing:border-box}
 & section{font:540 min(3.93cqw,5.85cqh,29px)/1.22 var(--fg-sans,system-ui,sans-serif);width:22em;height:15em;border-radius:.2em;box-shadow:.3em .38em #201031;padding:.8em 1em .8em 2.4em;position:relative;transform:rotate(-2deg);background:#fff6d9}
 & section:before{position:absolute;content:"";inset:0 auto 0 .3em;width:1.5em;border-right:1px solid salmon;background:radial-gradient(circle,#a988cc .32em,transparent .36em) 0 0/100% 2em}
 & header,& .row,& .pages{display:flex;align-items:center;justify-content:space-between;gap:.4em}
 & header{height:2.65em;border-bottom:1px solid #c8bdaa}
 & strong{font:italic bold 2em Georgia}
 & small{font-size:.8em}
 & button,& input{font:inherit;color:inherit;background:#fff6fa;border:0;padding:.48em .68em;min-width:0;border-radius:1.4em}
 & input{flex:1;background:#f4e4bf}
 & input::placeholder{color:inherit;opacity:.74}
 & button{cursor:pointer;font-weight:650;min-height:2.2em;min-width:2.2em;transition:transform .13s}
 & button:enabled:hover{box-shadow:inset 0 0 0 1px currentColor}
 & button:active{transform:scale(.96)}
 & button:disabled{opacity:.5;cursor:default}
 & :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
 & .on{background:var(--accent);color:white}
 & .pages button{padding:0;background:#f4e4bf}
 & form{height:3.25em}
 & .notes{position:relative;height:7.4em;overflow:clip}
 & .notes .row,& .finished{height:50%;border-bottom:1px solid #c8bdaa}
 & .notes span{overflow-wrap:anywhere;min-width:0;font-size:.91em}
 & .pt-empty{display:grid;place-items:center;height:100%;font:italic 1.45em Georgia}
 & .finished{position:absolute;inset-inline:0;display:flex;align-items:center;pointer-events:none;background:#fff6d9;transform-origin:right;animation:PocketFold calc(360ms / var(--fg-rate,1)) ease-in forwards}
 & .finished span{position:relative;max-width:84%}
 & .finished span:after{content:"";position:absolute;left:0;top:50%;height:2px;width:100%;background:#ae342a;rotate:-3deg;transform-origin:left;animation:PocketLine calc(130ms / var(--fg-rate,1)) ease-out}
 }
 @keyframes PocketLine{from{transform:scaleX(0)}}
 @keyframes PocketFold{0%,36%{opacity:1;transform:none}100%{opacity:0;transform:perspective(20em) rotateY(76deg)}}
 @media(prefers-reduced-motion:reduce){.fg-pockettasks .finished{display:none;animation:none}.fg-pockettasks button{transition:none}}
 `}</style>
    </div>
  )
}
