import { useState } from "react"
export default function MentionPeek() {
  const [n, set] = useState(0)
  const rows = ["Mai · @you check copy?", "Tao · @you new lead", "Jin · @you PR ready"]

  return (
    <div className="fg-mentionpeek">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Mentions</strong>
          <small>0{n + 1} / 03</small>
        </header>
        <div key={"illustration-"+n} className="visual" aria-hidden="true">
          @
        </div>
        <div className="row">
          <button type="button" onClick={() => set(0)} aria-pressed={n === 0}>
            Design
          </button>
          <button type="button" onClick={() => set(1)} aria-pressed={n === 1}>
            Sales
          </button>
          <button type="button" onClick={() => set(2)} aria-pressed={n === 2}>
            Dev
          </button>
        </div>

        <div key={n} className="tile" role="status">
          <b key={n}>{["M", "T", "J"][n]}</b>
          <span>{rows[n]}</span>
        </div>
      </section>
      <style>{`.fg-mentionpeek{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.55em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .tile{background:var(--tile);padding:.62em;border-radius:.6em}
& .row>*{flex:1;text-align:center}
& .tile{display:flex;align-items:center;gap:.8em;margin-top:.8em;padding:1em}& .tile span{min-width:0;overflow-wrap:anywhere}& .tile b{display:grid;place-items:center;background:var(--accent);color:var(--ink);flex:0 0 2.4em;width:2.4em;aspect-ratio:1;line-height:1;border-radius:50%;font-size:1.4em;animation:MentionPeekPop calc(240ms / var(--fg-rate,1)) ease-out}@keyframes MentionPeekPop{from{transform:scale(.72)}}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .visual{float:left;font:900 7.6em/.9 Georgia;color:var(--accent);transform:rotate(-14deg);margin-right:.09em}
& .tile{margin-top:1em;min-height:4em;border-radius:.3em 1em 1em 1em}
& .row{gap:.15em}
& .row button{padding:.4em}

& .tile{animation:MentionPeekFx0 calc(350ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .visual{animation:MentionPeekFx78 calc(470ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes MentionPeekFx0{from{opacity:.2;transform:scale(.7) rotate(-3deg)}}
@keyframes MentionPeekFx78{from{rotate:-85deg;scale:.45}65%{rotate:10deg}}
.fg-mentionpeek section:not([data-motion]) :is(*),.fg-mentionpeek section:not([data-motion]) *::before,.fg-mentionpeek section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-mentionpeek *,.fg-mentionpeek *::before,.fg-mentionpeek *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
