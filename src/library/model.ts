import { palettes, type Palette } from "./palettes"
import { icons, signature } from "./icons"
import { motions, easings } from "./motions"
import type { Collection } from "./Switch"
export { slots } from "./slots"
import { slots } from "./slots"
export type Mix = {
  palette: Palette
  icon: number
  gesture: string
  weight: number
  size: number
  color: string
  inherit: boolean
  speed: number
  motion: number
  duration: number
  ease: keyof typeof easings
  piece: string
}
export const defaults: Mix = {
  palette: palettes[0],
  icon: icons.findIndex((i) => i.name === "ArrowUpRight"),
  gesture: "Auto",
  weight: 1.8,
  size: 22,
  color: "#abed62",
  inherit: true,
  speed: 700,
  motion: 0,
  duration: motions[0].duration,
  ease: "Silk",
  piece: slots[0],
}
export function choose(state: Mix, section: Collection, i: number): Mix {
  if (section === "themes") return { ...state, palette: palettes[i] }
  if (section === "icons") return { ...state, icon: i, gesture: "Auto" }
  return { ...state, motion: i, duration: motions[i].duration }
}
export function glyphProps(state: Mix) {
  return {
    size: state.size,
    weight: state.weight,
    color: state.inherit ? "currentColor" : state.color,
    gesture: state.gesture === "Auto" ? signature(icons[state.icon].name) : state.gesture,
    speed: state.speed,
  }
}
export const resources = { themes: palettes, icons, motion: motions }

// Selections are scoped to this tab and never contain personal data.
export const session = { mix: defaults, iconPicked: false }
