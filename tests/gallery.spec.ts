import { chooseSiteLanguage } from "./visit"
import catalog from "../src/registry.json" with { type: "json" }
import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"

test("gallery, filtering, preferences and saved items", async ({ page }) => {
  await page.goto("/")
  const cards = page.locator("article")
  await expect(cards).toHaveCount(catalog.length)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(900)
  await page.screenshot({ path: "test-results/desktop.jpg" })
  const parts = page.getByRole("group", { name: "UI part", exact: true })
  for (const [name, count] of Object.entries({
    Header: 15,
    Content: 264,
    Footer: 12,
    "Menu Bar": 38,
    Access: 78,
    Background: 65,
    Loading: 24,
    "404": 24,
  })) {
    await parts.getByRole("button", { name, exact: true }).click()
    await expect(cards).toHaveCount(count)
  }
  await parts.getByRole("button", { name: "All" }).click()
  await page.keyboard.press("/")
  await page.keyboard.type("orbit dock")
  await expect(cards).toHaveCount(1)
  await page.locator(".mark").click()
  await chooseSiteLanguage(page, "vi")
  await page.locator(".theme").click()
  await page.reload()
  await page.getByText("Đã lưu", { exact: false }).first().click()
  await expect(cards).toHaveCount(1)
  await expect(page.locator(".light")).toBeVisible()
  await page.locator(".mark").click()
  await expect(cards).toHaveCount(0)
})
// A fresh page per part lets the browser release expensive previews between groups.
for (const part of new Set(catalog.map((p) => p.part))) {
  test(`live interactions · ${part}`, async ({ page }) => {
    test.setTimeout(360000)
    await page.goto("/?part=" + part)
    const cards = page.locator("article[data-piece]")
    await expect(cards).toHaveCount(catalog.filter((p) => p.part === part).length)
    const ids = await cards.evaluateAll((nodes) => nodes.map((n) => n.getAttribute("data-piece")))
    expect(ids.sort()).toEqual(catalog.filter((p) => p.part === part).map((p) => p.id).sort())
    for (const card of await cards.all()) {
      const id = await card.getAttribute("data-piece")
      const piece = card.locator(".demo")
      await card.scrollIntoViewIfNeeded()
      const first = piece.locator("button:enabled,a,select:enabled,input[type=radio]:enabled,input[type=checkbox]:enabled,input[type=search]:enabled,input[placeholder]:enabled").first()
      const slider = piece.locator("input[type=range]:enabled").first()
      await first.or(slider).first().waitFor({ state: "attached", timeout: 15000 })
      if (!(await first.count())) {
        await slider.press("ArrowRight")
      } else if (await first.evaluate((el) => el.tagName === "SELECT")) {
        await first.selectOption((await first.locator("option").allTextContents()).includes("VI") ? "VI" : { index: 1 })
      } else await first.click()

      // Assert while each lazy preview is mounted, before scrolling it out of view.
      if (id === "PhotoStack") await expect(piece.locator(".fg-photostack img").nth(1)).toHaveAttribute("data-depth", "0")
      if (id === "FrostForecast") await expect(piece.locator(".fg-frostforecast")).toContainText("75°F")
      if (id === "PulseLike") await expect(piece.locator(".fg-pulselike")).toContainText("129")
      if (id === "LocaleFooter") await expect(piece.locator(".fg-localefooter")).toContainText("Bảo mật")
      if (id === "OrbitDock") {
        const last = piece.locator(".fg-orbitdock button").last()
        await last.click()
        await expect(last).toHaveAttribute("aria-pressed", "true")
      }
      if (id === "SearchHeader") {
        const input = piece.locator(".fg-searchheader input")
        await input.fill("Test")
        await input.press("Enter")
        await expect(card.locator(".stage output").filter({ hasText: "Test" })).toBeVisible()
      }
    }
  })
}
const mapping: Record<string, string> = {
  "Agent Circuit": "AgentCircuit",
  "Lantern House": "LanternHouse",
  "Apex Garage": "ApexGarage",
  "Counter Club": "CounterClub",
  "Team Weave": "TeamWeave",
  "Card Current": "CardCurrent",
  "Rack Signal": "RackSignal",
  "Harbor Dispatch": "HarborDispatch",
  "Pulse Studio": "PulseStudio",
  "Visitor Tides": "VisitorTides",
  "Ion Helix": "IonHelix",
  "Synth Mesa": "SynthMesa",
  "Silicon Pulse": "SiliconPulse",
  "Gravity Disc": "GravityDisc",
  "Vector Tunnel": "VectorTunnel",
  "Spectral Core": "SpectralCore",
  "Magnetic Drift": "MagneticDrift",
  "Cloud Layers": "CloudLayers",
  "Code Monsoon": "CodeMonsoon",
  "Radar Echo": "RadarEcho",
  "Amber Blinds": "AmberBlinds",
  "Paper Tides": "PaperTides",
  "Olive Window": "OliveWindow",
  "Quiet Atrium": "QuietAtrium",
  "Silk Current": "SilkCurrent",
  "Gilded Pond": "GildedPond",
  "Petal Memo": "PetalMemo",
  "Frost Panes": "FrostPanes",
  "Linen Bay": "LinenBay",
  "Desk Horizon": "DeskHorizon",
  "Span Study": "SpanStudy",
  "Axis Tower": "AxisTower",
  "Ribbed Vault": "RibbedVault",
  "Exploded Habitat": "ExplodedHabitat",
  "Wind Array": "WindArray",
  "Crane Yard": "CraneYard",
  "Floor Plan": "FloorPlan",
  "Brass Mechanics": "BrassMechanics",
  "Contour Survey": "ContourSurvey",
  "Spillway": "Spillway",
  "Sprint Relay": "SprintRelay",
  "Bug Patrol": "BugPatrol",
  "Press Room": "PressRoom",
  "Swimlane Lens": "SwimlaneLens",
  "Priority Stack": "PriorityStack",
  "Ticket Owners": "TicketOwners",
  "Point Pool": "PointPool",
  "Blocker Desk": "BlockerDesk",
  "Launch List": "LaunchList",
  "Pocket Tasks": "PocketTasks",
  "Deadline Deck": "DeadlineDeck",
  "Focus Order": "FocusOrder",
  "Habit Row": "HabitRow",
  "Repeat Rules": "RepeatRules",
  "Inbox Zero": "InboxZero",
  "Node Loom": "NodeLoom",
  "Field Bridge": "FieldBridge",
  "Release Rail": "ReleaseRail",
  "Signoff Queue": "SignoffQueue",
  "Branch Rule": "BranchRule",
  "Trigger Map": "TriggerMap",
  "Merge Gate": "MergeGate",
  "Run Inspector": "RunInspector",
  "Leave Desk": "LeaveDesk",
  "Office Week": "OfficeWeek",
  "Shift Roster": "ShiftRoster",
  "Pay Stub": "PayStub",
  "First Day": "FirstDay",
  "People Index": "PeopleIndex",
  "Hiring Lane": "HiringLane",
  "Time Sheet": "TimeSheet",
  "Skill Map": "SkillMap",
  "Review Pulse": "ReviewPulse",
  "Deal River": "DealRiver",
  "Client Finder": "ClientFinder",
  "Lead Score": "LeadScore",
  "Follow Ups": "FollowUps",
  "Client Trail": "ClientTrail",
  "Deal Odds": "DealOdds",
  "Renewal Desk": "RenewalDesk",
  "Revenue Line": "RevenueLine",
  "Churn Watch": "ChurnWatch",
  "Latency Trace": "LatencyTrace",
  "Server Vitals": "ServerVitals",
  "Goal Orbit": "GoalOrbit",
  "Source Mix": "SourceMix",
  "Region Split": "RegionSplit",
  "Metric Brief": "MetricBrief",
  "Studio Slots": "StudioSlots",
  "Room Grid": "RoomGrid",
  "Week Picker": "WeekPicker",
  "Day Strip": "DayStrip",
  "Time Zone Pair": "TimeZonePair",
  "Meeting RSVP": "MeetingRSVP",
  "Stock Grid": "StockGrid",
  "Cell Studio": "CellStudio",
  "Order Lookup": "OrderLookup",
  "Role Matrix": "RoleMatrix",
  "Batch Rows": "BatchRows",
  "Column Chooser": "ColumnChooser",
  "Drive Search": "DriveSearch",
  "Trash Tray": "TrashTray",
  "Share Roles": "ShareRoles",
  "Disk Atlas": "DiskAtlas",
  "Drop Manifest": "DropManifest",
  "Team Thread": "TeamThread",
  "Alert Channels": "AlertChannels",
  "Unread Sweep": "UnreadSweep",
  "Mention Peek": "MentionPeek",
  "Quiet Hours": "QuietHours",
  "Invoice Draft": "InvoiceDraft",
  "Budget Split": "BudgetSplit",
  "Tip Split": "TipSplit",
  "Expense Inbox": "ExpenseInbox",
  "Cash Log": "CashLog",
  "Savings Pots": "SavingsPots",
  "Cabin Tags": "CabinTags",
  "Matcha Pour": "MatchaPour",
  "Pocket Pixel": "PocketPixel",
  "Pearl Drape": "PearlDrape",
  "Pleat Fan": "PleatFan",
  "Slice Club": "SliceClub",
  "Trail Beam": "TrailBeam",
  "Bound Atlas": "BoundAtlas",
  "Rouge Stroke": "RougeStroke",
  "Echo Buds": "EchoBuds",
  "Loom Rug": "LoomRug",
  "Roast Scale": "RoastScale",
  "Tint Frame": "TintFrame",
  "Bloom Wrap": "BloomWrap",
  "Storm Shell": "StormShell",
  "Sushi Rail": "SushiRail",
  "Puzzle Cut": "PuzzleCut",
  "Spin Desk": "SpinDesk",
  "Parcel Bow": "ParcelBow",
  "Gelato Scoop": "GelatoScoop",
  "Pace Shift": "PaceShift",
  "Scent Letter": "ScentLetter",
  "Type Deck": "TypeDeck",
  "Orbit Dial": "OrbitDial",
  "Citrus Pop": "CitrusPop",
  "Groove Press": "GroovePress",
  "Maison Stamp": "MaisonStamp",
  "Prism Finder": "PrismFinder",
  "Layer Deli": "LayerDeli",
  "Fold Light": "FoldLight",
  "Lanyard ID": "LanyardID",
  "Bento Profile": "BentoProfile",
  "Glass Identity": "GlassIdentity",
  "Polaroid Bio": "PolaroidBio",
  "Developer Terminal": "DeveloperTerminal",
  "Passport Profile": "PassportProfile",
  "Vinyl Profile": "VinylProfile",
  "Editorial Hero": "EditorialHero",
  "Resume Fold": "ResumeFold",
  "Studio Ticket": "StudioTicket",
  "Split Persona": "SplitPersona",
  "Letter Bio": "LetterBio",
  "City Badge": "CityBadge",
  "Type Signature": "TypeSignature",
  "Pocket Bio": "PocketBio",
  "Project Deck": "ProjectDeck",
  "Floating Gallery": "FloatingGallery",
  "Project Index": "ProjectIndex",
  "Case Slider": "CaseSlider",
  "Film Contact": "FilmContact",
  "Launch Log": "LaunchLog",
  "Project Reel": "ProjectReel",
  "Poster Roll": "PosterRoll",
  "Case File": "CaseFile",
  "Work Loupe": "WorkLoupe",
  "Skill Orbit": "SkillOrbit",
  "Experience Journey": "ExperienceJourney",
  "Achievement Shelf": "AchievementShelf",
  "GitHub Pulse": "GitHubPulse",
  "Skill Radar": "SkillRadar",
  "Tool Belt": "ToolBelt",
  "Language Dial": "LanguageDial",
  "Study Stack": "StudyStack",
  "Social Dock": "SocialDock",
  "Availability Card": "AvailabilityCard",
  "Contact Capsule": "ContactCapsule",
  "Mail Press": "MailPress",
  "Booking Strip": "BookingStrip",
  "Project Brief": "ProjectBrief",
  "Business Flip": "BusinessFlip",
  "Pixel Avatar": "PixelAvatar",
  "Personal OS": "PersonalOS",
  "Holo Pass": "HoloPass",
  "Portrait Shutter": "PortraitShutter",
  "Gravity Type": "GravityType",
  "Signal Portrait": "SignalPortrait",
  "Paper Fan": "PaperFan",
  "Neon Monogram": "NeonMonogram",
  "Orbit Clock": "OrbitClock",
  "Disco Bloom": "DiscoBloom",
  "Spend Curve": "SpendCurve",
  "Locale Rush": "LocaleRush",
  "Gate Flip": "GateFlip",
  "Ripple Locale": "RippleLocale",
  "Bin Undo": "BinUndo",
  "Link Scope": "LinkScope",
  "Nap Bell": "NapBell",
  "Bag Counter": "BagCounter",
  "Cookie Dial": "CookieDial",
  "Photo Budget": "PhotoBudget",
  "Mood Meter": "MoodMeter",
  "Type Scale": "TypeScale",
  "Split Tab": "SplitTab",
  "Data Slip": "DataSlip",
  "Vault Slip": "VaultSlip",
  "Visit Book": "VisitBook",
  "Session Guard": "SessionGuard",
  "Usage Ledger": "UsageLedger",
  "Proof Queue": "ProofQueue",
  "Coast Reader": "CoastReader",
  "Plan Invoice": "PlanInvoice",
  "Spot Pickup": "SpotPickup",
  "Change Feed": "ChangeFeed",
  "Review Lens": "ReviewLens",
  "Pearl Heart": "PearlHeart",
  "Aqua Shutter": "AquaShutter",
  "Frost Pin": "FrostPin",
  "Silk Send": "SilkSend",
  "Dew Bloom": "DewBloom",
  "Tide Volume": "TideVolume",
  "Dusk Relay": "DuskRelay",
  "Spectrum Drop": "SpectrumDrop",
  "Polar Dial": "PolarDial",
  "Veil Focus": "VeilFocus",
  "Lagoon Dock": "LagoonDock",
  "Petal Fan": "PetalFan",
  "Film Strip": "FilmStrip",
  "Quartz Rail": "QuartzRail",
  "Reef Tools": "ReefTools",
  "Lumen Steps": "LumenSteps",
  "Ink Command": "InkCommand",
  "Silk Path": "SilkPath",
  "Nimbus Day": "NimbusDay",
  "Lake Pass": "LakePass",
  "Bloom Stats": "BloomStats",
  "Cradle Cards": "CradleCards",
  "Quiet Reader": "QuietReader",
  "Pulse Seat": "PulseSeat",
  "Glide Parcel": "GlideParcel",
  "Offset Poster": "OffsetPoster",
  "Cove Plan": "CovePlan",
  "Prism Faq": "PrismFaq",
  "Aurora Footer": "AuroraFooter",
  "Beach Reply": "BeachReply",
  "Bare Arc": "BareArc",
  "Dot Fade": "DotFade",
  "Tick Wheel": "TickWheel",
  "Jelly Beads": "JellyBeads",
  "Rune Dial": "RuneDial",
  "Ion Tracks": "IonTracks",
  "Brush Loop": "BrushLoop",
  "Line Pass": "LinePass",
  "Tape Blocks": "TapeBlocks",
  "Echo Bars": "EchoBars",
  "Last Roar": "LastRoar",
  "Cave Echo": "CaveEcho",
  "Stone Gate": "StoneGate",
  "Fossil File": "FossilFile",
  "Ice Age": "IceAge",
  "Void Wake": "VoidWake",
  "Star Door": "StarDoor",
  "Lunar Grid": "LunarGrid",
  "Astral Map": "AstralMap",
  "Red Planet": "RedPlanet",
  "Festive Pour": "FestivePour",
  "Snow Relay": "SnowRelay",
  "Candy Circuit": "CandyCircuit",
  "Holly Chase": "HollyChase",
  "Noel Halo": "NoelHalo",
  "Fir Trail": "FirTrail",
  "North Stamp": "NorthStamp",
  "Tangled Lights": "TangledLights",
  "Cookie Crumb": "CookieCrumb",
  "Snow Parcel": "SnowParcel",
  "Comet Loop": "CometLoop",
  "Citrus Spin": "CitrusSpin",
  "Iris Drive": "IrisDrive",
  "Silk Stream": "SilkStream",
  "Rail Charge": "RailCharge",
  "Dead Air": "DeadAir",
  "Deep Cut": "DeepCut",
  "Paper Ghost": "PaperGhost",
  "Gate Closed": "GateClosed",
  "Sunken Link": "SunkenLink",
  "Tidal Fill": "TidalFill",
  "Pixel Transfer": "PixelTransfer",
  "Petal Pulse": "PetalPulse",
  "Story Skeleton": "StorySkeleton",
  "Lost Signal": "LostSignal",
  "Wrong Turn": "WrongTurn",
  "Missing Page": "MissingPage",
  "Cloud Index": "CloudIndex",
  "Midnight Express": "MidnightExpress",
  "Stocking Dock": "StockingDock",
  "Holly Market": "HollyMarket",
  "Solstice Vale": "SolsticeVale",
  "Ginger Tabs": "GingerTabs",
  "Santa Search": "SantaSearch",
  "Brass Noel": "BrassNoel",
  "Bauble Bar": "BaubleBar",
  "Alpine Header": "AlpineHeader",
  "Snow Globe": "SnowGlobe",
  "Velvet Parcel": "VelvetParcel",
  "Fir Lights": "FirLights",
  "Advent House": "AdventHouse",
  "Cocoa Switch": "CocoaSwitch",
  "Polar Post": "PolarPost",
  "Cherry Pop": "CherryPop",
  "Alloy Wave": "AlloyWave",
  "Market Header": "MarketHeader",
  "Magma Lock": "MagmaLock",
  "Petal Bar": "PetalBar",
  "Carbon Copy": "CarbonCopy",
  "Boreal Tide": "BorealTide",
  "Crew Signup": "CrewSignup",
  "Star Vault": "StarVault",
  "Groove Header": "GrooveHeader",
  "Leaf Window": "LeafWindow",
  "Mint Charge": "MintCharge",
  Velour: "Velour",
  "Night Bell": "NightBell",
  "Pocket Print": "PocketPrint",
  "Lunar Bar": "LunarBar",
  "Seat Meter": "SeatMeter",
  "Clip Ticket": "ClipTicket",
  "Key Reset": "KeyReset",
  "Week Planner": "WeekPlanner",
  "Summit Hero": "SummitHero",
  "Route Chart": "RouteChart",
  "Vocal Ribbon": "VocalRibbon",
  "Ink Proof": "InkProof",
  "Cut Loop": "CutLoop",
  "Harbor Sheet": "HarborSheet",
  "Trail Tree": "TrailTree",
  "Quick Atlas": "QuickAtlas",
  "Post Footer": "PostFooter",
  "Note Composer": "NoteComposer",
  "Reel Roll": "ReelRoll",
  "Ion Burst": "IonBurst",
  "Zip Trail": "ZipTrail",
  "Grid Shift": "GridShift",
  "Velvet Cue": "VelvetCue",
  "Lemon Press": "LemonPress",
  "Pixel Dive": "PixelDive",
  "Tide Lens": "TideLens",
  "Carbon Print": "CarbonPrint",
  "Air Spring": "AirSpring",
  "Fusion OTP": "FusionOtp",
  "Airfold Mail": "AirfoldMail",
  "Runway OTP": "RunwayOtp",
  "Portico Login": "PorticoLogin",
  "Aster OTP": "AsterOtp",
  "Pulse Login": "PulseLogin",
  "Bloom OTP": "BloomOtp",
  "Tube Mail": "TubeMail",
  "Event Horizon": "EventHorizon",
  "Night Login": "NightLogin",
  "Prism Shift": "PrismShift",
  "Studio Shell": "StudioShell",
  "Cipher OTP": "CipherOtp",
  "Ring World": "RingWorld",
  "Polar Veil": "PolarVeil",
  "Air Mail": "AirMail",
  "Echo Hero": "EchoHero",
  "Spiral Atlas": "SpiralAtlas",
  "Petal Nav": "PetalNav",
  "Seed Signup": "SeedSignup",
  "Focal Point": "FocalPoint",
  "Metro Shell": "MetroShell",
  "Print Carousel": "PrintCarousel",
  "Flux Garden": "FluxGarden",
  "Code Cabin": "CodeCabin",
  "Postmark Link": "PostmarkLink",
  "Helio Flare": "HelioFlare",
  "Plan Switch": "PlanSwitch",
  "Browser Shelf": "BrowserShelf",
  "Dispatch Inbox": "DispatchInbox",
  "Branch Path": "BranchPath",
  "Column Desk": "ColumnDesk",
  "Team Invite": "TeamInvite",
  "Loop Status": "LoopStatus",
  "Page Turn": "PageTurn",
  "Vault Reset": "VaultReset",
  "Pulse Report": "PulseReport",
  "Chapter Track": "ChapterTrack",
  "Daybook Shell": "DaybookShell",
  "Paper FAQ": "PaperFaq",
  "Ripple Type": "RippleType",
  "Lustre Wallet": "LustreWallet",
  "Star Thread": "StarThread",
  "Pearl Bar": "PearlBar",
  "Plasma Keys": "PlasmaKeys",
  "Silk Timer": "SilkTimer",
  "Marble Switch": "MarbleSwitch",
  "Glacier Map": "GlacierMap",
  "Vinyl Crate": "VinylCrate",
  "Archive Lens": "ArchiveLens",
  "Beacon Rail": "BeaconRail",
  "Neon Trace": "NeonTrace",
  "Mosaic Field": "MosaicField",
  "Wax Seal": "WaxSeal",
  "Pour Measure": "PourMeasure",
  "Index Header": "IndexHeader",
  "Solar Planner": "SolarPlanner",
  "Tempo Pad": "TempoPad",
  "Iris Compare": "IrisCompare",
  "Polar Menu": "PolarMenu",
  "Relay Toggle": "RelayToggle",
  "Drift Inbox": "DriftInbox",
  "Stay Header": "StayHeader",
  "Ribbon Trim": "RibbonTrim",
  "Stack Board": "StackBoard",
  "Stamp Footer": "StampFooter",
  "Crystal Files": "CrystalFiles",
  "Courier Lane": "CourierLane",
  "Focus Rail": "FocusRail",
  "Contrast Bench": "ContrastBench",
  "Island Score": "IslandScore",
  "Atlas Footer": "AtlasFooter",
  "Light Console": "LightConsole",
  "Voice Atlas": "VoiceAtlas",
  "Folio Stack": "FolioStack",
  "Raked Sound": "RakedSound",
  "Frost Trace": "FrostTrace",
  "Morph Rail": "MorphRail",
  "Reed Glass": "ReedGlass",
  "Particle Relay": "ParticleRelay",
  "Lagoon Tabs": "LagoonTabs",
  "Lumen Clock": "LumenClock",
  "Halo Mixer": "HaloMixer",
  "Mercury Type": "MercuryType",
  "Satin Palette": "SatinPalette",
  "Lucent Header": "LucentHeader",
  "Aero Island": "AeroIsland",
  "Echo Thread": "EchoThread",
  "Iris Rail": "IrisRail",
  "Melt Menu": "MeltMenu",
  "Ripple Pass": "RipplePass",
  "Shutter Dial": "ShutterDial",
  "Paper Index": "PaperIndex",
  "Pixel Stamp": "PixelStamp",
  "Vector Spring": "VectorSpring",
  "Liquid Dock": "LiquidDock",
  "Crystal Bloom": "CrystalBloom",
  "Mist Player": "MistPlayer",
  "Vista Rail": "VistaRail",
  "Dew Switch": "DewSwitch",
  "Tide Gauge": "TideGauge",
  "Solar Lens": "SolarLens",
  "Signal Flag": "SignalFlag",
  "Liquid Chrome": "LiquidChrome",
  "Silk Field": "SilkField",
  "Atlas Workspace": "AtlasWorkspace",
  "Reel Deck": "ReelDeck",
  "Drift Tabs": "DriftTabs",
  "Gravity Well": "GravityWell",
  "Glacier Header": "GlacierHeader",
  "Command Deck": "CommandDeck",
  "Window Frame": "WindowFrame",
  "Studio Menu": "StudioMenu",
  "Folio Footer": "FolioFooter",
  "Tide Sheet": "TideSheet",
  "Summit Bar": "SummitBar",
  "Flux Orb": "FluxOrb",
  "Prism Pass": "PrismPass",
  "Slice Gallery": "SliceGallery",
  "Spring Menu": "SpringMenu",
  "Warp Drive": "WarpDrive",
  "Flip Clock": "FlipClock",
  "Orbit Dock": "OrbitDock",
  "Photo Stack": "PhotoStack",
  "Copy Link": "CopyLink",
  "Studio Sidebar": "StudioRail",
  "Glass Weather": "FrostForecast",
  "Nova Header": "NovaHeader",
  "Sliding Tabs": "SegmentTabs",
  "Pulse Like": "PulseLike",
  "Index Footer": "IndexFooter",
  "Boarding Pass": "PassCard",
  "Icon Rail": "IconRail",
  "Archive Search": "SearchHeader",
  "Studio Contact": "ContactFooter",
  "Bubble Nav": "BubbleNav",
  "Launch Button": "LaunchButton",
  "Flora Header": "ShopHeader",
  "Locale Footer": "LocaleFooter",
  "Velvet Cinema": "VelvetCinema",
  "Tide Almanac": "TideAlmanac",
  "Metro Ribbon": "MetroRibbon",
  "Prism Mixer": "PrismMixer",
  "Studio Hours": "StudioHours",
  "Baggage Loop": "BaggageLoop",
  "Ink Offset": "InkOffset",
  "Ha Long": "HaLong",
  "Fuji Dawn": "FujiDawn",
  "Paris Blue": "ParisBlue",
  "Giza Mirage": "GizaMirage",
  "London Chimes": "LondonChimes",
  "Sydney Sails": "SydneySails",
  "Liberty Harbor": "LibertyHarbor",
  Cappadocia: "Cappadocia",
  "Santorini Steps": "SantoriniSteps",
  "Alpine Rail": "AlpineRail",
  "Taj Reflection": "TajReflection",
  "Sahara Gate": "SaharaGate",
  "Rio Heights": "RioHeights",
  "Dubai Spire": "DubaiSpire",
  "Angkor Lotus": "AngkorLotus",
  "Seoul Tower": "SeoulTower",
  "Toronto Sound": "TorontoSound",
  "Pulse Desk": "PulseDesk",
  "Parcel Alerts": "ParcelAlerts",
  "Field Journal": "FieldJournal",
  "Folder Tree": "FolderTree",
}

