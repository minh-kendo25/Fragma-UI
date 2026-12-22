import type { FontLocale } from "./fonts.mjs"

export type DemoLocale = "en" | FontLocale
export const demoLanguages: Record<DemoLocale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  ja: "日本語",
  ko: "한국어",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
}

function line(vi: string, ja: string, ko: string, hans: string, hant: string) {
  return { vi, ja, ko, "zh-Hans": hans, "zh-Hant": hant }
}

const lost = {
  message: line(
    "Không tìm thấy trang",
    "ページが見つかりません",
    "페이지를 찾을 수 없습니다",
    "找不到页面",
    "找不到頁面",
  ),
  back: line("Về trang chủ", "ホームへ", "홈으로", "返回首页", "回首頁"),
}
const controls = {
  pause: line("Tạm dừng", "一時停止", "일시 정지", "暂停", "暫停"),
  resume: line("Tiếp tục", "再開", "재개", "继续", "繼續"),
}

// English defaults stay in each standalone component. Only the selected copy is exported.
const examples: Record<string, Record<string, ReturnType<typeof line>>> = {
  PearlBar: {
    home: line("Trang chủ", "ホーム", "홈", "首页", "首頁"),
    discover: line("Khám phá", "見つける", "탐색", "发现", "探索"),
    likes: line("Đã thích", "お気に入り", "좋아요", "喜欢", "喜歡"),
    photo: line("Ảnh", "写真", "사진", "照片", "相片"),
    note: line("Ghi chú", "メモ", "메모", "笔记", "筆記"),
    link: line("Liên kết", "リンク", "링크", "链接", "連結"),
    add: line("Thêm mới", "新規作成", "새 항목", "新建", "新增"),
  },
  FrostForecast: {
    city: line("Kyoto", "京都", "교토", "京都", "京都"),
    sky: line("Có mây rải rác", "晴れ時々曇り", "구름 조금", "局部多云", "局部多雲"),
    units: line(
      "Đổi đơn vị nhiệt độ",
      "温度単位を変更",
      "기온 단위 변경",
      "切换温度单位",
      "切換溫度單位",
    ),
  },
  LaunchButton: { action: line("Xem dự án", "作品を見る", "작품 보기", "查看作品", "瀏覽作品") },
  AeroIsland: {
    details: line("Chi tiết chuyến bay", "フライト詳細", "항공편 정보", "航班详情", "航班詳情"),
    status: line("Đúng giờ", "定刻通り", "정시", "准点", "準時"),
    swap: line(
      "Đổi thông tin chuyến bay",
      "フライト情報を切り替え",
      "항공편 정보 전환",
      "切换航班信息",
      "切換航班資訊",
    ),
    arrival: line(
      "Đến 11:40 · Băng chuyền 04",
      "11:40 着 · ターンテーブル 04",
      "11:40 도착 · 수하물 04",
      "11:40 到达 · 行李转盘 04",
      "11:40 抵達 · 行李轉盤 04",
    ),
    seat: line(
      "Cửa 12 · Ghế 8A",
      "搭乗口 12 · 座席 8A",
      "탑승구 12 · 좌석 8A",
      "登机口 12 · 座位 8A",
      "登機門 12 · 座位 8A",
    ),
  },
  JellyBeads: {
    ...controls,
    text: line("Đang pha màu", "色を混ぜています", "색상 혼합 중", "正在调色", "正在調色"),
  },
  BrushLoop: {
    ...controls,
    text: line("Đang chuẩn bị", "準備中", "준비 중", "正在准备", "準備中"),
  },
  SilkStream: {
    ...controls,
    text: line("Đang tạo tranh", "作品を生成中", "그림 생성 중", "正在生成画作", "正在產生圖像"),
  },
  CitrusSpin: {
    ...controls,
    text: line(
      "Đang ép điểm ảnh",
      "ピクセルを搾っています",
      "픽셀 착즙 중",
      "正在榨取像素",
      "正在榨取像素",
    ),
  },
  StarDoor: {
    ...lost,
    scene: line("SAU TẤM MÀN", "ベールの向こう", "장막 너머", "帷幕之外", "帷幕之外"),
  },
  LastRoar: {
    ...lost,
    scene: line("THUNG LŨNG KỶ JURA", "ジュラ紀の谷", "쥐라기 계곡", "侏罗纪山谷", "侏羅紀山谷"),
  },
  VoidWake: lost,
  CookieCrumb: lost,
  MercuryType: {
    word: line("Trôi", "流れ", "흐름", "流动", "流動"),
    invert: line("Đảo màu mực", "インクの色を反転", "잉크 색 반전", "反转墨色", "反轉墨色"),
  },
  ArchiveLens: {
    word: line("Mộng", "夢", "꿈", "梦境", "夢境"),
    form: line("MẪU SỐ", "書体見本", "서체 견본", "字体样本", "字體樣本"),
    edition: line(
      "PARIS • SỐ 26",
      "パリ • 第26号",
      "파리 • 제26호",
      "巴黎 • 第26期",
      "巴黎 • 第26期",
    ),
    change: line("Đổi kiểu chữ", "書体を変更", "서체 변경", "切换字体", "切換字體"),
  },
  IndexHeader: {
    stories: line("Chuyện kể", "物語", "이야기", "故事", "故事"),
    culture: line("Văn hóa", "文化", "문화", "文化", "文化"),
    spaces: line("Không gian", "空間", "공간", "空间", "空間"),
    about: line("Giới thiệu", "私たち", "소개", "关于我们", "關於我們"),
    menu: line("Danh mục", "目次", "목차", "目录", "目錄"),
  },
}

export const headlineDemos = new Set(["MercuryType", "ArchiveLens", "IndexHeader"])

export type DemoSelection = Partial<Record<string, DemoLocale>>

// Shuffle once per page load, distributing languages evenly within each set of six.
export function shuffleDemos(): DemoSelection {
  const result: DemoSelection = {}
  const languages = Object.keys(demoLanguages) as DemoLocale[]
  const pool: DemoLocale[] = []
  for (const id of Object.keys(examples)) {
    if (!pool.length) pool.push(...languages)
    result[id] = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]
  }
  return result
}

export function demoLabels(id: string, lang?: DemoLocale) {
  if (!lang || lang === "en" || !examples[id]) return undefined
  return Object.fromEntries(Object.entries(examples[id]).map(([key, value]) => [key, value[lang]]))
}

export function demoSource(source: string, id: string, lang?: DemoLocale) {
  const labels = demoLabels(id, lang)
  if (!labels) return source
  return source.replace(
    /const defaultLabels = \{[^}]+\}/,
    () => "const defaultLabels = " + JSON.stringify(labels, null, 2),
  )
}
