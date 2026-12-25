import { useState } from "react"
export default function OfficeWeek() {
  const [days, mark] = useState([true, true, false, true, false, false, false])
  const count = days.filter(Boolean).length
  return (
    <div className="fg-officeweek">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Attendance</strong>
          <small>MON – SUN</small>
        </header>
        <div className="visual" aria-hidden="true">
          {days.map((v, i) => (
            <i key={i} style={{ height: v ? "4.8em" : "1.2em", opacity: v ? 1 : 0.35 }} />
          ))}
        </div>
        <div key={count} className="value">
          {count} / 7
        </div>
        <div>days on site</div>
        <div className="meter">
          <i style={{ width: (count * 100) / 7 + "%" }} />
        </div>
        <div className="row">
          {days.map((v, i) => (
            <button
              type="button"
              key={i}
              aria-label={
                ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i]
              }
              aria-pressed={v}
              onClick={() => mark(days.map((a, j) => (i === j ? !a : a)))}
            >
              {"MTWTFSS"[i]}
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-officeweek{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#f4fff8;background:#073f36;--accent:var(--fg-accent,#fff3bc);--tile:#195347;--ink:#132c25;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.9em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& button{border-radius:50%;width:2.38em;aspect-ratio:1;padding:0}
& .visual{pointer-events:none;line-height:1}& .visual svg{width:100%;height:auto;max-height:100%;display:block;overflow:visible}
& .value{font-size:3.4em}
& .visual{float:right;display:flex;gap:.3em;align-items:end;height:5em}
& .visual i{width:1.25em;border-radius:.1em .1em 0 0;background:repeating-linear-gradient(0deg,var(--accent) 0 .4em,transparent .4em .6em);transition:height .28s}
& .meter{clear:both;height:1px;margin:1em 0}
& .value{line-height:1.04}
& .visual i{transform-origin:bottom}
& .row button[aria-pressed=true]{box-shadow:0 0 0 .18em #ffef9233}
& .row button[aria-pressed=true]{animation:OfficeWeekFx0 calc(310ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .value{animation:OfficeWeekFx92 calc(290ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes OfficeWeekFx0{from{scale:.82;opacity:0}48%{scale:.89;opacity:1}72%{scale:1.08}}
@keyframes OfficeWeekFx92{from{transform:translateY(-.38em) rotateX(65deg);opacity:.25}65%{transform:translateY(.05em)}}
.fg-officeweek section:not([data-motion]) :is(*),.fg-officeweek section:not([data-motion]) *::before,.fg-officeweek section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-officeweek *,.fg-officeweek *::before,.fg-officeweek *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
