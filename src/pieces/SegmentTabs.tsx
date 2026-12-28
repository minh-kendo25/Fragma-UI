import { useId, useState } from "react"

export default function SegmentTabs({ onChange }: { onChange?: (value: string) => void } = {}) {
  const group = useId()
  const [tab, set] = useState(0)
  const [forward, setForward] = useState(true)
  return (
    <div className="fg-segmenttabs">
      <div role="radiogroup" aria-label="Time range">
        <i
          aria-hidden="true"
          data-forward={forward}
          style={{
            width: "auto",
            left: "calc(5px + 84px * " + tab + ")",
            right: "calc(5px + 84px * " + (2 - tab) + ")",
          }}
        />
        {["Day", "Week", "Month"].map((name, i) => (
          <label key={name}>
            <input
              type="radio"
              name={group}
              value={name}
              checked={i === tab}
              onChange={() => {
                setForward(i > tab)
                set(i)
                onChange?.(name)
              }}
            />
            {name}
          </label>
        ))}
      </div>
      <style>{`
.fg-segmenttabs {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & [role=radiogroup] { display:flex; padding:5px; position:relative; color:#514837; background:var(--fg-accent,#e1d9c9); border-radius:14px }
  & label { width:84px; height:44px; position:relative; display:grid; place-items:center }
  & input { position:absolute; inset:0; width:100%; height:100%; opacity:0; margin:0; cursor:pointer }
  & label:has(:focus-visible) { outline:2px solid currentColor; border-radius:10px }
  & i { position:absolute; width:84px; height:44px; background:white; border-radius:10px; box-shadow:0 2px 5px #47311722 }
}
.fg-segmenttabs i {pointer-events:none;transition:left calc(420ms / var(--fg-rate,1)) cubic-bezier(.35,0,.23,1),right calc(360ms / var(--fg-rate,1)) cubic-bezier(.18,.68,.26,1),scale calc(120ms / var(--fg-rate,1))}
.fg-segmenttabs i[data-forward=false] {transition-property:right,left,scale}
.fg-segmenttabs label:active {scale:.96}
.fg-segmenttabs label {transition:scale calc(180ms / var(--fg-rate,1)) ease-out}
.fg-segmenttabs [role=radiogroup]:active i{scale:1 .91}
@media(prefers-reduced-motion:reduce){ .fg-segmenttabs * { transition:none!important; animation:none!important } }

.fg-segmenttabs label:has(:checked){color:#271e11;font-weight:700}
`}</style>
    </div>
  )
}
