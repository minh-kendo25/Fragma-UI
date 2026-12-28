import { PieceTitle } from "./PieceTitle"
import type { ReactNode } from "react"
import { ArrowLeft, ArrowUpRight, Bookmark, CodeXml, Expand, Sparkles } from "lucide-react"
import { deviceName, translator, type Language } from "./siteText"
import { description } from "./descriptions"
import { parts, pieces, themes, kinds, type Piece } from "./catalog"
import { home, piecePath } from "./Site"

const routeGuide: Record<Language, [string, string, string]> = {
  en: [
    "Build a custom 404 screen in React with an illustrated street map, an animated route and a link back to your app.",
    "Set the return link",
    "Place WrongTurn in your router’s fallback view. The link goes to / by default. Set homeHref to send visitors to your dashboard instead. The route stays still when reduced motion is enabled.",
  ],
  vi: [
    "Tạo màn hình 404 cho ứng dụng React với bản đồ minh họa, đường đi chuyển động và nút dẫn người dùng quay về.",
    "Chọn đường dẫn quay về",
    "Đặt WrongTurn trong giao diện dự phòng khi không có tuyến đường nào khớp. Mặc định nút quay về dẫn đến /. Đổi homeHref để đưa người dùng về bảng điều khiển. Đường đi trên bản đồ sẽ đứng yên khi bật chế độ giảm chuyển động.",
  ],
  ja: [
    "イラストの地図に動く道順とアプリに戻るリンクを添えた、React 用の 404 画面です。",
    "戻るリンクの設定",
    "ルーターで一致するページがない場合に WrongTurn を表示します。既定のリンク先は / です。homeHref でダッシュボードなどを指定できます。視差効果を減らす設定では道順の動きが止まります。",
  ],
  ko: [
    "지도 위에 움직이는 경로와 앱으로 돌아가는 링크를 표시하는 React용 404 화면입니다.",
    "돌아갈 주소 설정",
    "일치하는 경로가 없을 때 라우터에서 WrongTurn을 표시하세요. 기본 주소는 /입니다. 대시보드로 이동하려면 homeHref를 설정하세요. 동작 줄이기를 켜면 지도 위 경로가 움직이지 않습니다.",
  ],
  "zh-Hans": [
    "用插画地图、动态路线和返回应用的链接，制作 React 404 页面。",
    "设置返回链接",
    "路由未匹配时显示 WrongTurn。返回链接默认指向 /，也可以设置 homeHref 让用户回到控制台。开启减少动态效果后，地图上的路线将保持静止。",
  ],
  "zh-Hant": [
    "用插畫地圖、動態路線和返回應用程式的連結，製作 React 404 頁面。",
    "設定返回連結",
    "路由沒有符合的頁面時顯示 WrongTurn。返回連結預設指向 /，也可以設定 homeHref 讓使用者回到控制台。開啟減少動態效果後，地圖上的路線將保持靜止。",
  ],
}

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
  const errorDemo = piece.part === "not-found"
  const guide = piece.id === "WrongTurn" ? routeGuide[lang] : undefined
  const related = pieces.filter((p) => p.kind === piece.kind && p.id !== piece.id).slice(0, 3)
  return (
    <main className="wrap piecePage">
      <a className="backHome" href={home}>
        <ArrowLeft /> {t("Library")}
      </a>
      <div className="pieceLead">
        <div>
          <span className="pieceKind">
            {errorDemo
              ? "React · " + kinds[piece.kind][lang] + " · " + t("Preview")
              : parts[piece.part][lang] + " / " + kinds[piece.kind][lang]}
          </span>
          <h1><PieceTitle piece={piece} lang={lang} /></h1>
          <p>{guide?.[0] ?? description(piece, lang)}</p>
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
      {preview && (
        <div className="pieceStage" data-nosnippet={errorDemo ? "" : undefined}>
          {preview}
        </div>
      )}
      <div className="pieceFacts">
        <p>
          {piece.devices.map((device) => deviceName(device, lang)).join(" · ")} &nbsp; / &nbsp;{" "}
          {piece.size}
        </p>
        <p>{piece.themes.map((t) => themes[t][lang]).join(" · ")}</p>
      </div>
      {guide && (
        <section className="pieceUsage">
          <h2>{guide[1]}</h2>
          <p>{guide[2]}</p>
          <code>{'<WrongTurn homeHref="/dashboard" />'}</code>
        </section>
      )}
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
