import type { Language } from "./siteText"
import type { Piece } from "./catalog"
import names from "./pieceNames.ja.json"
import "./pieceTitle.css"

const translations: Record<string, string> = names

export function japaneseName(piece: Piece) {
  return translations[piece.id] ?? piece.name
}

export function pieceLabel(piece: Piece, lang: Language) {
  return lang === "ja" ? japaneseName(piece) + " / " + piece.name : piece.name
}

export function PieceTitle({ piece, lang }: { piece: Piece; lang: Language }) {
  if (lang !== "ja") return piece.name
  return (
    <span className="pieceTitleJa" lang="ja">
      {japaneseName(piece)}
      <span lang="en">{piece.name}</span>
    </span>
  )
}
