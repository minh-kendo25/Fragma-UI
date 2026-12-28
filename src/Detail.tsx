import { slots } from "./library/slots"
import { ProfileEditor } from "./ProfileEditor"
import { PieceTitle, pieceLabel } from "./PieceTitle"
import { deviceName, translator, type Language } from "./siteText"
import { DemoPicker } from "./DemoPicker"
import { demoLanguages, demoSource, type DemoLocale } from "./demoLanguages"
import { fontPackages, fontProfiles, selectFont, type FontOption } from "./fonts.mjs"
import { useState, useEffect, useRef, lazy, Suspense, type CSSProperties } from "react"
import {
  Blend,
  Bookmark,
  Link2,
  X,
  Eye,
  CodeXml,
  Sparkles,
  Copy,
  Check,
  Monitor,
  Smartphone,
  Tablet,
  RotateCcw,
  SlidersHorizontal,
  Download,
  ScanLine,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
} from "lucide-react"
import { parts, kinds, themes, type LoadedPiece as Piece } from "./catalog"
import { piecePath } from "./Site"
import { Stage } from "./Stage"
import {
  platforms,
  options,
  defaults,
  controls,
  tuned,
  design,
  prompt,
  download,
  springCurve,
  type Settings,
} from "./design"

const sizes = { Desktop: 1024, Tablet: 768, Mobile: 360 }
type Device = keyof typeof sizes
function Viewport({
  profile,
  piece,
  startSignedIn,
  paused = false,
  device,
  settings,
  demoLang,
}: {
  piece: Piece
  startSignedIn: boolean
  paused?: boolean
  device: Device
  profile?: Record<string, string>
  settings: Settings
  demoLang?: DemoLocale
}) {
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const parent = frame.current!
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!width || !height) return
      const target = sizes[device]
      const scale = Math.min(1, width / target)
      parent.style.setProperty("--zoom", String(scale))
      parent.style.setProperty("--height", height / scale + "px")
    })
    resize.observe(parent)
    return () => resize.disconnect()
  }, [device])
  const vars = {
    "--fg-rate": settings.speed,
    "--fg-frost": settings.frost + "px",
    "--fg-accent": settings.accent || undefined,
    "--fg-curve": settings.spring ? springCurve(settings) : undefined,
  } as CSSProperties
  return (
    <div className={"viewport " + device.toLowerCase()} ref={frame} style={vars}>
      <div className="actual" style={{ width: sizes[device] }}>
        <Stage
          profile={profile}
          demoLang={demoLang}
          piece={piece}
          startSignedIn={startSignedIn}
          wide
          paused={paused}
          speed={settings.speed}
          bend={settings.bend}
          bounce={settings.bounce}
          intensity={settings.intensity}
          wordmark={settings.wordmark}
        />
      </div>
    </div>
  )
}

