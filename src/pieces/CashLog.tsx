import { useState } from "react"
export default function CashLog() {
  const rows = [
    ["Rent", -600],
    ["Design", 2100],
    ["Travel", -180],
    ["Food", -120],
    ["Sales", 810],
    ["Phone", -45],
  ] as const
  const [asc, sort] = useState(false)
  const [page, go] = useState(0)
  const sorted = [...rows].sort((a, b) => (asc ? a[1] - b[1] : b[1] - a[1]))
  return (
    <div className="fg-cashlog">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>Ledger</strong>
          <small>Page {page + 1} / 2</small>
        </header>
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col" aria-sort={asc ? "ascending" : "descending"}>
                <button
                  type="button"
                  onClick={() => {
                    sort(!asc)
                    go(0)
                  }}
                >
                  USD {asc ? "↑" : "↓"}
                </button>
              </th>
            </tr>
          </thead>
          <tbody key={page + "-" + asc}>
            {sorted.slice(page * 3, page * 3 + 3).map(([x, y]) => (
              <tr key={x}>
                <td>{x}</td>
                <td data-negative={Number(y) < 0}>{y}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="row">
          <button type="button" disabled={!page} onClick={() => go(0)}>
            ← Prev
          </button>
          <button type="button" disabled={!!page} onClick={() => go(1)}>
            Next →
          </button>
        </div>
      </section>
      <style>{`.fg-cashlog{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#fafaf9;background:#151619;--accent:var(--fg-accent,#bcfa74);--tile:#242629;--ink:#0b2410;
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
& table{width:100%;border-collapse:collapse;text-align:left;margin-bottom:.6em}& :is(td,th){padding:.31em 0;border-bottom:1px solid #8886}& tr>:last-child{text-align:right}
& table{font:inherit;color:inherit;font-size:.92em;border-spacing:0}& th,& td{padding:.22em .12em}
& section{background:repeating-linear-gradient(90deg,#ffffff08 0 1px,transparent 1px 1em);font-family:monospace}
& header strong{font:italic 2em Georgia;color:var(--accent)}
& tr td:last-child{color:var(--accent);font-weight:800}
& tr td:last-child[data-negative=true]{color:#ff9879}
& tr td:first-child:before{content:"↗ ";color:var(--accent)}
& th button{background:var(--accent);color:var(--ink)}
& tr:has([data-negative=true]) td:first-child:before{content:"↘ ";color:#ff9879}
& tbody tr{animation:CashLogFx0 calc(330ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& tbody tr:nth-child(2){animation-delay:55ms}
& tbody tr:nth-child(3){animation-delay:110ms}
}
@keyframes CashLogFx0{from{opacity:.2;transform:rotateX(85deg)}}
.fg-cashlog section:not([data-motion]) :is(*),.fg-cashlog section:not([data-motion]) *::before,.fg-cashlog section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-cashlog *,.fg-cashlog *::before,.fg-cashlog *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
