// The gallery, CLI and MCP share this local index. Keep names and category phrases
// intact until after normalization so short words cannot span unrelated fields.
export const normalizeSearch = (text) =>
  text
    .normalize("NFKC")
    .replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
    .toLowerCase()
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replaceAll("đ", "d")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()

// Multiword aliases are parsed longest first. Use the same vocabulary for
// the query and the catalog, including Vietnamese without diacritics.
const concepts = {
  404: "khong tim thay trang|khong tim thay|not found|notfound|missing page|trang loi|page error|error page|page not found|404 page|trang 404|trang bao loi|エラーページ|오류 페이지|错误页面|錯誤頁面",
  dashboard:
    "dashboards|bang dieu khien|ダッシュボード|대시보드|仪表盘|儀表板|dash|admin panel|admin dashboard|admin|quan tri|trang quan tri|trang quan ly|quan ly|quan li|后台管理|後台管理|管理画面|관리자",
  productcards:
    "product page|product landing page|trang san pham|product showcase|trang gioi thieu san pham|product cards|product card|the san pham|card san pham|the card san pham|the mua hang|ecommerce cards|rc29|productcard|productcards|shopping card|the hang hoa|card ban hang|商品カード|상품 카드|商品卡片|产品卡片|產品卡片",
  background:
    "hinh nen dong|nen dong|anh nen|phong nen|hinh nen|nen|backgrounds|animated backgrounds|animated background|wallpaper|backdrop|bg|background animation|背景|背景動画|배경|背景图|背景圖",
  technology:
    "ky thuat so|dan cong nghe|cong nghe|lap trinh vien|lap trinh|dan it|tech|developer|programmer|coder|developers|programmers|coding|techie|dev|devs|web developer|software engineer|frontend developer|dan lap trinh|dan dev|テクノロジー|開発者|개발자|开发者|開發者|web dev",
  office: "van phong|cong so|cong ty|corporate",
  engineering:
    "kien truc su|ky su|kien truc|ky thuat|cong trinh|xay dung|architecture|architect|engineer|engineers|architects",
  darkmode: "dark mode|night mode|che do toi|che do dem|sang toi|ngay dem",
  revenue: "doanh thu|sales chart",
  train: "tau hoa|xe lua|doan tau|con tau|tau",
  clock: "dong ho|timepiece",
  download: "tai xuong|tai ve",
  password: "mat khau|passcode",
  profilecard:
    "profile card|profile cards|card profile|personal card|portfolio card|the ca nhan|the ho so|the thong tin ca nhan|the gioi thieu ban than|プロフィールカード|프로필 카드|个人名片|個人名片",
  portfolio:
    "ho so nang luc|trang ho so nang luc|trang gioi thieu ca nhan|personal webpage|personal homepage|trang ho so|ho so ca nhan|ho so|gioi thieu ban than|trang ca nhan|ca nhan|personal profile|about me|pofolio|porfolio|profile|portfolios|portfolio website|personal website|personal site|website ca nhan|website gioi thieu ban than|trang gioi thieu ban than|trang ho so ca nhan|thong tin ca nhan|gioi thieu ca nhan|web ca nhan|profile page|portofolio|portfilio|porfilio|portfoilo|portflio|protfolio|port folio|folio|bio|ポートフォリオ|自己紹介|プロフィール|포트폴리오|프로필|자기소개|作品集|个人主页|個人主頁|个人简介|個人簡介|porftolio",
  glass:
    "kinh trong suot|kinh long|kinh mo|kinh|thuy tinh|liquid glass|frosted glass|glassmorphism|liquidglass|liquid",
  menu: "thanh dieu huong|thanh menu|navigation bar|dieu huong|navbar|navigation|nav|menu dieu huong|nav bar|メニュー|메뉴|菜单|選單",
  bottom: "thanh duoi|duoi cung|bottom nav|bottom bar|tab bar|dock",
  sidebar: "thanh ben|menu ben|side bar",
  header: "dau trang|thanh tren|top bar|topbar|page header|ヘッダー|헤더|页眉|頁首",
  footer: "chan trang|cuoi trang|page footer|フッター|푸터|页脚|頁尾",
  button: "nut bam|nut nhan|nut|buttons|butom|btn|ボタン|버튼|按钮|按鈕",
  switches: "cong tac|bat tat|toggle|switch|slider switch",
  map: "ban do|maps|dia diem",
  filter: "bo loc|loc du lieu",
  upload:
    "tai len|tai tep len|file upload|upload file|upload files|chon file|keo tha file|tai file len",
  avatar: "anh dai dien|hinh dai dien|profile picture|profile photo",
  cart: "gio hang|shopping cart|bag|add to cart|them vao gio|them vao gio hang|カート|장바구니|购物车|購物車",
  sheet: "popup|pop up|modal|bottom sheet|dialog",
  product: "san pham|products|mat hang|商品|제품|产品|產品",
  transitions:
    "chuyen trang|chuyen canh|page transition|transition|page transitions|chuyen doi ngon ngu|language transition",
  chat: "chat bot|chatbot|nhan tin|tro chuyen|hop chat|khung chat|chat box|chatbox|tin nhan|messaging|messenger|チャット|채팅|聊天",
  files: "tep tin|tap tin|quan ly file|file manager",
  login:
    "dang nhap|dangnhap|log in|sign in|signin|login page|login form|sign in page|trang dang nhap|form dang nhap|dang nhap tai khoan|loginpage|ログイン|로그인|登录|登入",
  register:
    "dang ky|dang ki|sign up|signup|registration|sign up page|dang ky tai khoan|新規登録|회원가입|注册|註冊",
  otp: "ma xac thuc|ma xac minh|ma otp|xac thuc|xac minh|nhap ma|one time password|verification code|2fa",
  resetpassword: "quen mat khau|dat lai mat khau|forgot password|reset password",
  loading:
    "man hinh cho|dang tai|cho tai|tai trang|loaders|loader|preloader|loading screen|loading page|page loader|trang cho|man hinh tai|ローディング|로딩|加载|載入",
  spinner: "vong tron|vong xoay|xoay tron",
  progress: "thanh tien trinh|thanh tai|tien do|phan tram|progress bar",
  christmas: "giang sinh|noel|xmas|mua dong|holiday",
  snow: "tuyet roi|tuyet|snowfall",
  search: "search bar|search box|search input|thanh tim kiem|o tim kiem|tim kiem|timkiem|tim nhanh",
  notifications: "thong bao|notification|alerts|chuong",
  music:
    "am nhac|nghe nhac|phat nhac|nhac|music player|audio|bai hat|may nghe nhac|player nhac|music app|音楽|음악|音乐|音樂",
  mail: "hop thu|thu dien tu|email",
  like: "add to favorites|yeu thich san pham|tha tim|tym|trai tim|yeu thich|heart|favorite",
  drag: "keo tha|drag and drop|draggable|keo",
  mobile: "dien thoai|phone|smartphone",
  minimal: "toi gian|don gian|minimalist|simple",
  blue: "mau xanh duong|xanh duong|xanh bien",
  green: "xanh la|xanh luc",
  cosmos: "vu tru|khong gian|space|galaxy",
  light: "anh sang|phat sang|glow",
  language:
    "tieng nhat|tieng viet|tieng anh|doi tieng|doi ngon ngu|chuyen ngon ngu|ngon ngu|language switch|locale",
  workflow: "luong cong viec|quy trinh|flow|work flow",
  todo: "danh sach viec can lam|danh sach cong viec|viec can lam|to do list|todo list|todolist|to do|checklist",
  kanban:
    "bang cong viec|quan ly cong viec|task board|trello|task management|quan ly task|task manager|quan li cong viec",
  hrm: "quan ly nhan su|nhan su|human resources|quan li nhan su",
  chart: "bieu do|do thi|graph|charts|do thi du lieu|graphs|グラフ|차트|图表|圖表",
  calendar: "lich hen|lich|datepicker|date picker",
  pricing:
    "bang gia|goi gia|price|plans|bang bao gia|bao gia|goi dich vu|pricing table|pricing plans|料金表|요금제|价格表|價格表",
  carousel:
    "trinh chieu|slideshow|slide show|slider anh|slider hinh anh|slide anh|bang chuyen|image slider|photo slider",
  contact: "lien he|lien lac",
  copy: "sao chep|clipboard",
  resume:
    "cv ca nhan|cv xin viec|so yeu ly lich|xin viec|cv|ho so xin viec|ho so ung tuyen|ly lich|ban cv|curriculum vitae|c v|resumes|履歴書|職務経歴書|이력서|简历|簡歷|履歷",
  lanyard: "the deo|day deo|the nhan vien|the ten|the id|id badge|name badge",
  passport: "ho chieu|dong dau",
  vinyl: "dia than|dia nhac|may hat|record player|turntable",
  project:
    "trang gioi thieu du an|du an|projects|du an ca nhan|cong trinh ca nhan|プロジェクト|프로젝트|项目|專案",
  photo:
    "hinh anh|anh chup|photos|picture|image|nhiep anh|photography|photographer|hinh chup|写真|사진|摄影|攝影",
  animation:
    "chuyen dong|hieu ung|vfx|motion|animations|dong tac|animate|effects|effect|アニメーション|애니메이션|动效|動效",
  bigtype: "chu lon|chu to|big type|typography",
  page: "pages|web template|website template|layout|layouts|website|websites|web page|webpage|web|trang web|trang|trang mau|ウェブページ|ページ|웹페이지|페이지|网页|網頁|页面|頁面",
  landing:
    "banner|landing page|landing pages|landingpage|home page|homepage|trang chu|trang dich|trang gioi thieu|hero section|ランディングページ|ホームページ|랜딩 페이지|랜딩페이지|홈페이지|落地页|落地頁|首页|首頁",
  pageflip:
    "page flip|pageflip|flip page|flipbook|flip book|page turn|turn page|page fold|fold page|page curl|book flip|lat trang|lat sach|lat giay|gap trang|lat trang sach|ページめくり|페이지 넘기기|翻页|翻頁",
  skills: "ky nang|chuyen mon|skill|スキル|기술 스택|技能",
  career:
    "kinh nghiem|kinh nghiem lam viec|qua trinh lam viec|su nghiep|work history|work experience|employment|職歴|경력|工作经历|工作經歷|kinh nghiem cong viec",
  shop: "ecommerce|e commerce|shopping|online store|store|storefront|webshop|ban hang|cua hang|mua sam|thuong mai dien tu|shop online|ショップ|通販|쇼핑몰|상점|商城|电商|電商|商店|ban san pham",
  sneaker:
    "shoe|shoes|sneakers|footwear|giay the thao|giay chay bo|giay sneaker|doi giay|ban giay|shop giay|スニーカー|靴|운동화|신발|运动鞋|運動鞋|鞋子|鞋|giay dep",
  fashion:
    "ban do thoi trang|thoi trang|quan ao|phu kien|clothing|outfit|apparel|ファッション|패션|时尚|時尚|服装|服裝",
  food: "ban do an|do an|mon an|am thuc|nha hang|thuc an|dat do an|restaurant|fast food|food delivery|do uong|drink|drinks|レストラン|グルメ|음식|식당|美食|餐厅|餐廳",
  coffee: "ca phe|cafe|ca fe|caphe|quan ca phe|coffee shop|コーヒー|카페|커피|咖啡",
  booking:
    "dat lich|dat hen|dat cho|lich kham|dat lich hen|reservation|appointment|bookings|予約|예약|预约|預約",
  tickets: "ticket|dat ve|mua ve|ticket booking|ban ve|chon ghe|チケット|티켓|订票|訂票",
  hotel: "dat phong|khach san|homestay|resort|hotel booking|ホテル|호텔|酒店|旅館",
  travel: "du lich|di du lich|tourism|trip|tour|旅行|旅游|旅遊|여행",
  gallery:
    "trien lam|bo suu tap anh|thu vien anh|photo gallery|image gallery|gallery anh|ギャラリー|갤러리|相册|相冊",
  reader:
    "doc sach|doc truyen|trinh doc|doc bao|ebook|e book|sach|book|books|reading|読書|독서|阅读|閱讀",
  ai: "tri tue nhan tao|artificial intelligence|人工智能|인공지능",
  keyboard: "ban phim|ban phim co|キーボード|키보드|键盘|鍵盤",
  beauty: "my pham|lam dep|cosmetics|コスメ|화장품|美妆|美妝",
  jewelry: "ban do trang suc|trang suc|jewellery|ジュエリー|주얼리|珠宝|珠寶",
  electronics:
    "do cong nghe|ban do cong nghe|do dien tu|ban do dien tu|gadgets|electronic|家電|전자제품|电子产品|電子產品",
  smarthome: "smart home|nha thong minh|nha tu dong|スマートホーム|스마트홈|智能家居",
}
// Match whole tokens across scripts, including Japanese, Korean and Chinese,
// where JavaScript's ASCII word boundary would miss a full query.
const phrases = new Map()
for (const [key, values] of Object.entries(concepts)) {
  for (const value of values.split("|")) {
    let node = phrases
    for (const word of normalizeSearch(value).split(" ")) {
      if (!node.has(word)) node.set(word, new Map())
      node = node.get(word)
    }
    node.set(null, key)
  }
}
function words(normalized) {
  const tokens = normalized.split(" ").filter(Boolean)
  const result = []
  for (let i = 0; i < tokens.length;) {
    let token = tokens[i],
      end = i + 1,
      node = phrases
    for (let j = i; j < tokens.length; j++) {
      node = node.get(tokens[j])
      if (!node) break
      if (node.has(null)) {
        token = node.get(null)
        end = j + 1
      }
    }
    result.push(token)
    i = end
  }
  return result
}
const stop = new Set(
  "a an the find want i for with and show please me that on in to my ui react component components design page style it can you get need give looking would lets something some is of tim cho minh muon mot cai kieu co voi va mau giup toi dung lam nay de cua bang duoc giao dien nao giong nhu dep hay may ban xem nhung gi phan loai them la em nhe di xin nguoi form trong tu chay ra hinh bam nhan dan can tao vai site template templates テンプレート 템플릿 模板 build make create examples example ideas idea how".split(
    " ",
  ),
)
const aliasesByPiece = {
  AgentCircuit:
    "artificial intelligence ai agent workflow pipeline token model llm tri tue nhan tao tac nhan",
  LanternHouse: "smarthome smart home nha thong minh automation iot apartment thermostat can ho",
  ApexGarage: "car ev automotive automobile garage oto o to xe hoi xe dien 3d rotate",
  CounterClub:
    "shop ecommerce e commerce store order sales inventory pos quan ly cua hang ban hang don hang ton kho",
  TeamWeave:
    "project team work management quan ly nhom quan ly cong viec lich lam viec gantt sprint calendar",
  CardCurrent: "banking finance wallet tai chinh vi tien ngan hang credit debit the ngan hang",
  RackSignal: "devops hosting server rack cloud may chu giam sat monitor hardware",
  HarborDispatch: "logistics shipping tracking van giao hang van chuyen ban do map fleet",
  PulseStudio:
    "health healthcare fitness bpm gym run exercise suc khoe nhip tim y te the thao chay bo",
  VisitorTides:
    "analytics traffic website views heatmap statistics thong ke phan tich luot truy cap",
  DropManifest: "upload file upload files",
  StockGrid: "product",
  DuskRelay: "darkmode theme toggle",
  MarbleSwitch: "darkmode theme",
  RevenueLine: "chart revenue",
  DealOdds: "revenue",
  LanyardID: "day the nhan vien name tag badge lo xo elastic spring drag dan hoi giat vat ly",
  PassportProfile: "stamp travel lat trang du lich",
  ResumeFold: "tai xuong download text tear xe giay xe phieu",
  VinylProfile: "music dj scratch",
  PocketBio: "vi dung the tab wallet",
  ProjectDeck: "swipe vuot the work designer design projects showcase",
  ProjectIndex: "gallery trien lam work projects design designer",
  FloatingGallery: "gallery trien lam 3d vuot swipe photo photography photographer",
  BentoProfile: "bio gioi thieu ban than grid",
  GlassIdentity: "danh thiep name card",
  SkillOrbit: "ky nang skills avatar",
  MidnightExpress: "tau hoa xe lua train",
  CodeMonsoon: "matrix mua code hacker rain",
  SiliconPulse: "chip bo mach dien circuit cpu",
  AxisTower: "toa nha cao tang chung cu",
  FloorPlan: "cad ban ve mat bang blueprint",
  WindArray: "dien gio quat gio",
  SpanStudy: "cau treo cay cau",
  CraneYard: "can cau cong truong",
  RadarEcho: "may quet",
  DeskHorizon: "hoang hon cua so",
  OliveWindow: "cay xanh canh la",
  AmberBlinds: "rem cua anh nang",
  SnowGlobe: "qua cau tuyet",
  VaultSlip: "receipt bien lai hoa don may in",
  TrashTray: "thung rac xoa tep",
  DeveloperTerminal: "technology terminal console dev programmer command line dong lenh code",
  GitHubPulse: "technology dev coding contributions open source github",
  PersonalOS: "technology dev desktop windows macos",
  CodeCabin: "technology editor code lap trinh",
  ExperienceJourney: "timeline career history cot moc cong viec",
  SkillRadar: "chart ky nang skills",
  StudyStack: "education hoc van chung chi khoa hoc",
  AchievementShelf: "awards giai thuong thanh tich",
  EditorialHero: "hero magazine tap chi",
  EchoHero: "music festival concert am nhac le hoi",
  FolioStack: "photo photography photographer",
  PolaroidBio: "photo selfie portrait chan dung",
  FilmContact: "photo photography camera film anh phim",
  ShopHeader: "shop shopping ecommerce cart",
  MarketHeader: "shop grocery tap hoa trai cay",
  HollyMarket: "shop gift shopping",
  ReviewLens: "shop review danh gia nhan xet",
  VelvetCinema: "cinema movie xem phim rap phim rap chieu phim",
  PulseSeat: "cinema movie rap phim",
  BookingStrip: "calendar dat lich",
  VisitBook: "calendar dat lich hen",
  MatchaPour: "latte tea tra sua tra xanh",
  CabinTags: "suitcase luggage vali hanh ly",
  PocketPixel: "game gaming console may choi game",
  PearlDrape: "jewelry jewellery necklace pearl day chuyen trang suc ngoc trai",
  PleatFan: "paper fan quat giay quat xep thu cong",
  SliceClub: "pizza banh pizza",
  TrailBeam: "flashlight camping den pin cam trai",
  BoundAtlas: "book sach kien truc",
  RougeStroke: "beauty lipstick son moi my pham",
  EchoBuds: "headphones earbuds tai nghe music audio",
  LoomRug: "rug carpet tham noi that",
  TintFrame: "sunglasses kinh mat kinh ram",
  BloomWrap: "bouquet flowers florist bo hoa hoa tuoi",
  StormShell: "jacket raincoat ao mua ao khoac",
  SushiRail: "sushi do an nhat ban",
  PuzzleCut: "game toy puzzle do choi ghep hinh",
  SpinDesk: "fan quat dien quat ban",
  ParcelBow: "chocolate gift qua tang socola",
  GelatoScoop: "ice cream kem gelato",
  PaceShift: "sneaker running footwear giay the thao giay chay bo size",
  ScentLetter: "perfume fragrance nuoc hoa my pham",
  TypeDeck: "keyboard mechanical ban phim co",
  OrbitDial: "watch clock dong ho deo tay",
  CitrusPop: "soda nuoc ngot giai khat",
  GroovePress: "music vinyl record dia than",
  MaisonStamp: "handbag purse tui xach tui da",
  PrismFinder: "photo camera film may anh",
  LayerDeli: "burger hamburger sandwich banh mi",
  FoldLight: "lamp light den treo trang tri noi that",
}
// Broad queries need useful starting points. Keep "resume" (CV) separate
// from resuming a spinner, and "page" separate from a missing-page message.
// These also act as tags when combined with qualifiers, e.g. "CV for devs".
const topicPicks = {
  page: "SummitHero EchoHero EditorialHero PageTurn BentoProfile StudioShell AtlasWorkspace MetroShell CodeCabin DaybookShell StackBoard PersonalOS LeafWindow QuietReader",
  profilecard: "LanyardID GlassIdentity BentoProfile PolaroidBio PocketBio BusinessFlip HoloPass CityBadge",
  landing: "SummitHero EchoHero EditorialHero",
  pageflip: "PageTurn BoundAtlas PassportProfile",
  reader: "PageTurn QuietReader LeafWindow BoundAtlas",
  resume:
    "ResumeFold ExperienceJourney SkillOrbit SkillRadar StudyStack AchievementShelf DeveloperTerminal GitHubPulse BentoProfile",
  career: "ExperienceJourney ResumeFold AchievementShelf",
  skills: "SkillOrbit SkillRadar ToolBelt LanguageDial SkillMap",
  map: "GlacierMap MetroShell MetroRibbon SpotPickup HarborDispatch",
  search: "SearchHeader SantaSearch MarketHeader GrooveHeader DriveSearch QuickAtlas FossilFile",
  chat: "EchoThread TeamThread NoteComposer BeachReply",
  keyboard: "TypeDeck",
  beauty: "RougeStroke ScentLetter",
  jewelry: "PearlDrape",
  electronics: "EchoBuds TypeDeck PocketPixel PrismFinder",
  sneaker: "PaceShift",
  fashion:
    "StormShell MaisonStamp PaceShift PearlDrape TintFrame OrbitDial RougeStroke ScentLetter",
  food: "LayerDeli SliceClub SushiRail GelatoScoop MatchaPour RoastScale CitrusPop ParcelBow MarketHeader",
  coffee: "RoastScale",
  tickets: "VelvetCinema PulseSeat LakePass ClipTicket",
  booking: "VisitBook StudioSlots StayHeader BookingStrip RoomGrid VelvetCinema PulseSeat LakePass",
  hotel: "StayHeader StudioSlots RoomGrid",
  travel:
    "PassportProfile CabinTags StayHeader LakePass MetroShell SummitHero HaLong FujiDawn ParisBlue GizaMirage LondonChimes SydneySails LibertyHarbor Cappadocia SantoriniSteps AlpineRail TajReflection SaharaGate RioHeights DubaiSpire AngkorLotus SeoulTower TorontoSound",
  gallery:
    "FloatingGallery ProjectIndex FolioStack SliceGallery PhotoStack FilmContact ProjectDeck CaseSlider WorkLoupe",
}
const cache = new WeakMap()
function build(pieces, taxonomy, extras) {
  const vocabulary = new Map(),
    exact = new Map()
  const byId = new Map(pieces.map((piece) => [piece.id, piece]))
  const topics = new Map()
  const tags = new Map()
  for (const [topic, group] of Object.entries(topicPicks)) {
    const picks = group
      .split(" ")
      .map((id) => byId.get(id))
      .filter(Boolean)
    topics.set(topic, picks)
    for (const piece of picks) {
      if (!tags.has(piece)) tags.set(piece, [])
      tags.get(piece).push(topic)
    }
  }
  // Reuse taxonomy labels across pieces during indexing. Only the finished
  // index survives a build, never a history of visitor queries.
  const fieldsSeen = new Map()
  const rows = pieces.map((p) => {
    const title = normalizeSearch(p.name)
    const details = extras?.get(p.id) ?? {}
    for (const key of [title, normalizeSearch(p.id), normalizeSearch(details.title ?? "")])
      if (key) exact.set(key, p)
    const labels = [
      taxonomy.parts[p.part],
      taxonomy.kinds[p.kind],
      ...p.features.map((k) => taxonomy.features[k]),
      ...p.themes.map((k) => taxonomy.themes[k]),
      ...Object.keys(p.palette).map((k) => taxonomy.colors?.[k]),
    ]
    const fields = [
      [p.name, details.title],
      [
        p.part,
        p.kind,
        ...p.features,
        ...p.themes,
        ...Object.keys(p.palette),
        ...p.devices.filter((device) => device.toLowerCase() !== "web"),
        p.features.includes("product-cards") ? "shop product" : "",
        ...labels.filter(Boolean).flatMap((label) => Object.values(label)),
        p.edition === 26 ? "productivity business erp rc26 doanh nghiệp quản lý" : "",
        p.edition === 25 ? "language animation" : "",
        p.part === "background" ? "animation" : "",
        p.features.includes("portfolio-scenes") ? "portfolio" : "",
        aliasesByPiece[p.id],
        details.tags,
      ],
      [p.behavior, p.vi],
    ]
    const terms = new Map()
    const raw = []
    fields.forEach((field, i) => {
      for (const value of field) {
        if (!value) continue
        if (!fieldsSeen.has(value)) {
          const text = normalizeSearch(value)
          fieldsSeen.set(value, { text, tokens: words(text) })
        }
        const { text, tokens } = fieldsSeen.get(value)
        raw.push(text)
        for (const token of tokens) {
          if (!terms.has(token) && !topics.has(token)) terms.set(token, [8, 5, 2][i])
        }
      }
    })
    for (const topic of tags.get(p) ?? []) terms.set(topic, 7)
    // A translated description mentioning personal data or management is
    // not necessarily a profile or a dashboard.
    if (!p.features.includes("dashboard")) terms.delete("dashboard")
    if (!p.features.includes("portfolio") && !p.features.includes("portfolio-scenes"))
      terms.delete("portfolio")
    for (const term of terms.keys()) vocabulary.set(term, (vocabulary.get(term) ?? 0) + 1)
    return {
      p,
      title,
      id: normalizeSearch(p.id),
      terms,
      raw: raw.join(" "),
    }
  })
  return { rows, exact, vocabulary, extras, taxonomy, topics }
}