function Playground({
  piece,
  value,
  change,
  lang,
}: {
  piece: Piece
  value: Settings
  change: (v: Settings) => void
  lang: Language
}) {
  const t = translator(lang)
  const available = controls(piece)
  function slider(
    key: "speed" | "bounce" | "stiffness" | "damping" | "intensity" | "frost" | "bend",
    label: string,
    min: number,
    max: number,
    step: number,
  ) {
    return (
      <label>
        {label}
        <input
          aria-label={label}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value[key]}
          onChange={(e) => change({ ...value, [key]: Number(e.target.value) })}
        />
        <b>
          {value[key]}
          {key === "speed" ? "×" : key === "frost" ? "px" : ""}
        </b>
      </label>
    )
  }
  return (
    <div className="adjust">
      {available.rate && slider("speed", t("Speed"), 0.25, 2, 0.25)}
      {available.bend && slider("bend", t("Refraction"), 0, 60, 1)}
      {available.frost && slider("frost", t("Glass blur"), 0, 40, 1)}
      {available.intensity && slider("intensity", t("Pointer gain"), 0, 1.5, 0.1)}
      {piece.id === "SignalFlag" && (
        <label>
          {t("Flag text")}
          <input
            className="flagText"
            aria-label={t("Flag text")}
            maxLength={14}
            value={value.wordmark}
            onChange={(e) => change({ ...value, wordmark: e.target.value })}
          />
        </label>
      )}
      {available.accent && (
        <label>
          {t("Accent")}
          <input
            type="color"
            aria-label={t("Accent color")}
            value={value.accent || available.accent}
            onChange={(e) => change({ ...value, accent: e.target.value })}
          />
          {value.accent || available.accent}
        </label>
      )}
      {available.bounce && slider("bounce", t("Bounce"), 0.2, 1, 0.02)}
      {available.curve && (
        <label>
          <input
            type="checkbox"
            checked={value.spring}
            onChange={(e) => change({ ...value, spring: e.target.checked })}
          />
          {t("Spring")}
        </label>
      )}
      {available.curve && value.spring && (
        <>
          {slider("stiffness", t("Stiffness"), 100, 400, 5)}
          {slider("damping", t("Damping"), 9, 32, 1)}
        </>
      )}
      <button onClick={() => change(defaults)}>{t("Defaults")}</button>
    </div>
  )
}

const PieceMix = lazy(() => import("./library/Editor").then((mod) => ({ default: mod.PieceMix })))

