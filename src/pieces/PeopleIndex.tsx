import { useState } from "react"
export default function PeopleIndex() {
  const [n, set] = useState(0)
  const rows = ["Design · Tokyo", "Operations · Seoul", "Product · Hanoi"]

  return (
    <div className="fg-peopleindex">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Directory</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div className="visual" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <span
                data-active={n === i}
                aria-hidden="true"
                style={{
                  background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][i],
                }}
                className="portrait"
              >
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <circle cx="50" cy="49" r="26" fill="#ffe3c3" />
                  <path
                    d="M9 100Q20 68 50 69Q80 68 92 100M22 49Q14 9 49 11T78 51L60 30Q46 46 22 49"
                    fill="#26213b"
                  />
                  <path
                    stroke="#241e36"
                    fill="none"
                    strokeWidth="4"
                    d="M43 48v5m16-5v5M45 60q5 5 10 0"
                  />
                </svg>
              </span>
            </div>
          ))}
        </div>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            May
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Ben
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Tuan
          </button>
        </div>

        <div key={n} className="tile" role="status">
          <b key={n}>{["M", "B", "T"][n]}</b>
          <span>{rows[n]}</span>
        </div>
      </section>
      <style>{`.fg-peopleindex{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#401a4f;background:#ffe1ec;--accent:var(--fg-accent,#62248e);--tile:#fff6fa;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.4em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}
& .tile{display:flex;align-items:center;gap:.8em;margin-top:.8em;padding:1em}& .tile b{display:grid;place-items:center;background:var(--accent);color:var(--ink);width:2.4em;height:2.4em;border-radius:50%;font-size:1.4em;animation:PeopleIndexPop calc(240ms / var(--fg-rate,1)) ease-out}@keyframes PeopleIndexPop{from{transform:scale(.72)}}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .portrait{display:inline-flex;overflow:hidden;border-radius:50%;width:2.4em;aspect-ratio:1;flex:none}
& .portrait svg{width:100%}
& .visual{display:flex;justify-content:center;gap:1.6em;margin-bottom:.4em}
& .portrait{width:5em;transform:scale(.72);transition:transform .3s}
& .portrait[data-active=true]{transform:scale(1);outline:2px solid var(--accent);outline-offset:2px}
& .tile{padding:.4em;justify-content:center}
& .tile b{display:none}
& .visual>div:nth-child(2) svg path:first-of-type{fill:#a04d21}
& .visual>div:last-child svg path:first-of-type{fill:#2549ad}
& .tile{animation:PeopleIndexFx0 calc(350ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .tile{background:#fffb;border:1px solid #fff;border-radius:.45em;box-shadow:0 .2em .4em #71284f22}
& .portrait[data-active=true]{box-shadow:0 .4em .9em #932b6440}
& .portrait[data-active=true]{animation:PeopleIndexFx88 calc(490ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes PeopleIndexFx0{from{opacity:.2;transform:rotateX(-42deg)}}
@keyframes PeopleIndexFx88{from{transform:perspective(15em) rotateY(100deg) scale(.72)}70%{transform:rotateY(-15deg) scale(1.05)}}
.fg-peopleindex section:not([data-motion]) :is(*),.fg-peopleindex section:not([data-motion]) *::before,.fg-peopleindex section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-peopleindex *,.fg-peopleindex *::before,.fg-peopleindex *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
