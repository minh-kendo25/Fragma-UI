import { useState } from "react"
export default function TipSplit() {
  const [n, set] = useState(15)
  return (
    <div className="fg-tipsplit">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Per person</strong>
          <small>Tip</small>
        </header>
        <div key={"illustration-"+n} className="visual" aria-hidden="true">
          <span
            aria-hidden="true"
            style={{
              background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][1],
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
          <span
            aria-hidden="true"
            style={{
              background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][2],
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
          <span
            aria-hidden="true"
            style={{
              background: ["#ffc692", "#a6e5cf", "#c0bbff", "#ffc8de"][0],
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
        <div className="coins" key={n} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <output className="value">{"$" + (20 * (1 + n / 100)).toFixed(2)}</output>
        <div>$60 bill · 3 people</div>
        <input
          aria-label="Tip"
          type="range"
          min="0"
          max="30"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
        <div className="row">
          <small>0</small>
          <b className="accent">{n} %</b>
          <small>30</small>
        </div>
      </section>
      <style>{`.fg-tipsplit{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#401a4f;background:#ffe1ec;--accent:var(--fg-accent,#62248e);--tile:#fff6fa;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.4em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .accent{color:var(--accent)}
& input{width:100%;accent-color:var(--accent);margin:.8em 0;padding:0}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{float:right;width:8em;display:flex}
& .portrait{width:3.1em;margin-left:-.5em;border:2px solid #ffe1ec}
& .value{font:italic 800 3.3em/1 Georgia;margin-bottom:.15em}
& input{height:1.5em}
& header{border-bottom:1px dashed;padding-bottom:.55em}
& .portrait{display:inline-flex;overflow:hidden;border-radius:50%;width:2.4em;aspect-ratio:1;flex:none}
& .portrait svg{width:100%}
& .visual{width:8em}
& .portrait{width:3em}
& .portrait{animation:TipSplitFx0 calc(340ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .portrait:nth-child(2){animation-delay:55ms}
& .portrait:last-child{animation-delay:105ms}
& section{position:relative}& .coins{position:absolute;right:1em;top:1.2em;width:8em;display:flex;justify-content:space-around;pointer-events:none}& .coins i{width:1.25em;height:1.25em;background:#ffcc44;border:.15em solid #c77e16;border-radius:50%;box-shadow:inset .12em .1em #fff5b9;opacity:0;animation:TipCoin .52s ease-in backwards}& .coins i:nth-child(2){animation-delay:.06s}& .coins i:last-child{animation-delay:.12s}
}
@keyframes TipCoin{0%{opacity:0;transform:translateY(-1em)}25%{opacity:1}80%{opacity:1;transform:translateY(2em) rotateY(350deg)}100%{transform:translateY(2.4em) scale(.3);opacity:0}}
@keyframes TipSplitFx0{45%{translate:0 -.52em;rotate:-6deg}}
.fg-tipsplit section:not([data-motion]) :is(*),.fg-tipsplit section:not([data-motion]) *::before,.fg-tipsplit section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-tipsplit *,.fg-tipsplit *::before,.fg-tipsplit *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
