import { useState, useMemo, lazy, Suspense, useRef, useEffect } from "react"
import { Bookmark, Search, Blend, X, ArrowUpRight } from "lucide-react"
import { sections, type Collection } from "./Switch"
import { translator, type Language } from "../siteText"
import { labeler } from "./labels"
import { icons, gestures, signature } from "./icons"
import { palettes } from "./palettes"
import { motions, motionCSS, easings } from "./motions"
import { FrGlyph } from "./Glyph"
import { glyphCSS } from "./gestures"
import { session, choose, resources } from "./model"
import { Cover, Shape } from "./Cover"

const Editor = lazy(() => import("./Editor"))
const keywords: Record<string, string> = {
  Heart: "love tim thích yêu 愛 사랑 喜欢 喜歡",
  Bell: "chuông notify notification 알림 通知 铃 鈴",
  ShoppingCart: "shop giỏ hàng mua sắm cart カート 购物车 購物車 장바구니",
  Lock: "khóa padlock 鍵 잠금 锁 鎖",
  Menu: "hamburger danh mục メニュー 메뉴 菜单 選單",
  Star: "sao favorite yêu thích 星 별",
  Search: "tìm kiếm find 検索 검색 搜索 搜尋",
  Aperture: "iris circle mở tròn",
  "Floor bounce": "jump nảy bật nhảy 跳 弾む",
  "Signal cut": "glitch nhiễu",
  "Paper tilt": "rotate xoay",
  Magnetic: "magnet nam châm hút",
  Home: "trang chủ home page nhà ホーム 首页 首頁 홈",
  LogIn: "đăng nhập sign in login ログイン 登录 登入 로그인",
  FileText: "cv resume portfolio hồ sơ tài liệu 履歴書 이력서 简历 履歷",
  User: "avatar profile cá nhân tài khoản hồ sơ portfolio プロフィール 프로필 个人 個人",
  Contact: "liên hệ danh thiếp cv resume profile portfolio hồ sơ",
  Users: "team nhóm nhân sự thành viên quản lý",
  Download: "tải xuống lưu về ダウンロード 다운로드 下载 下載",
  Upload: "tải lên đăng ảnh アップロード 업로드 上传 上傳",
  Languages: "ngôn ngữ dịch translate locale 翻訳 번역 翻译 翻譯",
  MapPin: "vị trí địa chỉ địa điểm location bản đồ",
  Eye: "hiện mật khẩu xem trước preview show",
  EyeOff: "ẩn mật khẩu hide password",
  Settings: "cài đặt thiết lập tùy chỉnh preferences",
  Bookmark: "lưu đánh dấu yêu thích saved",
  MessageCircle: "chat tin nhắn trò chuyện bình luận comment",
  Mail: "email tin nhắn hộp thư liên hệ",
  ShoppingBag: "shop store bán hàng mua sắm túi xách",
  Store: "shop cửa hàng bán hàng ecommerce",
  Package: "sản phẩm đơn hàng kiện hàng product order",
  Truck: "vận chuyển giao hàng xe tải delivery",
  CreditCard: "thanh toán ngân hàng thẻ tín dụng payment",
  ChartLine: "dashboard biểu đồ doanh thu thống kê analytics",
  ChartPie: "dashboard biểu đồ tròn thống kê analytics",
  ChartColumn: "dashboard biểu đồ cột thống kê analytics",
  Calendar: "lịch ngày đặt lịch booking",
  Camera: "photo ảnh máy ảnh chụp hình",
  Image: "photo hình ảnh thư viện gallery",
  BookOpen: "book page trang sách đọc",
  Bot: "AI robot trợ lý trí tuệ nhân tạo",
  BotMessageSquare: "AI chatbot trợ lý trò chuyện",
  Sun: "light mode sáng ngày mặt trời",
  Moon: "dark mode tối đêm mặt trăng",
  "Page hinge": "page flip page turn lật trang gấp sách 翻页 翻頁 ページめくり 페이지 넘기기",
  "Light sweep": "shine quét sáng lấp lánh shimmer",
  "Focus pull": "blur mờ rõ nét",
  "Close up": "zoom phóng to",
  "Slide track": "slide trượt ngang",
  "Iris bloom": "glow phát sáng",
  Tremor: "shake rung lắc",
  Curtain: "reveal mở màn kéo rèm",
  Prism: "rgb glitch tách màu",
  Rubber: "spring elastic co giãn đàn hồi",
  Pendulum: "swing con lắc đung đưa",
  Spiral: "spin rotate xoay vòng",
  "Acid Press": "fragma lime green neon xanh lá",
  "Deep Space": "cosmos galaxy tím purple vũ trụ",
  Carbon: "code developer dashboard công nghệ tech dev",
  "Blue Hour": "dashboard doanh nghiệp business navy xanh dương",
  "Field Notes": "cv resume portfolio hồ sơ cá nhân 履歴書 이력서 简历 履歷",
  "Morning Post": "editorial newspaper báo chí tin tức",
  Drafting: "cv resume portfolio hồ sơ cá nhân tối giản minimal monochrome",
  Letterpress: "portfolio vintage retro cổ điển",
  "Paper Rose": "portfolio pink hồng thời trang fashion",
  Matcha: "cafe food đồ ăn ẩm thực trà xanh lá",
  "Hyper Blue": "công nghệ tech blue xanh điện tử",
  Bubblegum: "pink hồng kẹo dễ thương",
  Velvet: "wine đỏ trang sức sang trọng luxury",
}
function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}|[\s_-]/gu, "")
    .toLowerCase()
    .replaceAll("đ", "d")
}
// Preserve the in-progress mix while a visitor browses the four collections.

