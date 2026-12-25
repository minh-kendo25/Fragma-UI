import { useState, useRef } from "react"
export default function TrashTray() {
  const files = ["photos.zip", "notes.txt", "draft.fig"]
  const [chosen, choose] = useState<number[]>([])
  const [removed, remove] = useState<number[]>([])
  const [batch, feed] = useState<number[]>([])
  const undo = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLInputElement>(null)
  return (
    <div className="fg-trashtray">
      <section aria-label="Downloads">
        <header>
          <strong>Downloads</strong>
          <output>
            {chosen.length
              ? chosen.length + " selected"
              : removed.length
                ? removed.length + " in trash"
                : "Select files"}
          </output>
        </header>
        <div className="shelf">
          {files.map((file, i) => (
            <label key={file} data-gone={removed.includes(i)} data-pick={chosen.includes(i)}>
              <input
                ref={i === 0 ? first : undefined}
                type="checkbox"
                disabled={removed.includes(i)}
                checked={chosen.includes(i)}
                onChange={(e) =>
                  choose(e.target.checked ? [...chosen, i] : chosen.filter((v) => v !== i))
                }
              />
              <span className="paper">
                <svg viewBox="0 0 100 64" aria-hidden="true">
                  {i === 0 ? (
                    <>
                      <rect x="7" y="2" width="86" height="60" rx="6" fill="#98b3ff" />
                      <circle cx="68" cy="20" r="10" fill="#fff8ac" />
                      <path fill="#333e89" d="M7 54L35 18 72 62H14Q7 62 7 54" />
                      <path d="M35 62L71 34 93 48V56Q93 62 87 62" fill="#ff875c" />
                    </>
                  ) : i === 1 ? (
                    <>
                      <path
                        stroke="#212531"
                        strokeWidth="5"
                        d="M11 9H48M11 23H88M11 35H81M11 47H63"
                      />
                      <path stroke="#f87246" strokeWidth="6" d="M11 58H78" />
                    </>
                  ) : (
                    <>
                      <rect x="8" y="2" width="54" height="60" rx="26" fill="#ff6c39" />
                      <circle cx="64" cy="32" r="29" fill="#683ae2" />
                      <path fill="#ffbddc" d="M35 32Q35 9 55 5Q69 31 55 59Q35 55 35 32" />
                    </>
                  )}
                </svg>
                {file}
              </span>
            </label>
          ))}
          {removed.length === 3 && <b>Tray cleared</b>}
        </div>
        <div className="machine">
          <div className="slot" aria-hidden="true" />
          <div className="tray-controls">
            <i aria-hidden="true" />
            <button
              type="button"
              ref={undo}
              disabled={!removed.length && !chosen.length}
              onClick={() => {
                remove([])
                choose([])
                feed([])
                requestAnimationFrame(() => first.current?.focus({ preventScroll: true }))
              }}
            >
              {removed.length ? "Restore all" : "Reset"}
            </button>
            <button
              type="button"
              className="cut"
              disabled={!chosen.length}
              onClick={() => {
                feed(chosen)
                remove([...removed, ...chosen])
                choose([])
                undo.current?.focus()
              }}
            >
              Trash ({chosen.length})
            </button>
          </div>
          <div className="bits" key={removed.length} aria-hidden="true">
            {batch.length > 0 &&
              Array.from({ length: 19 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    animationDelay: 260 + (i % 4) * 45 + "ms",
                    background: ["#fff9e8", "#ff7955", "#aaaaff"][i % 3],
                  }}
                />
              ))}
          </div>
        </div>
      </section>
      <style>{`.fg-trashtray{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 28%,#fff1c7,#e7c8a1);color:#231f1b;
 & *{box-sizing:border-box}
 & section{width:min(100cqw,156cqh);aspect-ratio:1.56;position:relative;font:650 min(3.7cqw,5.77cqh)/1.2 var(--fg-sans,system-ui,sans-serif)}
 & header{display:flex;justify-content:space-between;align-items:center;position:absolute;inset:5% 7% auto}
 & strong{font-size:1.65em;letter-spacing:-.065em}
 & output{font:650 .87em monospace}
 & .shelf{position:absolute;inset:15% 3% 36%;padding:0 5%;overflow:clip;overflow-clip-margin:0;clip-path:inset(-28% -10% 0);display:flex;justify-content:space-around;align-items:end}
 & label{width:30%;height:75.51%;position:relative;cursor:pointer;transform:rotate(-7deg)}
 & label:nth-child(2){transform:translateY(-7%) rotate(2deg)}
 & label:nth-child(3){transform:rotate(8deg)}
 & input{position:absolute;inset:0;width:100%;height:88%;cursor:pointer;opacity:0;z-index:1;margin:0}
 & .paper{display:flex;background:#fffefa;flex-direction:column;align-items:center;border-radius:.45em .45em 0 0;padding:.7em .5em;height:115%;gap:.44em;font:700 .92em monospace;box-shadow:0 .22em .9em #602e1c38;transition:translate .36s cubic-bezier(.17,.82,.24,1.25),background .22s}
 & svg{width:90%;height:3.3em}
 & label:hover .paper{translate:0 -3%}
 & label[data-pick=true] .paper{background:#fff4e8;translate:0 -6%;box-shadow:0 0 0 .22em #e54214,0 .6em 1em #8c431f55}
 & label[data-pick=true] .paper:before{content:"✓";position:absolute;right:-.36em;top:.12em;background:#232226;color:white;display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%}
 & input:focus-visible+.paper{outline:.22em solid #3531ba;outline-offset:.25em}
 & label[data-gone=true]{pointer-events:none}
 & label[data-gone=true] .paper{translate:0 110%;transition:translate .34s ease-in}
 & .shelf b{position:absolute;align-self:center;font:italic 2em Georgia;animation:trayAppear .3s .32s backwards}
 & .machine{position:absolute;inset:59% 5% auto;height:32%;border-radius:1em;background:linear-gradient(#5c5a59,#232327 28%);padding:.48em .8em;box-shadow:inset 0 1px 1px #fff7,0 .36em #171618,0 .82em 1.1em #66422866}
 & .slot{height:.48em;background:#0d0c11;box-shadow:0 1px #fff5;border-radius:1em}
 & .tray-controls{display:flex;gap:.6em;align-items:center;margin-top:.62em}
 & .tray-controls i{height:1.35em;width:16%;background:repeating-linear-gradient(90deg,#111 0 .18em,#49494c .22em .36em);margin-right:auto}
 & button{cursor:pointer;font:inherit;color:white;background:#39383c;border:1px solid #ffffff30;border-radius:.62em;height:2.62em;padding:0 .88em;transition:transform .15s}
 & button.cut{background:var(--fg-accent,#ff7041);color:#191619;font-weight:800;box-shadow:inset 0 .12em #ffffff50,0 .2em #aa391b}
 & button:disabled{cursor:default;color:#c8c5c4}
 & button.cut:disabled{color:#532415;background:#ef946f}
 & button:enabled:hover{transform:translateY(-.12em)}
 & button:active{transform:translateY(.1em)}
 & button:focus-visible{outline:2px solid white;outline-offset:2px}
 & .bits{position:absolute;inset:106% 9% auto;display:flex;justify-content:space-evenly;height:21%;pointer-events:none;overflow:hidden}
 & .bits i{width:4%;animation:trayBits .6s both}
}
@keyframes trayBits{from{transform:translateY(-110%)}to{transform:translateY(120%) rotate(15deg)}}
@keyframes trayAppear{from{opacity:0;translate:0 10%}}
@media(prefers-reduced-motion:reduce){.fg-trashtray *{transition:none!important;animation:none!important}.fg-trashtray .bits{display:none}}`}</style>
    </div>
  )
}
