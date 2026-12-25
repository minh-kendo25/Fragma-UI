import { useState } from "react"
export default function DropManifest() {
  const [files, set] = useState<File[]>([])
  return (
    <div className="fg-dropmanifest">
      <section
        onClickCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onChangeCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
        onDropCapture={(e) => {
          e.currentTarget.dataset.motion = "on"
        }}
      >
        <header>
          <strong>File intake</strong>
          <small>Local only</small>
        </header>
        <label
          onDragEnter={(e) => {
            e.currentTarget.dataset.over = "true"
          }}
          onDragLeave={(e) => {
            delete e.currentTarget.dataset.over
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            delete e.currentTarget.dataset.over
            set(Array.from(e.dataTransfer.files))
          }}
        >
          <svg key={files.map((f) => f.name).join()} viewBox="0 0 100 100" fill="currentColor">
            <path fill="#313aa6" d="M3 17H39L50 29H94V87H3Z" />
            <path fill="white" d="M17 31L80 18L90 72H21Z" />
            <path fill="#6372f5" d="M0 42H100L93 90H5Z" />
            <path stroke="white" fill="none" strokeWidth="5" d="M50 78V54L39 65M50 54L61 65" />
          </svg>
          Drop or select files
          <input
            type="file"
            multiple
            onChange={(e) => {
              set(Array.from(e.target.files || []))
              e.target.value = ""
            }}
          />
        </label>
        <div className="row">
          <output>
            {files.length} files · {Math.ceil(files.reduce((n, f) => n + f.size, 0) / 1024)} KB
          </output>
          <button type="button" onClick={() => set([])}>
            Clear
          </button>
        </div>
        <div className="filenames">
          {files.map((x, i) => (
            <div key={i}>{x.name}</div>
          ))}
        </div>
      </section>
      <style>{`.fg-dropmanifest{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#151a37;background:#fafbff;--accent:var(--fg-accent,#3649da);--tile:#e9ecff;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:auto;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button,& input{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:.48em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .value{font-size:2.68em;font-weight:760;letter-spacing:-.062em;line-height:1.12}
& label{position:relative;display:grid;place-items:center;height:6em;border:2px dashed var(--accent);color:var(--accent);margin-bottom:.8em}& input{position:absolute;inset:0;width:100%;height:100%;opacity:0}& label:focus-within{outline:2px solid}& section{overflow-wrap:anywhere}
&{background-image:radial-gradient(#8885 .8px,transparent 1px);background-size:12px 12px}
& label{display:flex;flex-direction:column;justify-content:center;gap:.35em;background:#e3eaff;border-radius:1em;min-height:9em}
& label svg{width:5em;height:4.6em;transition:transform .25s}
& label:hover svg,& label:focus-within svg{transform:translateY(-.35em) rotate(-6deg)}
& label:focus-within{outline:2px solid var(--accent)}
& header{margin-bottom:.4em}
& .visual{display:none}
& label{min-height:7em}
& label svg{height:3.8em}
& label svg{pointer-events:none}
& label svg path:nth-child(3){transform-origin:center bottom;transition:transform .27s}
& label:hover svg path:nth-child(3),& label[data-over] svg path:nth-child(3){transform:perspective(110px) rotateX(-35deg)}
& label[data-over]{background:#c9f2ed}
& section>div:last-child{overflow-wrap:anywhere}
& label svg path:nth-child(2){animation:DropManifestFx0 calc(440ms / var(--fg-rate,1)) cubic-bezier(.2,.76,.25,1) backwards;}
& section{overflow:clip}& .filenames{max-height:2.1em;overflow:auto;scrollbar-width:thin;font-size:.84em}& section:has(.filenames:not(:empty)) label{min-height:5em;height:5em}& section:has(.filenames:not(:empty)) svg{height:2.4em}
}
@keyframes DropManifestFx0{from{translate:0 -45%;rotate:15deg}65%{translate:0 6%}}
.fg-dropmanifest section:not([data-motion]) :is(*),.fg-dropmanifest section:not([data-motion]) *::before,.fg-dropmanifest section:not([data-motion]) *::after{animation:none!important}
@media(prefers-reduced-motion:reduce){.fg-dropmanifest *,.fg-dropmanifest *::before,.fg-dropmanifest *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