export default function Detail({
  piece: original,
  demoLang,
  setDemoLang,
  lang,
  close,
  startSignedIn,
  initial,
  saved,
  toggle,
}: {
  piece: Piece
  demoLang?: DemoLocale
  setDemoLang: (lang: DemoLocale) => void
  lang: Language
  close: () => void
  startSignedIn: boolean
  initial: number
  saved: boolean
  toggle: () => void
}) {
  const piece = demoLang
    ? { ...original, source: demoSource(original.source, original.id, demoLang) }
    : original
  const dialog = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState(initial)
  const [device, view] = useState<Device>(piece.devices[0] === "Mobile" ? "Mobile" : "Desktop")
  const [reset, restart] = useState(0)
  const [light, theme] = useState(false)
  const [settings, adjust] = useState(defaults)
  const [mixing, mix] = useState(false)
  const [play, configure] = useState(false)
  const [cinema, expand] = useState(false)
  const [stack, target] = useState(platforms[0])
  const [format, setFormat] = useState("react")
  const overrides = Object.fromEntries(
    Object.entries(settings).filter(([key, value]) => value !== defaults[key as keyof Settings]),
  )
  const command = ["npx", "https://fragmaui.io.vn/fragma-ui-1.0.0.tgz", "add", piece.slug]
  if (format !== "react") command.push("--target", format)
  if (demoLang) command.push("--lang", demoLang)
  if (Object.keys(overrides).length) {
    const bytes = new TextEncoder().encode(JSON.stringify(overrides))
    command.push(
      "--settings",
      btoa(String.fromCharCode(...bytes))
        .replaceAll("+", "-")
        .replaceAll("/", "_")
        .replace(/=+$/, ""),
    )
  }
  const [font, setFont] = useState<FontOption>("auto")
  if (format === "react" && font !== "auto") command.push("--font", font)
  const cli = command.join(" ")
  const install = "npm i " + fontPackages(font, piece.source).join(" ")
  const [language, translate] = useState(lang)
  const [include, choose] = useState(options.map(() => true))
  const [copied, confirm] = useState("")
  const [reference, attach] = useState(false)
  const [short, compact] = useState(false)
  const code = useRef<HTMLPreElement>(null)
  const t = translator(lang)
  const rust = !!piece.rustSource
  const link = location.protocol === "file:" ? "" : location.origin + piecePath(piece.slug)
  const linkLabel = copied === link ? t("Copied") : t("Copy link")
  const tabs = [t("Preview"), "React", t("AI prompt"), ...(rust ? ["Rust"] : []), t("Design spec")]
  const specTab = tab === tabs.length - 1
  const spec = design(piece, settings, lang)
  const recipe = design(piece, settings, language)
  const [profile, setProfile] = useState<Record<string,string>>({})
  const fields = piece.features.includes("portfolio") ? piece.source.match(/const identity = \{[^}]+\}/)?.[0] : undefined
  const rawContent = specTab
    ? JSON.stringify(spec, null, 2)
    : tab === 1
      ? selectFont(tuned(piece, settings), piece.id, font, demoLang)
      : tab === 2
        ? short
          ? JSON.stringify(recipe, null, 2)
          : prompt(
              piece,
              settings,
              language,
              stack,
              include,
              reference,
              selectFont(tuned(piece, settings), piece.id, font, demoLang),
            )
        : (piece.rustSource ?? "")
  // Apply overrides after tuning so user data is never processed as source tokens.
  const personalized = fields && Object.keys(profile).length
  const content = personalized && tab === 1
    ? rawContent.replace(fields, () => fields.replace(/(\w+):\s*"[^"]*"/g, (original, key) =>
        Object.hasOwn(profile,key) ? key + ": " + JSON.stringify(profile[key]) : original))
    : personalized && tab === 2 && !short
      ? rawContent + "\nProfile data (user copy): " + JSON.stringify({...profile,photo:profile.photo?"Use the attached portrait":undefined})
      : rawContent
  const suffix =
    specTab || (tab === 2 && short) ? ".json" : tab === 1 ? ".tsx" : tab === 2 ? ".txt" : ".rs"
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => confirm(""), 1600)
    return () => clearTimeout(timer)
  }, [copied])
  async function copy(value = content) {
    try {
      await navigator.clipboard.writeText(value)
      confirm(value)
    } catch {
      if (value === content && code.current) window.getSelection()?.selectAllChildren(code.current)
      window.prompt(t("Copy manually"), value)
    }
  }
  const hint = specTab
    ? piece.size
    : tab === 1
      ? piece.id + ".tsx" + (piece.source.includes("lucide-react") ? " · npm i lucide-react" : "")
      : tab === 2
        ? short
          ? "JSON"
          : stack
        : "Rust · Dioxus 0.7"
  const adjustable = Object.values(controls(piece)).some(Boolean)
  return (
    <dialog
      ref={dialog}
      className={cinema ? "cinema" : undefined}
      aria-label={pieceLabel(piece, lang)}
      onCancel={(e) => {
        if (cinema) {
          e.preventDefault()
          expand(false)
        } else close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <section className="panel">
        <div className="line">
          <div className="identity">
            <h2><PieceTitle piece={piece} lang={lang} /></h2>
            <div>
              {parts[piece.part][lang]} / {kinds[piece.kind][lang]} <span>·</span>{" "}
              {piece.themes.map((t) => themes[t][lang]).join(" · ")}
            </div>
          </div>
          {link && (
            <button
              className="icon"
              aria-label={linkLabel}
              title={linkLabel}
              onClick={() => copy(link)}
            >
              {copied === link ? <Check /> : <Link2 />}
            </button>
          )}
          <button className="icon" aria-label={t("Bookmark")} aria-pressed={saved} onClick={toggle}>
            <Bookmark fill={saved ? "currentColor" : "none"} />
          </button>
          <button className="icon" aria-label={t("Close")} onClick={close}>
            <X />
          </button>
        </div>
        <div className="tools">
          {tabs.map((label, i) => {
            const Icon = i === tabs.length - 1 ? ScanLine : [Eye, CodeXml, Sparkles, CodeXml][i]
            return (
              <button
                key={i}
                aria-pressed={tab === i}
                onClick={() => {
                  setTab(i)
                  confirm("")
                }}
              >
                <Icon />
                {label}
              </button>
            )
          })}
          {demoLang && tab < 2 && (
            <DemoPicker
              value={demoLang}
              lang={lang}
              change={(next) => {
                setDemoLang(next)
                if (font !== "auto") setFont(next === "en" ? "auto" : next)
                confirm("")
              }}
            />
          )}
        </div>
        {tab === 0 ? (
          <div className="viewer">
            <div
              className="devices"
              data-caption={
                cinema &&
                (piece.edition === 9 ||
                  piece.edition === 11 ||
                  piece.edition === 12 ||
                  piece.edition === 14) &&
                piece.part !== "background"
                  ? piece.name
                  : undefined
              }
            >
              {(["Desktop", "Tablet", "Mobile"] as Device[]).map((key, i) => {
                const Icon = [Monitor, Tablet, Smartphone][i]
                return (
                  <button
                    className="icon"
                    key={key}
                    aria-label={t(key)}
                    title={t(key)}
                    aria-pressed={device === key}
                    onClick={() => view(key)}
                  >
                    <Icon />
                  </button>
                )
              })}
              <small>{sizes[device]}px</small>
              {piece.background === "immersive" && (
                <button
                  className="icon cinemaSwitch"
                  title={cinema ? t("Exit cinema") : t("Cinema view")}
                  aria-label={t(cinema ? "Exit cinema" : "Cinema view")}
                  aria-pressed={cinema}
                  onClick={() => expand(!cinema)}
                >
                  {cinema ? <Minimize2 /> : <Maximize2 />}
                </button>
              )}
              <button
                className="icon"
                aria-label={t("Preview background")}
                aria-pressed={light}
                onClick={() => theme(!light)}
              >
                {light ? <Moon /> : <Sun />}
              </button>
              <button
                className="icon"
                title={t("Replay")}
                aria-label={t("Reset")}
                onClick={() => restart(reset + 1)}
              >
                <RotateCcw />
              </button>
              {adjustable && (
                <button
                  className="tune"
                  aria-label={t("Playground")}
                  aria-pressed={play}
                  onClick={() => configure(!play)}
                >
                  <SlidersHorizontal />
                  <span>{t("Playground")}</span>
                </button>
              )}
            </div>
            {fields && !cinema && <ProfileEditor fields={fields} lang={lang} value={profile} change={setProfile}/>}
            {play && <Playground piece={piece} value={settings} change={adjust} lang={lang} />}
            <div className="mat" data-light={light} lang={font === "auto" ? undefined : font}>
              <Viewport
                profile={profile}
                demoLang={demoLang}
                startSignedIn={startSignedIn}
                key={reset}
                piece={piece}
                settings={settings}
                device={device}
              />
            </div>
            <div className="usage">
              {spec.behavior}
              {slots.includes(piece.id) && (
                <button className="frMixLink" onClick={() => mix(true)}>
                  <Blend /> {t("Mix")}
                </button>
              )}
            </div>
            {mixing && (
              <Suspense fallback={<span role="status">{t("Loading…")}</span>}>
                <PieceMix id={piece.id} lang={lang} dismiss={() => mix(false)} />
              </Suspense>
            )}
          </div>
        ) : (
          <>
            {tab === 1 && (
              <div className="exportFont formatChoice">
                <label>
                  <span>npx</span>
                  <select
                    aria-label={t("Framework")}
                    value={format}
                    onChange={(e) => setFormat(e.currentTarget.value)}
                  >
                    <option value="react">React · TSX</option>
                    <option value="vue">Vue 3 · iframe</option>
                    <option value="svelte">Svelte · iframe</option>
                    <option value="html">HTML · JS</option>
                    <option value="react-native">React Native · WebView</option>
                    <option value="flutter">Flutter · WebView</option>
                  </select>
                </label>
                <div className="installFont">
                  <code>{cli}</code>
                  <button
                    className="icon"
                    type="button"
                    title={t("Copy") + " npx"}
                    aria-label={t("Copy") + " npx"}
                    onClick={() => copy(cli)}
                  >
                    {copied === cli ? <Check /> : <Copy />}
                  </button>
                </div>
              </div>
            )}
            {tab === 1 && format === "react" && (
              <div className="exportFont">
                <label>
                  <span>{t("Export font")}</span>
                  <select
                    value={font}
                    aria-label={t("Export font")}
                    onChange={(event) => {
                      const next = event.currentTarget.value as FontOption
                      setFont(next)
                      if (demoLang && next !== "auto") setDemoLang(next)
                      confirm("")
                    }}
                  >
                    <option value="auto">
                      {demoLang ? t("Local fonts") : t("Use site language")}
                    </option>
                    {Object.entries(fontProfiles).map(([key, profile]) => (
                      <option key={key} value={key} lang={key}>
                        {profile.name}
                      </option>
                    ))}
                  </select>
                </label>
                {font === "auto" ? (
                  <small>
                    {t("Uses available fonts based on the HTML lang attribute. No install needed.")}
                  </small>
                ) : (
                  <>
                    <span
                      lang={font}
                      style={{ fontFamily: fontProfiles[font].sans + ", system-ui, sans-serif" }}
                    >
                      {fontProfiles[font].sample}
                    </span>
                    <small>{t("Local type sample. Export uses Fontsource.")}</small>
                    <div className="installFont">
                      <code>{install}</code>
                      <button
                        type="button"
                        className="icon"
                        title={t("Copy font install command")}
                        aria-label={t("Copy font install command")}
                        onClick={() => copy(install)}
                      >
                        {copied === install ? <Check /> : <Copy />}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
            {tab === 2 && (
              <div className="promptSetup">
                <select
                  aria-label={t("Framework")}
                  disabled={short}
                  value={stack}
                  onChange={(e) => target(e.target.value)}
                >
                  {platforms.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <select
                  aria-label={t("Prompt language")}
                  value={language}
                  onChange={(e) => translate(e.target.value as typeof lang)}
                >
                  {Object.entries(demoLanguages).map(([code, label]) => (
                    <option key={code} lang={code} value={code}>
                      {label}
                    </option>
                  ))}
                </select>
                <button onClick={() => compact(!short)} aria-pressed={short}>
                  {short ? t("Full prompt") : t("Short spec")}
                </button>
                {!short && (
                  <div>
                    {options.map((labels, i) => (
                      <label key={i}>
                        <input
                          type="checkbox"
                          checked={include[i]}
                          onChange={() => choose(include.map((x, j) => (i === j ? !x : x)))}
                        />
                        {t(labels)}
                      </label>
                    ))}
                    <label>
                      <input
                        type="checkbox"
                        checked={reference}
                        onChange={(e) => attach(e.target.checked)}
                      />
                      {t("Include React reference")}
                    </label>
                  </div>
                )}
              </div>
            )}
            {specTab && (
              <div className="swatches">
                {spec.palette.map((color) => (
                  <i key={color} title={color} style={{ background: color }} />
                ))}
                <span>{spec.devices.map((d) => deviceName(d, lang)).join(" · ")}</span>
              </div>
            )}
            {tab === 1 && format !== "react" ? (
              <div className="usage">
                {format === "flutter"
                  ? "flutter pub add webview_flutter"
                  : format === "react-native"
                    ? "npm i react-native-webview"
                    : piece.name}{" "}
                · {spec.behavior}
              </div>
            ) : (
              <>
                <div className="line hint">
                  <span>{hint}</span>
                  <button
                    className="icon"
                    aria-label={t("Download")}
                    title={t("Download")}
                    onClick={() =>
                      download(tab === 3 && piece.rust ? piece.rust : piece.id + suffix, content)
                    }
                  >
                    <Download />
                  </button>
                  <button className="cta" onClick={() => copy()}>
                    {copied === content ? <Check /> : <Copy />}
                    {copied === content ? t("Copied") : t("Copy")}
                  </button>
                </div>
                <pre tabIndex={0} ref={code}>
                  {content}
                </pre>
              </>
            )}
          </>
        )}
      </section>
    </dialog>
  )
}