// Bounded edit distance, including adjacent transpositions. Skip short words,
// acronyms and numeric IDs so an OTP search cannot drift into unrelated results.
function close(a, b) {
  const limit = a.length >= 8 ? 2 : 1
  if (Math.abs(a.length - b.length) > limit) return false
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i),
    older
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      let cost = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + Number(a[i - 1] !== b[j - 1]))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        cost = Math.min(cost, older[j - 2] + 1)
      row.push(cost)
      best = Math.min(best, cost)
    }
    if (best > limit) return false
    older = prev
    prev = row
  }
  return prev[b.length] <= limit
}

export function searchPieces(pieces, query, taxonomy, extras) {
  const q = normalizeSearch(query)
  if (!q) return []
  let data = cache.get(pieces)
  if (!data || data.extras !== extras || data.taxonomy !== taxonomy) {
    data = build(pieces, taxonomy, extras)
    cache.set(pieces, data)
  }
  const { rows, exact, vocabulary, topics } = data
  const named = exact.get(q)
  if (named) return [named]
  const intent = q
    .replace(/\b(?:thiet ke|giao dien|phu hop|kieu nhu|y tuong|looking for|i want|show me)\b/g, " ")
    .replace(/\btim kiem (?=.+)/, "")
    .replace(
      /\bban (?=dong ho|my pham|tui xach|dien thoai|ao khoac|son moi|ca phe|hoa tuoi)\b/,
      "shop ",
    )
    .trim()
  const tokens = [...new Set(words(intent || q))].slice(0, 20)
  if (["template", "templates"].includes(q)) tokens[0] = "page"
  const useful = tokens.filter((w) => !stop.has(w))
  const requested = useful.length ? useful : tokens.includes("page") ? ["page"] : tokens
  // Accents collapse giày (shoe) and giấy (paper). Preserve paper in phrases
  // such as "xé giấy" and treat a product search as footwear.
  if (
    requested.includes("giay") &&
    requested.every((word) => ["giay", "shop", "product", "productcards", "fashion"].includes(word))
  )
    requested[requested.indexOf("giay")] = "sneaker"
  if (requested.includes("resume") && requested.includes("background")) {
    requested.splice(requested.indexOf("resume"), 1)
    if (!requested.includes("portfolio")) requested.push("portfolio")
  }
  if (q === "it") requested[0] = "technology"
  if (requested.includes("resume") && requested.includes("portfolio"))
    requested.splice(requested.indexOf("portfolio"), 1)
  if (
    requested.length === 1 &&
    !vocabulary.has(requested[0]) &&
    /^[a-z]{4,32}$/.test(requested[0])
  ) {
    const similar = rows.filter((row) => close(requested[0], row.id))
    if (similar.length) return similar.map((row) => row.p)
    const corrections = Object.keys(concepts).filter(
      (key) => key.length >= 4 && close(requested[0], key),
    )
    if (corrections.length === 1) requested[0] = corrections[0]
  }
  if (requested.length === 1) {
    const [key] = requested
    if (topics.has(key)) return topics.get(key).slice()
    if (["loading", "background", "header", "footer"].includes(key))
      return pieces.filter((p) => p.part === key)
    if (key === "dashboard")
      return pieces
        .filter((p) => p.features.includes("dashboard"))
        .sort((a, b) => (b.edition ?? 0) - (a.edition ?? 0))
    if (key === "productcards") return pieces.filter((p) => p.features.includes("product-cards"))
    if (key === "portfolio")
      return pieces.filter(
        (p) => p.features.includes("portfolio") || p.features.includes("portfolio-scenes"),
      )
    if (key === "404") return pieces.filter((p) => p.part === "not-found")
    if (key === "button") return pieces.filter((p) => p.kind === "button")
    if (
      [
        "otp",
        "sheet",
        "cart",
        "transitions",
        "kanban",
        "todo",
        "hrm",
        "workflow",
        "login",
        "register",
        "technology",
        "engineering",
        "office",
      ].includes(key)
    )
      return pieces.filter((p) => p.features.includes(key))
    if (["glass", "christmas"].includes(key)) return pieces.filter((p) => p.themes.includes(key))
  }
  // Reuse topic ordering for combinations instead of falling back to catalog
  // order on ties. A CV should still lead when the user adds a filler word.
  const focus = topics.get(requested.find((key) => topics.has(key)))
  const partial = requested.map((word) => {
    const targets = new Map([[word, 1]])
    const known = vocabulary.has(word)
    if (!known && /^[a-z]{4,32}$/.test(word)) {
      for (const key of vocabulary.keys()) {
        if (key.startsWith(word)) targets.set(key, 0.82)
        else if (key.length >= 4 && close(word, key)) targets.set(key, 0.68)
      }
    }
    const frequency = vocabulary.get(word) ?? 0
    return { word, targets, known, weight: 1 + Math.log((rows.length + 1) / (frequency + 1)) }
  })
  const result = []
  const anchors = requested.filter(
    (w) =>
      Object.hasOwn(concepts, w) &&
      !["animation", "button", "minimal", "light", "mobile", "drag"].includes(w),
  )
  for (const { p, title, id, terms, raw } of rows) {
    let hits = 0,
      score = 0
    for (const { word, targets, known, weight } of partial) {
      let best = 0
      for (const [term, factor] of targets) best = Math.max(best, (terms.get(term) ?? 0) * factor)
      if (!best && (id.startsWith(word) || title.startsWith(word))) best = 5
      if (!best && !known && /[^\x00-\x7f]/.test(word) && raw.includes(word)) best = 1
      if (best) {
        hits++
        score += weight * best
      }
    }
    if (!hits) continue
    if (
      hits < Math.ceil(requested.length * 0.6) &&
      (!anchors.length || !anchors.every((w) => terms.has(w)))
    )
      continue
    result.push({ p, hits, score: score + (title.startsWith(q) ? 16 : 0) })
  }
  const byDashboard = requested.includes("dashboard")
  const ranks = new Map(focus?.map((p, i) => [p, i]))
  const rank = (piece) => ranks.get(piece) ?? rows.length
  result.sort(
    (a, b) =>
      b.hits - a.hits ||
      rank(a.p) - rank(b.p) ||
      b.score - a.score ||
      (byDashboard ? (b.p.edition ?? 0) - (a.p.edition ?? 0) : 0),
  )
  const best = result[0]?.hits
  return result.filter((row) => row.hits === best).map((entry) => entry.p)
}
