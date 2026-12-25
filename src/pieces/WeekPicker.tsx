import { useState } from "react"
export default function WeekPicker() {
  const [days, mark] = useState([true, true, false, true, false, false, false])
  const count = days.filter(Boolean).length
  return (
    <div className="fg-weekpicker">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Team sync</strong>
          <small>MON – SUN</small>
        </header>
        <div key={count} className="value">
          {count} / 7
        </div>
        <div>meetings per week</div>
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
      <style>{`.fg-weekpicker{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffaff;background:radial-gradient(ellipse at 90% 10%,#ffd4fc59,transparent 60%),radial-gradient(circle at 5% 90%,#ee608644,transparent 45%),#2e1557;--accent:var(--fg-accent,#ffd4fc);--tile:#ffffff1f;--ink:#371749;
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
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& .meter{height:.58em;background:var(--tile);border-radius:1em;overflow:hidden;margin:.65em 0}& .meter i{display:block;height:100%;background:var(--accent);transition:width calc(300ms / var(--fg-rate,1)) ease-out}& button{border-radius:50%;width:2.38em;aspect-ratio:1;padding:0}
& button{border-radius:.4em;aspect-ratio:auto;height:3.2em;border-top:3px solid #fff9}
& .meter{display:none}
& .value{display:inline-block;margin-right:.3em;font-size:3.3em}
& .value+div{display:inline-block}
& .row{margin-top:.8em;align-items:end;height:5em}
& .row button{height:5em;clip-path:inset(40% 0 0 round .55em);padding-top:2em;border-radius:.55em}
& .row button[aria-pressed=true]{clip-path:inset(0 round .55em);background:linear-gradient(var(--accent),#cb8eec)}

& .value{animation:WeekPickerFx0 calc(330ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& .row button{transition:clip-path .18s ease-out;position:relative}
& .row button[aria-pressed=true]:after{content:"";position:absolute;bottom:.55em;left:42%;border-radius:50%;background:currentColor;width:.38em;height:.38em}
& .row button[aria-pressed=true]:after{animation:WeekPickerFx134 calc(350ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes WeekPickerFx0{from{transform:perspective(28em) rotateX(-82deg);opacity:.35}70%{transform:perspective(28em) rotateX(7deg)}}
@keyframes WeekPickerFx134{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
.fg-weekpicker section:not([data-motion]) :is(*),.fg-weekpicker section:not([data-motion]) *::before,.fg-weekpicker section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-weekpicker *,.fg-weekpicker *::before,.fg-weekpicker *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
