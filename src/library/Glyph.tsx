import type { LucideIcon } from "lucide-react"
export function FrGlyph({
  Icon,
  size,
  weight,
  color,
  gesture,
  speed,
  play = true,
}: {
  Icon: LucideIcon
  size: number
  weight: number
  color: string
  gesture: string
  speed: number
  play?: boolean
}) {
  return (
    <Icon
      aria-hidden="true"
      size={size}
      color={color}
      strokeWidth={weight}
      className={"fr-glyph fr-g" + gesture + (play ? " fr-play" : "")}
      style={{
        width: size,
        height: size,
        strokeWidth: weight,
        overflow: "visible",
        ...{ "--g-time": speed + "ms" },
      }}
    >
      {gesture === "Burst" && (
        <g className="fr-rays" opacity="0">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M12 0v-3" transform={"rotate(" + i * 45 + " 12 12)"} />
          ))}
        </g>
      )}
      {gesture === "Drop" && (
        <circle className="fr-dot" opacity="0" cx="12" cy="3" r="2" fill="currentColor" />
      )}
    </Icon>
  )
}
