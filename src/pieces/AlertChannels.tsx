import { useState } from "react"
export default function AlertChannels() {
  const rows = ["Mentions", "Replies", "Deploys"],
    cols = ["Mail", "Push", "Chat"]
  const [flags, set] = useState([true, true, false, false, true, false, false, true, true])
  return (
    <div className="fg-alertchannels">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Notify me</strong>
          <output>{flags.filter(Boolean).length} / 9</output>
        </header>
        <div className="matrix">
          <span />
          {cols.map((x) => (
            <small key={x}>{x}</small>
          ))}
          {rows.map((x, i) => (
            <div key={x}>
              <b>{x}</b>
              {cols.map((y, j) => {
                let k = i * 3 + j
                return (
                  <button
                    type="button"
                    key={y}
                    aria-label={x + " " + y}
                    aria-pressed={flags[k]}
                    onClick={() => set(flags.map((a, l) => (l === k ? !a : a)))}
                  >
                    {flags[k] ? "✓" : "–"}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </section>
      <style>{`.fg-alertchannels{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffaff;background:radial-gradient(ellipse at 90% 10%,#ffd4fc59,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#2e1557;--accent:var(--fg-accent,#ffd4fc);--tile:#ffffff1f;--ink:#371749;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;border:1px solid #ffffff55;border-radius:1.5em;padding:1em;background:#ffffff0d;box-shadow:inset 0 1px 1px #ffffff75,0 .7em 1em #10102030;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.1em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .matrix{display:grid;grid-template-columns:1.55fr repeat(3,1fr);gap:.42em;align-items:center;text-align:center}& .matrix div{display:contents}& .matrix b{text-align:left;font-weight:550} & button{padding:.25em}
& .matrix button{border-radius:2em;min-height:1.6em}
& .matrix button{background:#241432;border-radius:.6em;box-shadow:0 .21em #18092d;min-height:2.6em}
& .matrix button[aria-pressed=true]{background:linear-gradient(145deg,#fff,var(--accent));box-shadow:0 .2em #c186d0,0 0 1em #f6aaff50}
& .matrix button:active{transform:translateY(.16em)}
& .matrix{gap:.55em}

& .matrix button[aria-pressed=true]{animation:AlertChannelsFx0 calc(370ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .matrix button[aria-pressed=true]{position:relative;overflow:hidden}
& .matrix button[aria-pressed=true]::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 30%,#fff9,transparent 65%);translate:120% 0}
& .matrix button[aria-pressed=true]::after{animation:AlertChannelsFx101 calc(620ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes AlertChannelsFx0{0%{scale:.86}45%{scale:1.09;box-shadow:0 0 1.6em #ffc8ff}80%{scale:.96}}
@keyframes AlertChannelsFx101{from{translate:-120% 0}to{translate:120% 0}}
.fg-alertchannels section:not([data-motion]) :is(*),.fg-alertchannels section:not([data-motion]) *::before,.fg-alertchannels section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-alertchannels *,.fg-alertchannels *::before,.fg-alertchannels *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
