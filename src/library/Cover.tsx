import "./library.css"
import { families, type Palette } from "./palettes"
import { motionClass, type Motion } from "./motions"
import type { CSSProperties } from "react"

export function Cover({ p, index }: { p: Palette; index: number }) {
  const variant = index % 6
  return (
    <span
      aria-hidden="true"
      className="labCover"
      style={{ color: p.ink, background: p.base, fontFamily: families[p.font] }}
    >
      <small>
        {p.font.toUpperCase()} / {String(index + 1).padStart(2, "0")}
      </small>
      <b>Aa</b>
      <svg
        viewBox="0 0 230 200"
        fill="none"
        stroke={p.accent}
        strokeWidth={2}
        preserveAspectRatio="xMidYMid slice"
      >
        {Array.from({ length: 24 }, (_, i) => {
          const style = { "--index": i } as CSSProperties
          const tone = i < 16 ? p.accent : p.detail
          return (
            <g key={i} style={style} stroke={tone}>
              {variant === 0 ? (
                <ellipse
                  cx={111 + i}
                  cy="108"
                  rx="99"
                  ry="52"
                  transform={"rotate(" + i * 7 + " 124 108)"}
                />
              ) : variant === 1 ? (
                <rect
                  x={22 + i * 2}
                  y={22 + i}
                  width={156 - i * 3}
                  height={156 - i * 3}
                  rx={p.radius}
                  transform={"rotate(" + (i * 4 + 10) + " 105 102)"}
                />
              ) : variant === 2 ? (
                <path
                  d={
                    "M-8 " +
                    (170 - i * 2) +
                    " Q36 " +
                    (47 - i * 4) +
                    " 93 " +
                    (123 - i * 4) +
                    " T236 " +
                    (30 + i * 5)
                  }
                />
              ) : variant === 3 ? (
                <ellipse
                  cx="119"
                  cy={171 - i * 5.8}
                  rx={Math.sin(i * 0.135 + 0.08) * 86 + 9}
                  ry={18 + i * 0.4}
                  transform="rotate(24 115 100)"
                />
              ) : variant === 4 ? (
                <path d={"M" + i * 6 + " 200v-" + (30 + i * 4) + "a85 85 0 0 1 170 0v140"} />
              ) : (
                <path
                  d="M114 12 Q166 43 125 107 L114 78Z"
                  transform={"rotate(" + i * 15 + " 115 100)"}
                  fill={tone}
                />
              )}
            </g>
          )
        })}
      </svg>
      <span>
        {[p.surface, p.detail, p.accent, p.ink].map((color, i) => (
          <i key={i} style={{ background: color }} />
        ))}
      </span>
    </span>
  )
}
export function Shape({
  motion,
  index,
  live = false,
}: {
  motion: Motion
  index: number
  live?: boolean
}) {
  const colors = [
    ["#d5ff81", "#172518"],
    ["#fecbdf", "#692133"],
    ["#bca6ff", "#211b47"],
    ["#ff8153", "#421714"],
    ["#8be2fc", "#113449"],
  ][(index + Math.floor(index / 5) * 2) % 5]
  return (
    <span
      className={"labShape " + (live ? "" : motionClass(motion) + " fr-in")}
      style={{ background: colors[1], color: colors[0] }}
    >
      <span className="fr-actor">
        {index >= 5 ? (
          <Print index={index} />
        ) : index % 5 === 0 ? (
          <strong>
            F<span>.</span>
          </strong>
        ) : index % 5 === 1 ? (
          <i />
        ) : index % 5 === 2 ? (
          <b>✳</b>
        ) : index % 5 === 3 ? (
          <em />
        ) : (
          <u />
        )}
      </span>
    </span>
  )
}
function Print({ index }: { index: number }) {
  const size = 4 + Math.floor(index / 5)
  return (
    <svg
      className="frPrint"
      viewBox="-64 -64 128 128"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      {Array.from({ length: size * 2 }, (_, i) => {
        const angle = (i * 180) / size
        const x = (i - size) * 6
        const turn = "rotate(" + angle + ")"

        switch (index) {
          case 5:
            return (
              <path
                key={i}
                d="M-8 -18 Q-38 -57 5 -57L24 -49 9 -37Z"
                transform={turn}
                fill="currentColor"
              />
            )
          case 6:
            return (
              <circle
                key={i}
                cx={x}
                cy={Math.cos(i * 0.74) * 27}
                r={5 + Math.abs(x) / 5}
                fill="currentColor"
              />
            )
          case 7:
            return <path key={i} d={"M" + x + " 45L0 -48 " + -x + " 45Z"} />
          case 8:
            return (
              <rect
                key={i}
                x={-39 + i * 1.6}
                y={-53 + i * 2.7}
                width="66"
                height="78"
                rx="6"
                transform="skewY(-14)"
              />
            )
          case 9:
            return (
              <path
                key={i}
                d={"M-54 " + x + " Q-22 " + (-74 + x * 0.22) + " 2 " + x + " T54 " + x}
              />
            )
          case 10:
            return (
              <rect
                key={i}
                x="0"
                y="-32"
                height="70"
                width="48"
                rx="3"
                transform={"rotate(" + (-72 + i * 10) + ")"}
              />
            )
          case 11:
            return (
              <path
                key={i}
                d="M0 -48V27a10 10 0 1 0 .1 0Z"
                transform={"rotate(" + (-86 + i * 13) + " 0 -48)"}
              />
            )
          case 12:
            return (
              <rect
                key={i}
                x={-44 + Math.sin(i * 2) * 12}
                width={77 + Math.sin(i * 2) * 19}
                y={x}
                height="2"
                fill="currentColor"
              />
            )
          case 13:
            return (
              <ellipse
                key={i}
                cx="0"
                cy={x * 0.82}
                rx={42 - Math.abs(x) * 0.44}
                ry="18"
                transform="rotate(24)"
              />
            )
          case 14:
            return (
              <ellipse
                key={i}
                cx="0"
                cy="0"
                rx={54 - i * 3}
                ry={54 - i * 3}
                strokeDasharray="72 7"
                transform={turn}
              />
            )
          case 15:
            return (
              <rect
                key={i}
                x={-54 + i * 3}
                y={-54 + i * 3}
                width={108 - i * 6}
                height={108 - i * 6}
                rx="5"
                transform={"rotate(" + i * 4 + ")"}
              />
            )
          case 16:
            return (
              <ellipse
                key={i}
                cx={x}
                cy={Math.sin(i * 0.4) * 15}
                rx={3 + i * 0.32}
                ry={12 + i * 1.35}
                transform="rotate(-24)"
              />
            )
          case 17:
            return <ellipse key={i} cx="25" cy="0" rx="30" ry="18" transform={turn} />
          case 18:
            return (
              <path
                key={i}
                d={"M-52 " + (x * 0.4 + 24) + "L52 " + x + "V" + (x + 5) + "Z"}
                fill="currentColor"
              />
            )
          case 19:
            return <path key={i} d={"M-48 " + x + " Q0 " + -x + " 48 " + x} strokeWidth={3} />
          case 20:
            return (
              <path key={i} d="M0 0 Q50 10 38 42 Q40 25 0 0" fill="currentColor" transform={turn} />
            )
          case 21:
            return (
              <path
                key={i}
                d={"M-55 " + x * 0.8 + "L-12 " + x * 0.8 + "L6 " + -x * 0.82 + "L55 " + -x * 0.82}
              />
            )
          case 22:
            return (
              <circle
                key={i}
                cx="0"
                cy="0"
                r={58 - i * 3}
                strokeWidth={i * 0.17 + 0.4}
                strokeDasharray="4 3"
              />
            )
          case 23:
            return (
              <rect
                key={i}
                x="-4"
                y="13"
                width="8"
                height={24 + Math.cos(i * 1.4) * 13}
                rx="4"
                fill="currentColor"
                transform={turn}
              />
            )
          default:
            return <ellipse key={i} cx="0" cy={x * 0.8} rx={45 - Math.abs(x) * 0.43} ry="12" />
        }
      })}
    </svg>
  )
}
