import { useState } from "react"
import { Download, FileSpreadsheet } from "lucide-react"
export default function DataSlip() {
  const [fmt, set] = useState("CSV")
  const rows = [
    { item: "Notebook", qty: 2 },
    { item: "Pen", qty: 4 },
  ]
  const csv = fmt === "CSV"
  const data = csv
    ? ["item,qty", ...rows.map((r) => r.item + "," + r.qty)].join("\r\n")
    : JSON.stringify(rows, null, 2)
  return (
    <div className="fg-dataslip">
      <div className="sample-body">
        <section>
          <div className="row">
            <FileSpreadsheet />
            <b>Orders</b>
            <small>2 rows</small>
          </div>
          <div className="row">
            {["CSV", "JSON"].map((f) => (
              <button key={f} onClick={() => set(f)} aria-pressed={fmt === f}>
                {f}
              </button>
            ))}
          </div>
          <a
            download={"orders." + fmt.toLowerCase()}
            href={
              "data:" +
              (csv ? "text/csv" : "application/json") +
              ";charset=utf-8," +
              encodeURIComponent(data)
            }
          >
            <Download />
            Export .{fmt.toLowerCase()}
          </a>
        </section>
      </div>
      <style>{`
.fg-dataslip{position:relative;container-type:size;isolation:isolate;width:100%;height:100%;overflow:hidden;background:#e4eeff;color:#13264b;--tone:var(--fg-accent,#2254e5);
& *{box-sizing:border-box}
& .sample-body{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.88cqw,5.88cqh,30px)/1.3 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& select,& input{font:inherit;color:inherit;cursor:pointer;margin:0;accent-color:var(--tone)}
& button{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border:0;background:transparent;padding:.55em .8em;min-height:2.45em;border-radius:.75em;transition:transform calc(130ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover{filter:brightness(1.12)}& button:active{transform:scale(.96)}& button:disabled{opacity:.42;cursor:default}
& :focus-visible{outline:2px solid white;box-shadow:0 0 0 4px #184bfc;outline-offset:1px}
& svg.lucide{width:1.32em;height:1.32em;flex:none}
& small{font-size:.81em;letter-spacing:.04em}& .row{display:flex;align-items:center;gap:.65em}& .spread{display:flex;align-items:center;justify-content:space-between;gap:.5em}
& section{padding:1.5em;background:white;box-shadow:0 .5em 0 #acc6fa,0 1em 0 #cbdcff;width:17em;border-radius:1em;transform:rotate(-2deg)}& small{margin-left:auto}& button{flex:1;background:#eff3fb;margin:1.2em 0;border:1px solid transparent}& [aria-pressed=true]{border-color:var(--tone);color:var(--tone)}& a{background:var(--tone);color:white;display:flex;gap:.6em;align-items:center;justify-content:center;text-decoration:none;padding:.8em;border-radius:.7em}
}
@media(prefers-reduced-motion:reduce){.fg-dataslip *,.fg-dataslip *::before,.fg-dataslip *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
