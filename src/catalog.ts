import registry from "./registry.json"
import { lazy, type ComponentType } from "react"
import taxonomy from "./taxonomy.json"

export type Part = keyof typeof taxonomy.parts
export type Theme = keyof typeof taxonomy.themes
export type Kind = keyof typeof taxonomy.kinds
export type Feature = keyof typeof taxonomy.features
export type Color = keyof typeof taxonomy.colors
export const { parts, themes, kinds, features, colors } = taxonomy

const views = import.meta.glob<
  ComponentType<{
    startSignedIn?: boolean
    onSearch?: (query: string) => void
    paused?: boolean
    speed?: number
    bend?: number
    bounce?: number
    intensity?: number
    wordmark?: string
    labels?: Record<string, string>
  }>
>("./pieces/*.tsx", { import: "default" })
export const pieces = registry.map((entry) => {
  const load = views["./pieces/" + entry.id + ".tsx"]
  return {
    ...entry,
    palette: entry.palette as Partial<Record<Color, string>>,
    features: entry.features as Feature[],
    part: entry.part as Part,
    kind: entry.kind as Kind,
    themes: entry.themes as Theme[],
    slug: entry.name.toLowerCase().replaceAll(" ", "-"),
    View: lazy(async () => ({ default: await load() })),
  }
})
export type Piece = (typeof pieces)[number]

// Only fetch the export manifest and source helpers when the inspector opens.
export async function loadPiece(piece: Piece) {
  const source = await import("./pieceSource")
  return source.loadPiece(piece)
}
export type LoadedPiece = Awaited<ReturnType<typeof loadPiece>>
