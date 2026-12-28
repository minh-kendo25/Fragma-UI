import { useEffect } from "react"
import {
  LayoutGrid,
  Palette,
  Orbit,
  Shapes,
  Heart,
  Sparkles,
  Command,
  Aperture,
  Feather,
  Layers3,
  Music,
  Sun,
  Globe,
  Bell,
  Pencil,
  Moon,
} from "lucide-react"
export const sections = [
  ["components", "Components", LayoutGrid],
  ["themes", "Themes", Palette],
  ["icons", "Icons", Shapes],
  ["motion", "Motion", Orbit],
] as const
export type Section = (typeof sections)[number][0]
export type Collection = Exclude<Section, "components">
export function currentLibrary(): Section {
  const key =
    location.protocol === "file:" && location.hash
      ? location.hash.slice(5)
      : new URL(location.href).searchParams.get("library")
  return sections.find(([id]) => id === key)?.[0] ?? "components"
}

const orbit = [
  Heart,
  Sparkles,
  Command,
  Aperture,
  Feather,
  Layers3,
  Music,
  Sun,
  Globe,
  Bell,
  Pencil,
  Moon,
]
export function Shift({ name, label, done }: { name: Section; label: string; done: () => void }) {
  useEffect(() => {
    const timer = setTimeout(done, 970)
    return () => clearTimeout(timer)
  }, [done])
  return (
    <div aria-hidden="true" className={"frShift shift-" + name}>
      {Array.from({ length: 11 }, (_, i) => (
        <i
          key={i}
          style={{
            left: i * 10 - 5 + "%",
            animationDelay:
              (name === "motion" || name === "themes" ? i * 10 : Math.abs(i - 5) * 21) + "ms",
            ...{ "--fr-strip": "hsl(" + (i * 17 + 30) + " 92% 70%)" },
          }}
        />
      ))}
      <svg viewBox="0 0 800 400" className="shiftArt" fill="none" stroke="currentColor">
        {name === "icons"
          ? orbit.map((Icon, i) => (
              <g
                key={i}
                transform={
                  "translate(" +
                  (385 + 300 * Math.cos((Math.PI * i) / 6)) +
                  " " +
                  (185 + 138 * Math.sin((Math.PI * i) / 6)) +
                  ")"
                }
              >
                <Icon size={30} strokeWidth={1.6} />
              </g>
            ))
          : Array.from({ length: 22 }, (_, i) => {
              const curve =
                name === "motion"
                  ? "M-40 200 Q150 " + (i * 16 - 90) + " 400 200 T840 200"
                  : name === "themes"
                    ? "M150 200 a250 108 0 1 0 500 0 a250 108 0 1 0 -500 0"
                    : "M160 200 400 55 640 200 400 345Z"
              return (
                <path
                  key={i}
                  d={curve}
                  pathLength={1}
                  transform={
                    name === "motion"
                      ? undefined
                      : name === "components"
                        ? "translate(0 " + (i - 10) * 4 + ")"
                        : "rotate(" + (i - 10) * 3 + " 400 200)"
                  }
                  stroke={name === "themes" ? "hsl(" + (i * 8 + 30) + " 90% 68%)" : undefined}
                  style={{ animationDelay: 90 + i * 9 + "ms" }}
                />
              )
            })}
      </svg>
      <strong>
        <img src="/mark.svg" alt="" />
        {label}
        <em>.</em>
      </strong>
    </div>
  )
}