type Props = {
  section: Collection
  lang: Language
  saved: string[]
  onlySaved: boolean
  toggle: (id: string) => void
  onBrowse: () => void
  mixOnOpen: boolean
}
export default function Library({
  section,
  lang,
  saved,
  onlySaved,
  toggle,
  onBrowse,
  mixOnOpen,
}: Props) {
  const t = translator(lang),
    l = labeler(lang)
  const [query, search] = useState(""),
    [filter, set] = useState(""),
    [mix, change] = useState(session.mix)
  const [editing, edit] = useState<"mix" | Collection | null>(mixOnOpen ? "mix" : null)
  const data = resources[section],
    groups = [...new Set(data.map((item) => item.group))]
  const title = t(sections.find(([id]) => id === section)![1])
  const index = useMemo(() => {
    const label = labeler(lang)
    return data.map(({ name, group }, i) => {
      const extra =
        section === "themes"
          ? Object.values(palettes[i]).join(" ")
          : section === "icons"
            ? signature(name)
            : ""
      const text = normalize([name, group, label(group), keywords[name], extra].join(" "))
      return { name, group, i, id: section + "/" + name, text }
    })
  }, [data, section, lang])
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean)
  const results = index.filter(
    ({ group, id, text }) =>
      (!onlySaved || saved.includes(id)) &&
      (!filter || filter === group) &&
      words.every((word) => text.includes(word)),
  )
  const css = useMemo(
    () =>
      section === "icons"
        ? gestures.slice(2).map(glyphCSS).join("\n")
        : section === "motion"
          ? motions.map((m) => motionCSS(m, m.duration, easings.Silk)).join("\n")
          : "",
    [section],
  )
  function open(index?: number) {
    if (index !== undefined) {
      if (section === "icons") session.iconPicked = true
      session.mix = choose(mix, section, index)
      change(session.mix)
    }
    edit(index === undefined ? "mix" : section)
  }
  const grid = useRef<HTMLDivElement>(null)
  const term = normalize(query)
  useEffect(() => {
    if (section !== "motion" || !grid.current || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.target.classList.toggle("fr-in", entry.isIntersecting)),
      { threshold: 0.35 },
    )
    grid.current.querySelectorAll(".labShape").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [section, filter, term, onlySaved, saved])
  function restart(button: HTMLElement) {
    const a = button.querySelector<HTMLElement>(".fr-actor")
    if (!a || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Finished CSS animations with backwards fill are absent from getAnimations().
    if (getComputedStyle(a).animationName === "none") return
    a.style.animationName = "none"
    void a.offsetWidth
    a.style.removeProperty("animation-name")
  }
  const Selected = icons[mix.icon].Icon
  return (
    <main className="wrap lab" data-section={section}>
      <style>{css}</style>
      <div className="intro">
        <div>
          <h1>
            {title}
            <em>.</em>
          </h1>
          <p>
            <strong>{data.length}</strong> {l(section)}
          </p>
        </div>
        <div className="find">
          <label className="search">
            <Search />
            <input
              type="text"
              placeholder={t("Search") + " " + title + "…"}
              aria-label={t("Search") + " " + title}
              value={query}
              onKeyDown={(e) => {
                if (e.key === "Escape") search("")
              }}
              onChange={(e) => search(e.target.value)}
            />
            {query ? (
              <button aria-label={t("Reset")} onClick={() => search("")}>
                <X />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </label>
        </div>
      </div>
      <div className="labFilter">
        <div className="labGroups">
          {["", ...groups].map((group) => (
            <button key={group} aria-pressed={group === filter} onClick={() => set(group)}>
              {group ? l(group) : t("All")}
            </button>
          ))}
        </div>
        <button
          className="labMix"
          onClick={() => open()}
          title={mix.palette.name + " / " + icons[mix.icon].name + " / " + motions[mix.motion].name}
        >
          <span aria-hidden="true">
            {[mix.palette.ink, mix.palette.detail, mix.palette.accent].map((color, i) => (
              <i key={i} style={{ background: color }} />
            ))}
            <Selected />
          </span>
          <Blend />
          {t("Mix")}
        </button>
      </div>
      {onlySaved && (
        <button className="labTag" onClick={onBrowse}>
          <Bookmark />
          {t("Saved")} · {results.length}
          <X />
        </button>
      )}
      <div className={"labGrid labGrid-" + section} ref={grid}>
        {results.map(({ name, group, i, id }) => (
          <article key={id}>
            <button
              className="labTile"
              aria-label={name}
              onClick={() => open(i)}
              onPointerEnter={section === "motion" ? (e) => restart(e.currentTarget) : undefined}
              onPointerMove={
                section === "motion" && motions[i].interaction
                  ? (e) => {
                      const tile = e.currentTarget.querySelector<HTMLElement>(".labShape")!
                      const rect = tile.getBoundingClientRect()
                      tile.style.setProperty(
                        "--fx",
                        String((2 * (e.clientX - rect.left)) / rect.width - 1),
                      )
                      tile.style.setProperty(
                        "--fy",
                        String((2 * (e.clientY - rect.top)) / rect.height - 1),
                      )
                    }
                  : undefined
              }
              onFocus={section === "motion" ? (e) => restart(e.currentTarget) : undefined}
            >
              {section === "themes" ? (
                <Cover p={palettes[i]} index={i} />
              ) : section === "icons" ? (
                <FrGlyph
                  Icon={icons[i].Icon}
                  color="currentColor"
                  size={31}
                  weight={1.65}
                  gesture={signature(name)}
                  speed={700}
                  play={false}
                />
              ) : (
                <Shape motion={motions[i]} index={i} />
              )}
              <span className="labCaption">
                <b>{name}</b>
                {section !== "icons" && (
                  <small>
                    {l(group)}
                    {section === "motion" && " · " + motions[i].duration + " ms"}
                  </small>
                )}
              </span>
              {section !== "icons" && (
                <span className="labArrow">
                  <ArrowUpRight />
                </span>
              )}
            </button>
            <button
              className="labSave"
              onClick={() => toggle(id)}
              aria-pressed={saved.includes(id)}
              title={t("Saved")}
              aria-label={t("Saved") + " · " + name}
            >
              <Bookmark fill={saved.includes(id) ? "currentColor" : "none"} />
            </button>
          </article>
        ))}
      </div>
      {!results.length && (
        <div className="labEmpty">
          <p>{l("empty")}</p>
          <button
            onClick={() => {
              set("")
              search("")
              onBrowse()
            }}
          >
            {t("Browse all")}
          </button>
        </div>
      )}
      {editing && (
        <Suspense
          fallback={
            <div className="labLoading" role="status">
              {t("Loading…")}
            </div>
          }
        >
          <Editor
            initial={mix}
            mode={editing}
            section={section}
            lang={lang}
            close={(next) => {
              session.mix = next
              change(next)
              edit(null)
            }}
          />
        </Suspense>
      )}
    </main>
  )
}
