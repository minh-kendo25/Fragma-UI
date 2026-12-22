import { useState } from "react"
import { PanelLeft, MountainSnow, Waves, Trees } from "lucide-react"

const vistas = [
  {
    place: "Alpine",
    icon: MountainSnow,
    photo: "/images/1464822759023-fed622ff2c3b.webp",
  },
  {
    place: "Forest",
    icon: Trees,
    photo: "/images/1470770841072-f978cf4d019e.webp",
  },
  {
    place: "Coast",
    icon: Waves,
    photo: "/images/1507525428034-b723cf961d3e.webp",
  },
]

const defaultLabels = {
  dolomites: "Dolomites",
  lake: "Lakeside",
  laguna: "Laguna",
  alpine: "Alpine",
  forest: "Forest",
  coast: "Coast",
  land: "Landscape collection",
  fold: "Collapse rail",
  expand: "Expand rail",
  discover: "Discover",
  guide: "FIELD GUIDE",
}

export default function VistaRail({
  labels = defaultLabels,
  onChange,
}: { labels?: typeof defaultLabels; onChange?: (name: string) => void } = {}) {
  const titles = [labels.dolomites, labels.lake, labels.laguna]
  const places = [labels.alpine, labels.forest, labels.coast]
  const [current, select] = useState(1)
  const [open, expand] = useState(false)
  return (
    <div className="fg-vistarail" data-open={open}>
      {vistas.map((v, i) => (
        <img src={v.photo} key={v.place} alt="" data-active={current === i} />
      ))}
      <nav aria-label={labels.land}>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? labels.fold : labels.expand}
          onClick={() => expand(!open)}
        >
          <PanelLeft size={19} />
          <span>{labels.discover}</span>
        </button>
        {vistas.map(({ icon: Icon, place }, i) => (
          <button
            type="button"
            key={place}
            aria-pressed={i === current}
            aria-label={places[i]}
            onClick={() => {
              select(i)
              onChange?.(place)
            }}
          >
            <Icon size={21} />
            <span>{places[i]}</span>
          </button>
        ))}
      </nav>
      <div aria-live="polite" key={current}>
        <small>
          {labels.guide} &nbsp; / &nbsp; 0{current + 1}
        </small>
        <strong>{titles[current]}</strong>
      </div>
      <style>{`
.fg-vistarail{
  display:flex;isolation:isolate;overflow:hidden;align-items:center;position:relative;container-type:size;width:100%;height:100%;min-height:190px;color:white;background:#1c2927;font:500 14px/1.5 var(--fg-sans, Inter,system-ui,sans-serif);
  & *{box-sizing:border-box}
  & img,&:before{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
  & img{opacity:0;transition:opacity calc(.68s / var(--fg-rate,1)),scale calc(1.8s / var(--fg-rate,1));scale:1.12}
  & img[data-active=true]{opacity:1;scale:1}
  &:before{content:"";background:linear-gradient(170deg,#11172508 15%,#14242342 55%,#0c1716aa);z-index:-1}
  & nav{display:grid;width:56px;flex:none;margin-left:5cqw;padding:6px;overflow:hidden;position:relative;z-index:1;border-radius:28px;background:linear-gradient(120deg,#172a2ac2,#19211f85);backdrop-filter:blur(var(--fg-frost,16px)) saturate(1.35);box-shadow:inset 1px 1px 1px #ffffffa8,inset -1px -1px 1px #fff5,0 10px 22px #09161370;transition:width calc(.4s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,1.14,.4,1))}
  &[data-open=true] nav{width:148px}
  & button{display:flex;align-items:center;gap:12px;width:100%;min-width:0;overflow:hidden;padding:0 0 0 12px;height:clamp(44px,18cqh,50px);border:0;border-radius:21px;background:none;color:white;font:inherit;cursor:pointer;transition:background .22s}
  & svg{flex:none}
  & button span{opacity:0;transition:opacity .25s}
  &[data-open=true] button span{opacity:1}
  & button:hover{background:#fff2}
  & button[aria-pressed=true]{background:#f2fffaef;color:var(--fg-accent,#17362c);box-shadow:0 3px 10px #08272257,inset 0 1px 1px white}
  & button:focus-visible{outline:2px solid white;outline-offset:-3px}
  & div{position:absolute;right:7%;bottom:15%;text-align:right;text-shadow:0 1px 15px #05120ec9;animation:vistaEnter calc(.6s / var(--fg-rate,1)) ease-out;transition:opacity .25s}
  & strong{display:block;font:italic min(12cqw,23cqh,95px)/1.2 var(--fg-serif, Georgia,serif);letter-spacing:-.05em}
  & small{font-size:clamp(9px,2.4cqw,13px);letter-spacing:.22em;font-weight:600}
  @container(max-width:440px){&[data-open=true] div{opacity:0}}
}
@keyframes vistaEnter{from{opacity:0;transform:translateY(12px)}}
@media(prefers-reduced-motion:reduce){.fg-vistarail *{transition:none!important;animation:none!important}}
`}</style>
    </div>
  )
}