// A fresh page per batch releases preview state, canvases and clipboard data.
// Partition by registry ID so a different gallery order cannot skip a sample.
for (const part of new Set(catalog.map((piece) => piece.part))) {
  const group = catalog.filter((piece) => piece.part === part)
  const batchSize = 40
  for (let start = 0; start < group.length; start += batchSize) {
    const batch = group.slice(start, start + batchSize)
    const suffix =
      group.length > batchSize ? " · " + (start + 1) + "–" + (start + batch.length) : ""
    test(
      "copy every code sample and prompt, mobile and desktop previews · " + part + suffix,
      async ({ page }) => {
        test.setTimeout(210000)
        await page.emulateMedia({ reducedMotion: "reduce" })
        await page.goto("/?part=" + part)
        const expectedNames = group.map((piece) => piece.name).sort()
        const titles = page.locator("article .title")
        await expect(titles).toHaveCount(expectedNames.length)
        expect((await titles.allTextContents()).sort()).toEqual(expectedNames)
        const dialog = page.locator("dialog")
        for (const piece of batch) {
          const card = page.locator('article[data-piece="' + piece.id + '"]')
          await card.scrollIntoViewIfNeeded()
          const name = await card.locator(".title").innerText()
          const expected = mapping[name]
          await expect(card.locator(".demo > div")).toHaveClass("fg-" + expected.toLowerCase())
          await card.locator(".source").click()
          for (const tab of name === "Sliding Tabs" ? [1, 2, 3, 4] : [1, 2, 3]) {
            await dialog.locator(".tools button").nth(tab).click()
            const content = await dialog.locator("pre").innerText()
            if (tab === 1) expect(content).toContain("export default function " + expected)
            else if (tab === 2) {
              expect(content).toContain("Implement " + name + " in React")
              for (const section of [
                "Element order",
                "Position, sizing and spacing",
                "Typography",
                "Color and surface",
                "States and input",
                "Effects and stacking",
                "Small screens",
                "Motion paths and timing",
              ])
                expect(content).toContain(section + "\n")
              expect(content).toContain("/src/pieces/" + expected + ".tsx")
            } else if (tab === 3 && name === "Sliding Tabs")
              expect(content).toContain("pub fn SlidingTabs")
            else expect(JSON.parse(content).name).toEqual(name)
            await dialog.locator(".cta").click()
            const clipboard = await page.evaluate(() => navigator.clipboard.readText())
            expect(clipboard.replaceAll("\r\n", "\n")).toEqual(content.replaceAll("\r\n", "\n"))
          }
          await dialog.locator(".tools button").first().click()
          await dialog.getByLabel("Mobile", { exact: true }).click()
          await expect(dialog.locator(".mobile .demo")).toBeVisible()
          await dialog.getByLabel("Desktop", { exact: true }).click()
          await expect(dialog.locator(".desktop .demo")).toBeVisible()
          await page.keyboard.press("Escape")
        }
      },
    )
  }
}
test("phone viewport and narrow widths", async ({ page }) => {
  test.setTimeout(120000)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  await expect(page.locator("article")).toHaveCount(catalog.length)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(900)
  await page.screenshot({ path: "test-results/phone.jpg" })
  await visitPreviews(page)
  for (const width of [320, 375, 640, 768, 1024, 1120, 1440]) {
    await page.setViewportSize({ width, height: 840 })
    await page.waitForTimeout(100)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(
      await page.locator(".demo").evaluateAll((nodes) =>
        nodes
          .filter((node) => {
            const frame = node.parentElement!.getBoundingClientRect(),
              rect = node.getBoundingClientRect()
            return rect.width > frame.width + 1 || rect.height > frame.height + 1
          })
          .map((node) => node.firstElementChild?.className),
      ),
    ).toEqual([])
  }
})
