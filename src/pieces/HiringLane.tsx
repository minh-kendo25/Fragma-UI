import { useState } from "react"
export default function HiringLane() {
  const lanes = ["New", "Call", "Offer"],
    cards = ["Lena", "Robin", "Mai", "Ari"]
  const [board, update] = useState([0, 0, 1, 2])
  const [history, save] = useState<number[][]>([])
  const [notice, say] = useState("Tap to advance")

  function move(i: number, to: number) {
    if (!Number.isInteger(i) || i < 0 || i >= cards.length || board[i] === to) return
    if (board.filter((x) => x === to).length >= 4) {
      say("Lane full")
      return
    }
    save([...history.slice(-19), board])
    const focused = document.activeElement
    if (focused instanceof HTMLButtonElement && focused.draggable) {
      const lanesRoot = focused.closest(".lanes")
      requestAnimationFrame(() =>
        lanesRoot
          ?.querySelector<HTMLButtonElement>('[data-card="' + i + '"]')
          ?.focus({ preventScroll: true }),
      )
    }
    update(board.map((v, k) => (i === k ? to : v)))
    say(cards[i] + " → " + lanes[to])
  }
  return (
    <div className="fg-hiringlane">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onDropCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Hiring</strong>
          <button
            type="button"
            onClick={() => {
              update(history.at(-1)!)
              save(history.slice(0, -1))
              say("Undone")
            }}
            disabled={!history.length}
          >
            Undo
          </button>
        </header>
        <div
          className="lanes"
          onDragStart={(e) => {
            const card = e.target as HTMLElement
            card.dataset.lifted = "true"
          }}
          onDragEnd={(e) => {
            delete (e.target as HTMLElement).dataset.lifted
          }}
        >
          {lanes.map((lane, k) => (
            <div
              key={lane}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = "move"
              }}
              onDrop={(e) => {
                e.preventDefault()
                const data = e.dataTransfer.getData("application/x-hiringlane")
                if (data) move(Number(data), k)
              }}
            >
              <small>
                {lane} · {board.filter((v, i) => v === k).length}
              </small>
              {cards.map((label, i) =>
                board[i] === k ? (
                  <button
                    type="button"
                    key={label}
                    draggable
                    data-card={i}
                    onDragStart={(e) =>
                      e.dataTransfer.setData("application/x-hiringlane", String(i))
                    }
                    onClick={() => move(i, (k + 1) % 3)}
                  >
                    <span aria-hidden="true">{label[0]}</span>
                    {label}
                  </button>
                ) : null,
              )}
            </div>
          ))}
        </div>
        <div className="row">
          <small role="status">{notice}</small>
          <small>{board.filter((v) => v === 2).length}/4</small>
        </div>
      </section>
      <style>{`.fg-hiringlane{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#162421;background:#f9f8f4;--accent:var(--fg-accent,#00735e);--tile:#e2ebe5;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.22em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .lanes{display:grid;grid-template-columns:repeat(3,1fr);gap:.4em;min-height:8em;margin-bottom:.5em}& .lanes>div{border-top:.22em solid;padding:.35em .1em}& .lanes>div:last-child{border-color:var(--accent)}& .lanes button{width:100%;display:block;font-size:.86em;margin-top:.36em;cursor:grab;text-align:left;padding:.52em .38em}& .lanes>div:last-child button{background:var(--accent);color:var(--ink)}
& .lanes button{animation:HiringLaneIn calc(220ms / var(--fg-rate,1)) ease-out}@keyframes HiringLaneIn{from{opacity:.3;transform:translateY(-.42em)}}
& .lanes button{display:flex;align-items:center;gap:.3em;border-radius:2em}& .lanes span{display:grid;place-items:center;width:1.45em;height:1.45em;border-radius:50%;background:#fff9;color:#122044}
& .lanes>div{border:none;background:var(--tile);padding:.3em;border-radius:.52em}
& .lanes button{background:#fff;box-shadow:0 .18em .15em #0001}
& .lanes button b{background:#ffd69a;color:#111;border-radius:50%}
& .lanes>div:nth-child(2){background:#ffdebd}
& .lanes>div:last-child{background:#9ee7bf}
& header strong{font-size:1.8em;letter-spacing:-.06em}

& .lanes button{cursor:grab;transition:box-shadow .18s,rotate .18s,translate .18s}
& .lanes button:hover{translate:0 -.12em;rotate:-2deg;box-shadow:0 .32em .6em #12112b33}
& .lanes button[data-lifted]{opacity:.55;rotate:5deg;cursor:grabbing}
& .lanes>div:focus-within{outline:1px dashed currentColor;outline-offset:1px}
& .lanes button{animation:HiringLaneFx0 calc(400ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& section{max-height:16.6em}& .lanes>div:has(button:nth-of-type(4)) button{padding-block:.24em;min-height:1.9em;margin-top:.16em}& .lanes>div:has(button:nth-of-type(4)) button:before{display:none}
}
@keyframes HiringLaneFx0{from{transform:perspective(16em) rotateY(-65deg);opacity:.2}68%{transform:rotateY(9deg)}}
.fg-hiringlane section:not([data-motion]) :is(*),.fg-hiringlane section:not([data-motion]) *::before,.fg-hiringlane section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-hiringlane *,.fg-hiringlane *::before,.fg-hiringlane *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
