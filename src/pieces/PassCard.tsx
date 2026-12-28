import { useState } from "react"
import { Plane, ChevronDown } from "lucide-react"

export default function PassCard() {
  const [open, toggle] = useState(false)
  return (
    <div className="fg-passcard">
      <button aria-expanded={open} onClick={() => toggle(!open)}>
        <small>
          BOARDING PASS <ChevronDown size={16} />
        </small>
        <strong>
          SGN <Plane /> HND
        </strong>
        <small>
          Ho Chi Minh City <span>Tokyo</span>
        </small>
        <span className="stub" inert={!open}>
          <span>
            <span>Gate 04 · Seat 12A · 09:30</span>
          </span>
        </span>
      </button>
      <style>{`
.fg-passcard {
  font: 500 14px/1.4 var(--fg-sans, Inter, system-ui, sans-serif);
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { background:#fff; color:#131d35; border-radius:18px; padding:18px 24px; min-width:258px; box-shadow:0 9px 24px #04194126 }
  & strong, & small { display:flex; justify-content:space-between; align-items:center }
  & strong { font-size:31px; margin-top:12px }
  & small { color:#647088 }
  & svg { color:var(--fg-accent,#397aff) }
  & [aria-expanded=true] small svg { transform:rotate(180deg) }
  & .stub>span>span { display:block; margin-top:14px; border-top:2px dashed #ccc; padding-top:14px }
}
.fg-passcard .stub {display:grid;grid-template-rows:1fr;transition:grid-template-rows calc(350ms / var(--fg-rate,1)) ease}
.fg-passcard .stub[inert] {grid-template-rows:0fr}
.fg-passcard .stub>span {min-height:0;overflow:clip;perspective:280px}
.fg-passcard .stub>span>span {transform-origin:top;transition:transform calc(350ms / var(--fg-rate,1)) ease,opacity calc(200ms / var(--fg-rate,1))}
.fg-passcard .stub[inert]>span>span {transform:rotateX(-85deg);opacity:0}
.fg-passcard small svg {transition:transform calc(300ms / var(--fg-rate,1))}
.fg-passcard [aria-expanded=true] strong svg {animation:PassCardTakeoff calc(490ms / var(--fg-rate,1)) ease-in-out}
@keyframes PassCardTakeoff {25%{transform:translate(-3px,2px) rotate(14deg)}65%{transform:translate(9px,-7px) rotate(-7deg)}}
@media(prefers-reduced-motion:reduce){ .fg-passcard * { transition:none!important; animation:none!important } }
`}</style>
    </div>
  )
}
