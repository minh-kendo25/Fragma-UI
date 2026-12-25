import { useState } from "react"
export default function PressRoom() {
  const lanes = ["Draft", "Edit", "Live"],
    cards = ["Culture", "Food", "Film", "Sports"]
  const [board, update] = useState([0, 0, 1, 2])
  const [history, save] = useState<number[][]>([])
  const [notice, say] = useState("Tap to advance")

  function move(i: number, to: number) {
    if (!Number.isInteger(i) || i < 0 || i >= cards.length || board[i] === to) return
    if (board.filter((x) => x === to).length >= 2) {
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
    <div className="fg-pressroom">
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
          <strong>Press room · WIP 2</strong>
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
                const data = e.dataTransfer.getData("application/x-pressroom")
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
                      e.dataTransfer.setData("application/x-pressroom", String(i))
                    }
                    onClick={() => move(i, (k + 1) % 3)}
                  >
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
      <style>{`.fg-pressroom{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#291711;background:#fff6e4;--accent:var(--fg-accent,#c53420);--tile:#f1e3c9;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;font-family:Georgia,serif;font-size:1.65em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:0em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .lanes{display:grid;grid-template-columns:repeat(3,1fr);gap:.4em;min-height:8em;margin-bottom:.5em}& .lanes>div{border-top:.22em solid;padding:.35em .1em}& .lanes>div:last-child{border-color:var(--accent)}& .lanes button{width:100%;display:block;font-size:.86em;margin-top:.36em;cursor:grab;text-align:left;padding:.52em .38em}& .lanes>div:last-child button{background:var(--accent);color:var(--ink)}
& .lanes button{animation:PressRoomIn calc(220ms / var(--fg-rate,1)) ease-out}@keyframes PressRoomIn{from{opacity:.3;transform:translateY(-.42em)}}
& .lanes>div{border-bottom:1px solid}& .lanes button{font:650 1em Georgia;box-shadow:0 .14em .2em #3211;transform:rotate(-2deg)}& .lanes button:nth-child(odd){transform:rotate(2deg)}
& section{background:#fffdf3;color:#241e19;box-shadow:0 .45em 1em #0003;padding:1em;border-radius:.2em}
& header{border-bottom:1px dashed;padding-bottom:.55em}
&{background:#bdc7b8}
& header strong{font:900 2em/1 Georgia;letter-spacing:-.06em}
& header{border-bottom:4px double}
& .lanes>div{border:0;border-left:1px solid #2214;padding-left:.3em}
& .lanes button{background:#eee7d8;color:#251c16;border-radius:0;border-bottom:2px solid #28221a}
& .lanes>div:last-child button{background:#ff673c}
& .lanes button:before{content:"";display:block;height:.65em;background:repeating-linear-gradient(#30211160 0 1px,transparent 1px 3px);margin-bottom:.5em}
& section{font-size:min(3.75cqw,5.4cqh,28px);max-height:17.6em}
& header strong{font-size:1.54em}
& section{padding:.8em}
& .lanes button{cursor:grab;transition:box-shadow .18s,rotate .18s,translate .18s}
& .lanes button:hover{translate:0 -.12em;rotate:-2deg;box-shadow:0 .32em .6em #12112b33}
& .lanes button[data-lifted]{opacity:.55;rotate:5deg;cursor:grabbing}
& .lanes>div:focus-within{outline:1px dashed currentColor;outline-offset:1px}
& .lanes button{animation:PressRoomFx0 calc(400ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& section{max-height:16.6em}& .lanes>div:has(button:nth-of-type(4)) button{padding-block:.24em;min-height:1.9em;margin-top:.16em}& .lanes>div:has(button:nth-of-type(4)) button:before{display:none}
}
@keyframes PressRoomFx0{from{translate:0 -45%;rotate:7deg;opacity:.2}60%{translate:0 5%;rotate:-2deg}}
.fg-pressroom section:not([data-motion]) :is(*),.fg-pressroom section:not([data-motion]) *::before,.fg-pressroom section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-pressroom *,.fg-pressroom *::before,.fg-pressroom *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
