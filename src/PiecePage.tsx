import { PieceTitle } from "./PieceTitle"
import type { ReactNode } from "react"
import { ArrowLeft, ArrowUpRight, Bookmark, CodeXml, Expand, Sparkles } from "lucide-react"
import { deviceName, translator, type Language } from "./siteText"
import { description } from "./descriptions"
import { parts, pieces, themes, kinds, type Piece } from "./catalog"
import { home, piecePath } from "./Site"
export default function PiecePage({
  piece,
  lang,
  preview,
  open,
  saved,
  toggle,
}: {
  piece: Piece
  lang: Language
  preview?: ReactNode
  open?: (tab: number) => void
  saved?: boolean
  toggle?: () => void
}) {
  const t = translator(lang)
  const related = pieces.filter((p) => p.kind === piece.kind && p.id !== piece.id).slice(0, 3)
  return (
    <main className="wrap piecePage">
      <a className="backHome" href={home}>
        <ArrowLeft /> {t("Library")}
      </a>
      <div className="pieceLead">
        <div>
          <span className="pieceKind">
            {parts[piece.part][lang]} / {kinds[piece.kind][lang]}
          </span>
          <h1><PieceTitle piece={piece} lang={lang} /></h1>
          <p>{description(piece, lang)}</p>
        </div>
        {open && (
          <div className="pieceTools">
            <button onClick={() => open(0)}>
              <Expand /> {t("Preview")}
            </button>
            <button onClick={() => open(1)}>
              <CodeXml />
              React
            </button>
            <button onClick={() => open(2)}>
              <Sparkles />
              {t("AI prompt")}
            </button>
            <button onClick={toggle} aria-label={t("Bookmark")} aria-pressed={saved}>
              <Bookmark fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
        )}
      </div>
      {preview && <div className="pieceStage">{preview}</div>}
      <div className="pieceFacts">
        <p>
          {piece.devices.map((device) => deviceName(device, lang)).join(" · ")} &nbsp; / &nbsp;{" "}
          {piece.size}
        </p>
        <p>{piece.themes.map((t) => themes[t][lang]).join(" · ")}</p>
      </div>
      {related.length > 0 && (
        <div className="morePieces">
          <h2>{t("Related components")}</h2>
          {related.map((p) => (
            <a key={p.id} href={piecePath(p.slug)}>
              <PieceTitle piece={p} lang={lang} /> <ArrowUpRight />
            </a>
          ))}
        </div>
      )}
    </main>
  )
}
