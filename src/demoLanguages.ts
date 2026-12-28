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

const goBack = line("Quay lại", "戻る", "뒤로", "返回", "返回")

const headlines = {
  EventHorizon: {
    title: line("Chân trời sự kiện", "事象の地平線", "사건의 지평선", "事件视界", "事件視界"),
    station: line("Đài quan sát / 01", "天文台 / 01", "천문대 / 01", "观测站 / 01", "觀測站 / 01"),
    study: line("TRỌNG LỰC", "重力の研究", "중력 연구", "引力研究", "重力研究"),
    release: line("Thả", "解除", "해제", "释放", "釋放"),
    shift: line("Dịch kính", "レンズ移動", "렌즈 이동", "移动镜头", "移動鏡頭"),
  },
  FluxGarden: {
    title: line("Dòng chảy", "流れ", "흐름", "流动", "流動"),
    wave: line("Sóng", "波", "파동", "波形", "波形"),
    weave: line("Dệt lại", "織り直す", "다시 짜기", "重织", "重織"),
  },
  HelioFlare: {
    title: line("Rìa mặt trời", "太陽の縁", "태양의 가장자리", "太阳边缘", "太陽邊緣"),
    sun: line("MẶT TRỜI", "太陽", "태양", "太阳", "太陽"),
    calm: line("Lắng dịu", "鎮める", "진정", "平息", "平息"),
    ignite: line("Bùng cháy", "点火", "점화", "点燃", "點燃"),
  },
  FocalPoint: {
    focus: line("Hội tụ", "収束", "수렴", "汇聚", "匯聚"),
    diffuse: line("Tán xạ", "拡散", "확산", "散射", "散射"),
    lab: line("BÀN QUANG HỌC", "光学台", "광학대", "光具座", "光學台"),
    adjust: line("Chỉnh nét", "ピント調整", "초점 조절", "调整焦点", "調整焦點"),
  },
  PolarVeil: {
    night: line("Đêm cực", "極夜", "극야", "极夜", "極夜"),
    violet: line("Giờ tím", "紫の刻", "보랏빛 시간", "紫色时刻", "紫色時刻"),
    arctic: line("Bắc Cực", "北極", "북극", "北极", "北極"),
    change: line("Đổi cực quang", "オーロラを変える", "오로라 변경", "切换极光", "切換極光"),
  },
  RingWorld: {
    title: line("Tinh cầu", "アウレリア", "아우렐리아", "奥蕾莉亚", "奧蕾莉亞"),
    planets: line("NGOẠI HÀNH TINH", "系外惑星", "외계 행성", "系外行星", "系外行星"),
    tilt: line("Nghiêng vành", "環を傾ける", "고리 기울이기", "倾斜星环", "傾斜星環"),
  },
  PrismShift: {
    title: line("QUANG PHỔ", "スペクトル", "스펙트럼", "光谱", "光譜"),
    disperse: line("Tách màu", "分光", "분산", "分光", "分光"),
    combine: line("Hợp màu", "合成", "합성", "合光", "合光"),
    white: line("ÁNH SÁNG TRẮNG", "白色光", "백색광", "白光", "白光"),
    visible: line("ÁNH SÁNG THẤY ĐƯỢC", "可視光", "가시광선", "可见光", "可見光"),
  },
  AtlasFooter: {
    title: line("Tìm chúng tôi.", "所在地", "오시는 길", "找到我们", "找到我們"),
    lisbon: line("Lisbon", "リスボン", "리스본", "里斯本", "里斯本"),
    hanoi: line("Hà Nội", "ハノイ", "하노이", "河内", "河內"),
    lima: line("Lima", "リマ", "리마", "利马", "利馬"),
  },
  StampFooter: {
    title: line("Thư từ Huế", "フエからの便り", "후에에서 온 편지", "来自顺化的信", "來自順化的信"),
    post: line("GHI CHÉP / BƯU ĐIỆN", "手帖 / 郵便", "기록 / 우편", "手记 / 邮局", "手記 / 郵局"),
    demo: line("THỬ", "デモ", "데모", "演示", "示範"),
    stamped: line("Đã đóng dấu", "押印しました", "날인 완료", "已盖章", "已蓋章"),
    edit: line("Sửa", "編集", "편집", "编辑", "編輯"),
    week: line("Hằng tuần", "毎週", "매주", "每周", "每週"),
    month: line("Hằng tháng", "毎月", "매월", "每月", "每月"),
    email: line("Email nhận thư", "配信先メール", "뉴스레터 이메일", "订阅邮箱", "訂閱信箱"),
    stamp: line("Đóng dấu thử", "試しに押印", "미리 날인", "预览盖章", "預覽蓋章"),
  },
  PageTurn: {
    reef: line("Rạn san hô", "サンゴ礁", "산호초", "珊瑚礁", "珊瑚礁"),
    wind: line("Gió mặn", "潮風", "바닷바람", "咸风", "鹹風"),
    pools: line("Hồ triều", "潮だまり", "조수 웅덩이", "潮池", "潮池"),
    dawn: line(
      "Bình minh, biển phẳng như gương. Dưới mạn thuyền, một vệt nắng đánh thức thành phố san hô.",
      "夜明けの海は鏡のよう。小舟の下で、一筋の金色の光がサンゴの街を起こした。",
      "새벽 바다는 거울 같았다. 조각배 아래 금빛 한 줄기가 산호 도시를 깨웠다.",
      "黎明时海面如镜。小船下，一缕金光唤醒了珊瑚之城。",
      "黎明時海面如鏡。小船下，一縷金光喚醒了珊瑚之城。",
    ),
    map: line(
      "Gió cuốn tấm bản đồ khỏi đầu gối tôi. Nó vẽ một vòng cung trắng rồi đáp xuống sóng.",
      "膝の地図が風に舞った。白い弧を描き、波の上にそっと降りた。",
      "돌풍이 무릎 위 지도를 낚아챘다. 지도는 하얀 호를 그리며 파도 위에 내려앉았다.",
      "一阵风卷走膝上的地图。它划出一道白色弧线，轻落在浪花上。",
      "一陣風捲走膝上的地圖。它劃出一道白色弧線，輕落在浪花上。",
    ),
    sky: line(
      "Ngày cuối, chúng tôi tìm thấy một bầu trời khác trong hốc đá. Những vỏ ốc nhỏ trôi giữa mây.",
      "最終日、岩の間にもう一つの空を見つけた。小さな貝が雲の間を動いていた。",
      "마지막 날 바위틈에서 또 하나의 하늘을 찾았다. 작은 조개들이 구름 사이를 움직였다.",
      "最后一天，我们在岩石间发现了另一片天空。小贝壳在云间游走。",
      "最後一天，我們在岩石間發現了另一片天空。小貝殼在雲間遊走。",
    ),
    contents: line("Mục lục", "目次", "목차", "目录", "目錄"),
    notes: line("Nhật ký", "野帳", "현장 노트", "手记", "手記"),
    night: line("Đọc ban đêm", "夜間読書", "야간 독서", "夜间阅读", "夜間閱讀"),
    chapter: line("CHƯƠNG", "章", "장", "章节", "章節"),
    next: line("Tiếp", "次へ", "다음", "下一章", "下一章"),
    previousChapter: line("Chương trước", "前の章", "이전 장", "上一章", "上一章"),
    nextChapter: line("Chương tiếp", "次の章", "다음 장", "下一章", "下一章"),
  },
  PrintCarousel: {
    noon: line("Đứng bóng", "真昼", "한낮", "正午", "正午"),
    river: line("Cửa sông", "河口", "하구", "河口", "河口"),
    stone: line("Sa thạch", "砂岩", "사암", "砂岩", "砂岩"),
    print: line("BẢN IN", "版画", "판화", "版画", "版畫"),
    paper: line("In trên giấy cotton", "コットン紙に印刷", "면지 인쇄", "棉纸微喷", "棉紙微噴"),
    saved: line("Đã lưu", "保存済み", "저장됨", "已收藏", "已收藏"),
    save: line("Lưu tranh", "保存", "그림 저장", "收藏", "收藏"),
    prev: line("Tranh trước", "前の作品", "이전 작품", "上一幅", "上一幅"),
    next: line("Tranh tiếp", "次の作品", "다음 작품", "下一幅", "下一幅"),
  },
  FolioStack: {
    land: line("Địa hình", "地形", "지형", "地貌", "地貌"),
    glow: line("Ráng chiều", "残照", "노을", "余晖", "餘暉"),
    sea: line("Thái Bình Dương", "太平洋", "태평양", "太平洋", "太平洋"),
    enlarge: line("Phóng to ảnh", "写真を拡大", "사진 확대", "放大照片", "放大照片"),
    print: line("ảnh", "写真", "사진", "照片", "照片"),
    collection: line("bộ ảnh", "写真集", "사진집", "影集", "影集"),
    prev: line("Ảnh trước", "前の写真", "이전 사진", "上一张", "上一張"),
    close: line("Đóng ảnh", "写真を閉じる", "사진 닫기", "关闭照片", "關閉照片"),
    next: line("Ảnh tiếp", "次の写真", "다음 사진", "下一张", "下一張"),
  },
  StudioShell: {
    poster: line("Áp phích", "ポスター", "포스터", "海报", "海報"),
    tools: line("Công cụ", "ツール", "도구", "工具", "工具"),
    rosette: line("Hoa thị", "花模様", "꽃무늬", "花饰", "花飾"),
    curves: line("Đường cong", "曲線", "곡선", "曲线", "曲線"),
    type: line("Kiểu chữ", "書体", "서체", "字体", "字體"),
    radii: line("Tia", "放射", "방사", "射线", "射線"),
    waves: line("Sóng", "波", "물결", "波浪", "波浪"),
    letters: line("Chữ", "文字", "글자", "文字", "文字"),
    boards: line("Bảng vẽ", "画板", "화판", "画板", "畫板"),
    color: line("Màu", "色", "색상", "颜色", "顏色"),
    ink: line("Mực", "インク", "잉크", "油墨", "油墨"),
  },
  DriftTabs: {
    home: line("Trang chủ", "ホーム", "홈", "首页", "首頁"),
    explore: line("Khám phá", "探索", "탐색", "探索", "探索"),
    saved: line("Đã lưu", "保存済み", "저장됨", "已收藏", "已收藏"),
    profile: line("Hồ sơ", "プロフィール", "프로필", "个人资料", "個人資料"),
    travel: line("Du lịch", "旅", "여행", "旅行", "旅行"),
  },
  VectorSpring: {
    swing: line("Lắc thẻ", "パスを揺らす", "배지 흔들기", "摇动徽章", "搖動徽章"),
    club: line("CLB THIẾT KẾ", "デザイン部", "디자인 클럽", "设计社", "設計社"),
    title: line("Toàn khu", "全エリア", "전 구역", "全场通行", "全場通行"),
  },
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
  EchoHero: {
    echo: line("Âm\nVang", "音の\n形", "소리의\n모양", "回声\n形态", "回聲\n形態"),
    blue: line("Phòng\nLam", "青い\n部屋", "푸른\n방", "蓝色\n房间", "藍色\n房間"),
    sun: line("Băng\nNắng", "陽の\n記録", "햇빛\n테이프", "日光\n磁带", "日光\n磁帶"),
    live: line("Trực tiếp", "ライブ", "라이브", "现场", "現場"),
    lineup: line("Lịch diễn", "出演者", "출연진", "演出阵容", "演出陣容"),
    close: line("Đóng", "閉じる", "닫기", "关闭", "關閉"),
    prev: line("Áp phích trước", "前のポスター", "이전 포스터", "上一张海报", "上一張海報"),
    next: line("Áp phích tiếp", "次のポスター", "다음 포스터", "下一张海报", "下一張海報"),
  },
  SilkField: {
    word: line("Lụa", "絹", "비단", "丝绸", "絲綢"),
    switchColor: line(
      "Đổi màu lụa",
      "絹の色を変更",
      "비단 색상 변경",
      "切换丝绸配色",
      "切換絲綢配色",
    ),
  },
  NeonTrace: {
    word: line("Sài Gòn", "サイゴン", "사이공", "西贡", "西貢"),
    power: line("Bật tắt đèn neon", "ネオンの電源", "네온 전원", "霓虹灯开关", "霓虹燈開關"),
    text: line("Chữ trên biển", "看板の文字", "간판 문구", "招牌文字", "招牌文字"),
    tube: line("Ống đèn", "ネオン管", "네온관", "灯管", "燈管"),
  },
  RippleType: {
    aqua: line("Nước", "水面", "물결", "水波", "水波"),
    still: line("Lặng", "静寂", "고요", "宁静", "寧靜"),
    drop: line("Tạo gợn sóng", "波紋を作る", "물결 만들기", "泛起涟漪", "泛起漣漪"),
    swap: line(
      "Đổi tranh nước",
      "水のポスターを切り替え",
      "물 포스터 전환",
      "切换水景海报",
      "切換水景海報",
    ),
    study: line("NGHIÊN CỨU NƯỚC", "水の習作", "물의 습작", "水的习作", "水的習作"),
  },
  InkProof: {
    word: line("Ắă", "あ", "먹", "墨", "墨"),
    shade: line("Độ sáng của giấy", "紙の明るさ", "종이 밝기", "纸张明暗", "紙張明暗"),
    ink: line("Mực", "インク", "잉크", "墨色", "墨色"),
  },
  ReedGlass: {
    solstice: line("Hạ chí", "夏至", "하지", "夏至", "夏至"),
    forest: line("Rừng", "森", "숲", "森林", "森林"),
    azure: line("Thiên thanh", "紺碧", "하늘빛", "蔚蓝", "蔚藍"),
    next: line(
      "Ảnh lăng kính tiếp",
      "次のプリズム写真",
      "다음 프리즘 사진",
      "下一张棱镜照片",
      "下一張稜鏡照片",
    ),
    optics: line(
      "QUANG HỌC　/　XUYÊN TÂM",
      "放射状　/　光学",
      "방사형　/　광학",
      "径向　/　光学",
      "徑向　/　光學",
    ),
  },
  MosaicField: {
    peak: line("Đỉnh", "山頂", "정상", "山巅", "山巔"),
    dune: line("Đồi cát", "砂丘", "모래언덕", "沙丘", "沙丘"),
    dawn: line("Bình minh", "夜明け", "새벽", "黎明", "黎明"),
    next: line("Ảnh ghép tiếp", "次のモザイク", "다음 모자이크", "下一幅拼图", "下一幅拼圖"),
    reverse: line(
      "Đảo chiều hiệu ứng",
      "アニメーションを反転",
      "효과 방향 전환",
      "反转动效",
      "反轉動效",
    ),
  },
  SliceGallery: {
    alpine: line("Núi tuyết", "雪山", "설산", "雪山", "雪山"),
    coast: line("Bờ biển", "海岸", "해안", "海岸", "海岸"),
    dunes: line("Đồi cát", "砂丘", "모래언덕", "沙丘", "沙丘"),
    land: line("Phong cảnh", "風景", "풍경", "风景", "風景"),
    slides: line("Danh sách ảnh", "スライド", "슬라이드", "幻灯片", "投影片"),
    prev: line("Cảnh trước", "前の風景", "이전 풍경", "上一景", "上一景"),
    next: line("Cảnh tiếp", "次の風景", "다음 풍경", "下一景", "下一景"),
  },
  PaperIndex: {
    index: line("Mục lục", "目次", "목차", "目录", "目錄"),
    journal: line("Nhật ký", "日記", "일지", "日记", "日記"),
    work: line("Dự án", "作品", "작품", "作品", "作品"),
    about: line("Về tôi", "紹介", "소개", "简介", "簡介"),
    fold: line(
      "Đóng mở mục lục",
      "目次を開閉",
      "목차 열기 및 닫기",
      "展开或收起目录",
      "展開或收合目錄",
    ),
    sections: line("Các chuyên mục", "掲載セクション", "발행물 섹션", "出版栏目", "出版欄目"),
    edition: line("ẤN BẢN", "第", "제", "版次", "版次"),
  },
  SummitHero: {
    word: line("Lên đỉnh", "高みへ", "정상을 향해", "登高", "登高"),
    tag: line(
      "Hành trình 08　/　Alps",
      "遠征 08　/　アルプス",
      "원정 08　/　알프스",
      "远征 08　/　阿尔卑斯山",
      "遠征 08　/　阿爾卑斯山",
    ),
    where: line(
      "Tập trung ở đâu?",
      "集合場所は？",
      "어디서 만나나요?",
      "在哪里集合？",
      "在哪裡集合？",
    ),
    bring: line(
      "Cần mang theo gì?",
      "持ち物は？",
      "무엇을 준비하나요?",
      "需要带什么？",
      "要帶什麼？",
    ),
    meet: line(
      "6 giờ sáng tại nhà nghỉ phía bắc.",
      "午前6時に北の山小屋です。",
      "오전 6시 북쪽 산장에서 만나요.",
      "早上六点在北边的小屋。",
      "早上六點在北邊的山屋。",
    ),
    gear: line(
      "Áo khoác chống gió, nước và giày leo núi.",
      "防風ジャケット、水、登山靴です。",
      "바람막이와 물, 등산화가 필요해요.",
      "防风外套、水和登山鞋。",
      "防風外套、水和登山鞋。",
    ),
  },
  StayHeader: {
    first: line("Ở lại", "もう少し", "조금 더", "再住", "再住"),
    second: line("thêm chút.", "ゆっくり。", "머물러요.", "久一点。", "久一點。"),
    edit: line("Chỉnh kỳ nghỉ", "宿泊情報を編集", "숙박 정보 수정", "修改住宿信息", "編輯住宿資訊"),
    date: line("Ngày", "日付", "날짜", "日期", "日期"),
    arrival: line("Ngày đến", "到着日", "체크인", "入住", "入住"),
    guests: line("Số khách", "人数", "인원", "人数", "人數"),
    fewer: line("Giảm số khách", "人数を減らす", "인원 줄이기", "减少人数", "減少人數"),
    more: line("Thêm khách", "人数を増やす", "인원 늘리기", "增加人数", "增加人數"),
    apply: line("Áp dụng", "適用", "적용", "应用", "套用"),
  },
  LucentHeader: {
    alpine: line("Núi tuyết", "雪山", "설산", "雪山", "雪山"),
    dunes: line("Cồn cát", "砂丘", "사구", "沙丘", "沙丘"),
    lagoon: line("Đầm xanh", "潟湖", "석호", "潟湖", "潟湖"),
    after: line("Tiếp sau", "次の景色", "다음 풍경", "下一站", "下一站"),
    voyage: line("Du hành", "旅", "여행", "旅行", "旅行"),
    menu: line("Menu du lịch", "旅のメニュー", "여행 메뉴", "旅行菜单", "旅行選單"),
    choose: line("Chọn điểm đến", "目的地を選択", "목적지 선택", "选择目的地", "選擇目的地"),
  },
  VistaRail: {
    dolomites: line("Núi đá", "岩峰", "바위산", "石峰", "石峰"),
    lake: line("Ven hồ", "湖畔", "호숫가", "湖畔", "湖畔"),
    laguna: line("Đầm phá", "潟湖", "석호", "潟湖", "潟湖"),
    alpine: line("Vùng núi", "山岳", "산악", "山地", "山地"),
    forest: line("Rừng", "森", "숲", "森林", "森林"),
    coast: line("Bờ biển", "海岸", "해안", "海岸", "海岸"),
    land: line("Bộ sưu tập phong cảnh", "風景コレクション", "풍경 모음", "风景集", "風景集"),
    fold: line("Thu gọn", "折りたたむ", "접기", "收起", "收合"),
    expand: line("Mở rộng", "展開する", "펼치기", "展开", "展開"),
    discover: line("Khám phá", "探す", "탐색", "发现", "探索"),
    guide: line("CẨM NANG", "ガイド", "안내서", "指南", "指南"),
  },
  ContrastBench: {
    word: line("Đỗ", "色", "빛", "光", "光"),
    ink: line("Màu chữ", "文字色", "글자 색", "文字颜色", "文字顏色"),
    swap: line("Đảo màu", "色を交換", "색 바꾸기", "交换颜色", "交換顏色"),
    paper: line("Màu giấy", "紙の色", "종이 색", "纸张颜色", "紙張顏色"),
    pick: line(
      "Chọn đen hoặc trắng",
      "白または黒を選択",
      "검정 또는 흰색 선택",
      "选择黑色或白色",
      "選擇黑色或白色",
    ),
  },
  SpiralAtlas: {
    word: line("Thiên Nga", "はくちょう座", "백조자리", "天鹅座", "天鵝座"),
    field: line("VÙNG TRỜI SÂU", "深宇宙", "심우주", "深空", "深空"),
    unfold: line("Mở dải ngân hà", "銀河を展開", "은하 펼치기", "展开星系", "展開星系"),
  },
  ContactFooter: {
    word: line("Trò chuyện.", "話そう。", "이야기해요.", "聊聊吧。", "聊聊吧。"),
  },
  SummitBar: {
    word: line("Đường chân mây", "雲の道", "하늘길", "云端小径", "雲端小徑"),
    guide: line("Chỉ dẫn đường đi", "ルート案内", "등산로 안내", "步道指南", "步道指南"),
    back: line("Lên đầu trang", "先頭へ", "맨 위로", "回到顶部", "回到頂端"),
    save: line("Lưu đường đi", "ルートを保存", "경로 저장", "保存路线", "儲存路線"),
    alt: line("Đỉnh núi đá", "岩峰", "바위 봉우리", "岩峰", "岩峰"),
    ridge: line("Đường lên sống núi", "尾根への道", "능선 진입로", "通往山脊", "通往山脊"),
    view: line("Điểm ngắm sông băng", "氷河展望台", "빙하 전망대", "冰川观景台", "冰川觀景臺"),
    summit: line("Đỉnh núi", "山頂", "정상", "山顶", "山頂"),
    down: line("Xuống núi", "下山", "하산", "下山", "下山"),
  },
  LeafWindow: {
    journal: line("Nhật ký", "野外日記", "현장 일지", "野外日记", "野外日記"),
    fold: line("Gấp trang", "折りたたむ", "접기", "收起阅读器", "收合閱讀器"),
    large: line("Phóng to", "拡大", "확대", "放大阅读器", "放大閱讀器"),
    chapter: line("Chương", "章", "장", "章节", "章節"),
    orchard: line("Vườn táo", "りんご園", "사과밭", "苹果园", "蘋果園"),
    crossing: line("Qua sông", "渡し舟", "강을 건너", "渡河", "渡河"),
    night: line("Đêm xuống", "日暮れ", "해 질 녘", "夜幕", "夜幕"),
    first: line(
      "Chúng tôi rời đi trước mùa táo rụng. Sau cổng là lối nhỏ dẫn ra sông.",
      "りんごが落ちる前に出発した。門の先の小道は川へ続いていた。",
      "사과가 떨어지기 전에 떠났다. 문 너머 오솔길은 강으로 이어졌다.",
      "苹果落下前我们就走了。门后的小径通向河边。",
      "蘋果落下前我們就走了。門後的小徑通向河邊。",
    ),
    second: line(
      "Bên kia sông, con thuyền chỉ là chấm đỏ. Chúng tôi vẫy tay đến khi nó lại gần.",
      "対岸の舟は赤い点だった。近づくまで手を振った。",
      "건너편의 배는 붉은 점 같았다. 가까워질 때까지 손을 흔들었다.",
      "对岸的船只是个红点。我们一直挥手，直到船靠近。",
      "對岸的船只是個紅點。我們一直揮手，直到船靠近。",
    ),
    third: line(
      "Khi chúng tôi về đến nhà, mọi ô cửa đều sáng đèn.",
      "家に着く頃には、どの窓にも灯りがともっていた。",
      "집에 닿자 창마다 불빛이 빛났다.",
      "到家时，每扇窗里都亮起了灯。",
      "到家時，每扇窗裡都亮起了燈。",
    ),
    again: line("Đọc lại", "もう一度読む", "다시 읽기", "重读", "重讀"),
    next: line("Trang tiếp", "次のページ", "다음 쪽", "下一页", "下一頁"),
  },
  FolioFooter: {
    index: line("Mục lục", "目次", "목차", "目录", "目錄"),
    journal: line("Nhật ký studio", "制作日誌", "작업 일지", "工作室日记", "工作室日記"),
    work: line("Dự án", "作品", "작품", "作品", "作品"),
    archive: line("Kho lưu", "記録", "기록", "档案", "檔案"),
    about: line("Giới thiệu", "紹介", "소개", "简介", "簡介"),
    contact: line("Liên hệ", "連絡先", "연락처", "联系", "聯絡"),
  },
  VinylCrate: {
    tonic: line("Âm sắc", "響き", "울림", "回响", "迴響"),
    melon: line("Dưa", "メロン", "멜론", "甜瓜", "甜瓜"),
    fig: line("Sung", "いちじく", "무화과", "无花果", "無花果"),
    guava: line("Ổi", "グアバ", "구아바", "番石榴", "芭樂"),
    cove: line("Vịnh", "入り江", "만", "海湾", "海灣"),
    stone: line("Đá", "石", "돌", "石", "石"),
    tide: line("Triều", "潮", "조수", "潮汐", "潮汐"),
    coral: line("San hô", "珊瑚", "산호", "珊瑚", "珊瑚"),
    frame: line("Khung", "枠", "틀", "画框", "畫框"),
    focal: line("Tiêu cự", "焦点", "초점", "焦点", "焦點"),
    red: line("Đỏ", "赤", "빨강", "红", "紅"),
    light: line("Ánh sáng", "光", "빛", "光", "光"),
    show: line("Xem bài hát", "曲目を表示", "곡 목록 보기", "查看曲目", "查看曲目"),
    prev: line("Đĩa trước", "前のレコード", "이전 음반", "上一张唱片", "上一張唱片"),
    next: line("Đĩa tiếp", "次のレコード", "다음 음반", "下一张唱片", "下一張唱片"),
    side: line("MẶT A", "A面", "A면", "A面", "A面"),
  },
}
export const headlineDemos = new Set(Object.keys(headlines))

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
  AirSpring: {
    action: line("Cất cánh", "離陸", "이륙", "起飞", "起飛"),
    title: line("Đang bay", "飛行中", "비행 중", "飞行中", "飛行中"),
    detail: line(
      "Độ cao / 12.400 m",
      "高度 / 12,400 m",
      "고도 / 12,400 m",
      "高度 / 12,400 米",
      "高度 / 12,400 公尺",
    ),
    back: goBack,
  },
  IonBurst: {
    action: line("Bùng sáng", "点火", "점화", "点火", "點火"),
    title: line("Bình minh", "夜明け", "새벽빛", "第一缕光", "第一道光"),
    detail: line(
      "Sol / Đài quan sát 01",
      "ソル / 天文台 01",
      "솔 / 천문대 01",
      "太阳 / 观测站 01",
      "太陽 / 觀測站 01",
    ),
    back: goBack,
  },
  LemonPress: {
    action: line("Vắt chanh", "搾る", "짜기", "榨汁", "榨汁"),
    title: line("Soda yuzu", "ゆずソーダ", "유자 소다", "柚子汽水", "柚子汽水"),
    detail: line(
      "Yuzu · Bạc hà · Soda",
      "ゆず・ミント・ソーダ",
      "유자 · 민트 · 소다",
      "柚子 · 薄荷 · 苏打水",
      "柚子 · 薄荷 · 蘇打水",
    ),
    back: goBack,
  },
  PixelDive: {
    action: line("BẮT ĐẦU", "スタート", "시작", "开始游戏", "開始遊戲"),
    title: line("PHỐ NEON", "ネオン街", "네온 시티", "霓虹之城", "霓虹之城"),
    detail: line("MÀN 01", "ステージ 01", "스테이지 01", "第 01 关", "第 01 關"),
    back: goBack,
  },
  ReelRoll: {
    action: line("Hạ kim đĩa", "針を落とす", "바늘 놓기", "落针播放", "落針播放"),
    title: line("Sóng nhung", "ベルベット", "벨벳 라디오", "丝绒电台", "絲絨電台"),
    detail: line("Mặt A • 03:48", "A面 • 03:48", "A면 • 03:48", "A 面 • 03:48", "A 面 • 03:48"),
    back: goBack,
  },
  VelvetCue: {
    action: line("Mở màn", "開幕", "개막", "拉开帷幕", "拉開帷幕"),
    title: line("Vũ khúc", "アラベスク", "아라베스크", "蔓舞", "蔓舞"),
    detail: line(
      "The Grand · Hồi I",
      "グランド劇場・第一幕",
      "그랜드 극장 · 1막",
      "大剧院 · 第一幕",
      "大劇院 · 第一幕",
    ),
    time: line("Tám giờ tối nay", "今夜八時", "오늘 저녁 여덟 시", "今晚八点", "今晚八點"),
    back: goBack,
  },
  ZipTrail: {
    action: line("Mở lối", "道を開く", "길 열기", "开启山径", "開啟山徑"),
    title: line("Sườn Bắc", "北の尾根", "북쪽 능선", "北山脊", "北山脊"),
    detail: line(
      "Ngày 03 / 1.860 m",
      "3日目 / 1,860 m",
      "3일 차 / 1,860 m",
      "第 3 天 / 1,860 米",
      "第 3 天 / 1,860 公尺",
    ),
    back: goBack,
  },
  VelvetParcel: {
    first: line("Mừng", "メリー", "메리", "圣诞", "聖誕"),
    second: line("Giáng sinh", "クリスマス", "크리스마스", "快乐", "快樂"),
    date: line("25 TH12", "12月25日", "12월 25일", "12月25日", "12月25日"),
    wrap: line("Gói lại", "包み直す", "다시 포장", "重新包装", "重新包裝"),
    open: line("Mở quà", "開ける", "선물 열기", "拆礼物", "拆禮物"),
  },
  PolarPost: {
    title: line("Bắc Cực", "北極", "북극", "北极", "北極"),
    greeting: line("Lời chúc mùa lễ", "季節のご挨拶", "연말 인사", "节日问候", "節日問候"),
    input: line("Lời chúc của bạn", "メッセージ", "인사말", "你的祝福", "你的祝福"),
    wish: line(
      "Ước gì bạn ở đây!",
      "一緒に過ごせたらいいな！",
      "함께 있었으면 좋겠어!",
      "真希望你也在这里！",
      "真希望你也在這裡！",
    ),
    posted: line("ĐÃ GỬI", "投函済", "발송됨", "已寄出", "已寄出"),
    again: line("Viết lại", "書き直す", "다시 쓰기", "重写", "重寫"),
    send: line("Gửi thử", "試しに送る", "시험 전송", "模拟寄送", "模擬寄送"),
    stamped: line(
      "Đã đóng dấu · Bản thử",
      "押印済み・デモ",
      "날인 완료 · 데모",
      "已盖章 · 演示",
      "已蓋章 · 示範",
    ),
    express: line(
      "Tốc hành Bắc Cực · 90° B",
      "北極特急 · 北緯90°",
      "북극 특급 · 북위 90°",
      "极地特快 · 北纬90°",
      "極地特快 · 北緯90°",
    ),
  },
  AdventHouse: {
    title: line("Mùa Vọng", "待降節", "대림절", "降临节", "降臨節"),
    reset: line("Đặt lại", "リセット", "초기화", "重置", "重設"),
    day: line("Tháng 12 ·", "12月", "12월", "12月", "12月"),
    merry: line(
      "Giáng sinh vui vẻ!",
      "メリークリスマス！",
      "메리 크리스마스!",
      "圣诞快乐！",
      "聖誕快樂！",
    ),
    surprises: line("món quà", "個の贈り物", "개의 선물", "份惊喜", "份驚喜"),
  },
  ...headlines,
}

export type DemoSelection = Partial<Record<string, DemoLocale>>

// Shuffle the demos, distributing languages evenly within each set of six.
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
