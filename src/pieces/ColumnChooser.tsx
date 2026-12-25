import { useState } from "react"
export default function ColumnChooser() {
  const [shown, toggle] = useState([true, true, false])
  const labels = ["City", "Tier", "Days"]
  return (
    <div className="fg-columnchooser">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Members</strong>
        </header>
        <div className="row">
          {labels.map((x, i) => (
            <button
              type="button"
              key={x}
              aria-pressed={shown[i]}
              onClick={() => toggle(shown.map((a, j) => (i === j ? !a : a)))}
            >
              {x}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              {labels.map((x, i) => shown[i] && <th key={x}>{x}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ["May", "Tokyo", "Pro", "8"],
              ["Tim", "Paris", "Free", "21"],
              ["Lin", "Seoul", "Pro", "17"],
            ].map(([x, ...data]) => (
              <tr key={x}>
                <td>{x}</td>
                {data.map((y, i) => shown[i] && <td key={i}>{y}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <style>{`.fg-columnchooser{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fffafa;background:#151b34;--accent:var(--fg-accent,#ff9766);--tile:#262f4b;--ink:#301607;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:clip;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.42em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& table{width:100%;text-align:left;margin-top:1em}& td{padding:.35em 0;border-top:1px solid #8886}
& table{font:inherit;color:inherit;font-size:.92em;border-spacing:0}& th,& td{padding:.22em .12em}
& th{color:var(--accent);font:700 1em monospace}
& table{background:#0003;border-left:3px solid var(--accent)}
& td{padding:.65em .4em}
& .row button{border:1px solid #fff5;border-radius:2em}
& header strong{font-size:1.8em;letter-spacing:-.06em}

& tbody td:not(:first-child){animation:ColumnChooserFx0 calc(360ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;transform-origin:left}
& button[aria-pressed=true]{animation:ColumnChooserFx88 calc(290ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
}
@keyframes ColumnChooserFx0{from{opacity:0;transform:perspective(12em) rotateY(78deg)}}
@keyframes ColumnChooserFx88{from{scale:.74;opacity:.4}58%{scale:1.11}82%{scale:.96}}
.fg-columnchooser section:not([data-motion]) :is(*),.fg-columnchooser section:not([data-motion]) *::before,.fg-columnchooser section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-columnchooser *,.fg-columnchooser *::before,.fg-columnchooser *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
