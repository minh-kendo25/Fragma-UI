import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react"
import { X, RotateCcw, Play, Blend, Copy, Download, Monitor, Smartphone, Check } from "lucide-react"
import { pieces, loadPiece } from "../catalog"
import { translator, type Language } from "../siteText"
import { labeler } from "./labels"
import { sections, type Collection } from "./Switch"
import { composition } from "./compose"
import { choose, slots, type Mix, session } from "./model"
import { icons, gestures, signature } from "./icons"
import { motions, easings } from "./motions"
import { palettes, tones, families, shadows } from "./palettes"
import { FrFrame } from "./Frame"
import { FrGlyph } from "./Glyph"
import { ThemeSample } from "./ThemeSample"
import { Shape } from "./Cover"
import "./editor.css"
import { slotIcons } from "./slots"

type Props = {
  initial: Mix
  mode: Collection | "mix"
  section: Collection
  lang: Language
  close: (next: Mix) => void
}
type Widget = ComponentType<{ glyph?: ReactNode }>
type Format = "Preview" | "CSS" | "Tailwind" | "React" | "SVG" | "AI prompt"
const formats: Record<Props["mode"], Format[]> = {
  themes: ["CSS", "Tailwind", "React", "AI prompt"],
  icons: ["SVG", "React", "CSS", "AI prompt"],
  motion: ["CSS", "React", "AI prompt"],
  mix: ["React", "CSS", "AI prompt"],
}
const names = slots.map((id) => pieces.find((p) => p.id === id)!)
const extension: Record<Format, string> = {
  Preview: "",
  CSS: "css",
  Tailwind: "css",
  SVG: "svg",
  React: "tsx",
  "AI prompt": "txt",
}

export default function Editor({ initial, mode, lang, section, close }: Props) {
  const t = translator(lang),
    l = labeler(lang)
  const dialog = useRef<HTMLDialogElement>(null),
    out = useRef<HTMLTextAreaElement>(null),
    glyphNode = useRef<HTMLSpanElement>(null)
  const [c, set] = useState(initial),
    [tab, switchTab] = useState<Collection>(section),
    [mix, combine] = useState(mode === "mix"),
    [narrow, resize] = useState(false)
  const [replay, play] = useState(0),
    [format, show] = useState<Format>("Preview"),
    [copyState, feedback] = useState(""),
    [svg, serialize] = useState("")
  const [view, load] = useState<{ id: string; Widget: Widget }>(),
    [file, setFile] = useState<{ id: string; source: string }>(),
    [failed, fail] = useState(false)
  const current = mix ? "mix" : tab
  const config = useMemo(
    () => composition(mix ? { ...c, size: Math.min(c.size, 40) } : c, current),
    [c, current],
  )
  const palette = c.palette,
    icon = icons[c.icon],
    motion = motions[c.motion],
    piece = names[slots.indexOf(c.piece)]
  const title = mix
    ? piece.name
    : tab === "themes"
      ? palette.name
      : tab === "icons"
        ? icon.name
        : motion.name
  const Widget = view?.id === piece.id ? view.Widget : undefined
  const needSource = mix && (format === "React" || format === "AI prompt")
  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    if (!mix) return
    let alive = true
    fail(false)
    piece
      .loadView()
      .then((Widget) => {
        if (alive) load({ id: piece.id, Widget: Widget as Widget })
      })
      .catch(() => {
        if (alive) fail(true)
      })
    return () => {
      alive = false
    }
  }, [piece, mix])
  useEffect(() => {
    if (!needSource || file?.id === piece.id) return
    let alive = true
    loadPiece(piece)
      .then((f) => {
        if (alive) setFile(f)
      })
      .catch(() => {
        if (alive) fail(true)
      })
    return () => {
      alive = false
    }
  }, [needSource, piece, file?.id])
  useLayoutEffect(() => {
    const raw = glyphNode.current?.querySelector("svg")?.outerHTML
    if (raw) serialize(config.svg(raw))
  }, [config, format])
  useEffect(() => {
    feedback("")
  }, [format, c, mix])
  useEffect(() => {
    if (!copyState) return
    const id = setTimeout(() => feedback(""), 2400)
    return () => clearTimeout(id)
  }, [copyState])
  const source = file?.id === piece.id ? file.source : ""
  const code =
    needSource && !source
      ? ""
      : format === "React"
        ? config.react(source)
        : format === "CSS"
          ? config.style
          : format === "SVG"
            ? svg
            : format === "Tailwind"
              ? config.tailwind
              : format === "AI prompt"
                ? config.prompt +
                  (mix
                    ? "\n\nAdapt this working reference. Preserve its state, input events, labels and responsive behavior.\n" +
                      config.react(source)
                    : "")
                : ""
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      feedback(t("Copied"))
    } catch {
      out.current?.select()
      feedback(l("error"))
    }
  }
  function download() {
    const href = URL.createObjectURL(
      new Blob([code], { type: format === "SVG" ? "image/svg+xml" : "text/plain;charset=utf-8" }),
    )
    const a = document.createElement("a")
    a.href = href
    a.download =
      "fragma-" +
      title.toLowerCase().replaceAll(" ", "-") +
      (format === "Tailwind" ? "-tailwind" : "") +
      "." +
      extension[format]
    a.click()
    setTimeout(() => URL.revokeObjectURL(href), 2000)
  }
  function update(patch: Partial<Mix>) {
    set((prev) => ({ ...prev, ...patch }))
  }
  function theme(patch: Partial<Mix["palette"]>) {
    update({ palette: { ...palette, ...patch } })
  }
  function select(
    label: string,
    value: string,
    options: string[],
    onChange: (v: string) => void,
    display: (v: string) => string = (x) => x,
  ) {
    return (
      <label>
        {label}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o} value={o}>
              {display(o)}
            </option>
          ))}
        </select>
      </label>
    )
  }
  function range(
    label: string,
    min: number,
    max: number,
    value: number,
    change: (x: number) => void,
    step = 1,
    unit = "px",
  ) {
    return (
      <label className="frRange">
        <span>
          {label}
          <output>
            {value}
            {unit}
          </output>
        </span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => change(Number(e.target.value))}
        />
      </label>
    )
  }
  function swatch(key: string, value: string, change: (x: string) => void) {
    return (
      <label className="frSwatch">
        {key}
        <span>
          {value}
          <input
            type="color"
            value={value}
            onChange={(e) => change(e.target.value)}
            aria-label={key}
          />
        </span>
      </label>
    )
  }
  const trigger = motion.group === "Hover" && (mix || tab === "motion")
  function restart() {
    play((i) => i + 1)
    if (trigger)
      requestAnimationFrame(() =>
        dialog.current?.querySelector<HTMLElement>(".fr-frame")?.focus({ preventScroll: true }),
      )
  }
  const glyph = <FrGlyph {...config.glyph} Icon={icon.Icon} />
  const options = formats[current].filter(
    (x) => !(x === "CSS" && current === "icons" && config.glyph.gesture === "Static"),
  )
  return (
    <dialog
      className="frEditor"
      ref={dialog}
      aria-labelledby="frEditorTitle"
      onCancel={(e) => {
        e.stopPropagation()
        e.preventDefault()
        close(c)
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close(c)
      }}
    >
      <div className="frShell">
        <div className="frTitle">
          <h2 id="frEditorTitle">
            {title}
            <em>.</em>
          </h2>
          <button
            className="frCombine"
            aria-pressed={mix}
            onClick={() => {
              combine(!mix)
              show("Preview")
            }}
          >
            <Blend />
            {mix ? l("solo") : t("Mix")}
          </button>
          <button aria-label={t("Close")} onClick={() => close(c)}>
            <X />
          </button>
        </div>
        {mix && (
          <p className="frMixHint">
            {t(
              "Pick a component, then try a theme, icon and motion together. Open React to copy the code.",
            )}
          </p>
        )}
        <div className="frLayout">
          <div className="frMain">
            <div className="frTabs">
              {(["Preview", ...options] as Format[]).map((id) => (
                <button key={id} aria-pressed={format === id} onClick={() => show(id)}>
                  {id === "Preview" || id === "AI prompt" ? t(id) : id}
                </button>
              ))}
            </div>
            {format === "Preview" ? (
              <>
                <div className="frPreview">
                  <div key={replay} className={"frRunner " + (narrow && mix ? "frNarrow" : "")}>
                    <style>{config.css}</style>
                    {mix ? (
                      <div
                        className={config.className}
                        onClick={(e) => {
                          if ((e.target as Element).closest("a")) e.preventDefault()
                        }}
                      >
                        {Widget ? (
                          <FrFrame {...config.frame} key={c.piece + motion.name}>
                            <Widget glyph={glyph} />
                          </FrFrame>
                        ) : failed ? (
                          t("Could not load source")
                        ) : (
                          t("Loading…")
                        )}
                      </div>
                    ) : tab === "themes" ? (
                      <div className={config.reportClass}>
                        <ThemeSample />
                      </div>
                    ) : tab === "icons" ? (
                      <button
                        className="frIconTest"
                        aria-label={t("Replay")}
                        onClick={restart}
                        key={icon.name + config.glyph.gesture}
                      >
                        <span
                          className="frIconLarge"
                          style={{
                            transform: "scale(" + Math.min(4, 108 / config.glyph.size) + ")",
                          }}
                        >
                          {glyph}
                        </span>
                        <span className="frIconActual">
                          {config.glyph.size <= 48 && glyph} {config.glyph.size}px
                        </span>
                      </button>
                    ) : (
                      <FrFrame {...config.frame} key={motion.name}>
                        <Shape index={c.motion} motion={motion} live />
                      </FrFrame>
                    )}
                  </div>
                </div>
                <div className="frTools">
                  {mix && (
                    <>
                      <button
                        aria-label={t("Desktop")}
                        aria-pressed={!narrow}
                        onClick={() => resize(false)}
                      >
                        <Monitor />
                      </button>
                      <button
                        aria-label={t("Mobile")}
                        aria-pressed={narrow}
                        onClick={() => resize(true)}
                      >
                        <Smartphone />
                      </button>
                    </>
                  )}
                  {trigger && <small>{l("hint")}</small>}
                  {current !== "themes" && (
                    <button onClick={restart}>
                      <Play />
                      {t("Replay")}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                {format === "SVG" && (
                  <span hidden ref={glyphNode}>
                    {glyph}
                  </span>
                )}
                <textarea
                  className="frSource"
                  ref={out}
                  spellCheck={false}
                  readOnly
                  aria-label={format}
                  value={code || (failed ? t("Could not load source") : t("Loading…"))}
                />
                <div className="frTools">
                  <small role="status">{copyState}</small>
                  <button disabled={!code} onClick={download} aria-label={t("Download")}>
                    <Download />
                  </button>
                  <button disabled={!code} onClick={copy}>
                    {copyState === t("Copied") ? <Check /> : <Copy />}
                    {t("Copy")}
                  </button>
                </div>
              </>
            )}
          </div>
          <div className="frControls">
            {mix && (
              <>
                {select(
                  l("component"),
                  c.piece,
                  slots,
                  (v) => update({ piece: v }),
                  (v) => names[slots.indexOf(v)].name,
                )}
                <div className="frTabs">
                  {sections.map(
                    ([id, name]) =>
                      id !== "components" && (
                        <button key={id} aria-pressed={tab === id} onClick={() => switchTab(id)}>
                          {t(name)}
                        </button>
                      ),
                  )}
                </div>
              </>
            )}
            {tab === "themes" ? (
              <>
                {select(
                  t("Themes"),
                  palette.name,
                  palettes.map((p) => p.name),
                  (v) =>
                    set(
                      choose(
                        c,
                        "themes",
                        palettes.findIndex((p) => p.name === v),
                      ),
                    ),
                )}
                <div>
                  {tones.map((tone) => (
                    <div key={tone}>
                      {swatch(l(tone), palette[tone], (v) => theme({ [tone]: v }))}
                    </div>
                  ))}
                </div>
                {select(l("font"), palette.font, Object.keys(families), (v) =>
                  theme({ font: v as typeof palette.font }),
                )}
                {range(l("radius"), 0, 48, palette.radius, (radius) => theme({ radius }))}
                {select(l("shadow"), palette.shadow, Object.keys(shadows), (v) =>
                  theme({ shadow: v as typeof palette.shadow }),
                )}
              </>
            ) : tab === "icons" ? (
              <>
                <label>
                  {t("Icons")}
                  <select
                    value={c.icon}
                    onChange={(e) => {
                      session.iconPicked = true
                      update({ icon: Number(e.target.value), gesture: "Auto" })
                    }}
                  >
                    {[...new Set(icons.map((i) => i.group))].map((group) => (
                      <optgroup key={group} label={l(group)}>
                        {icons.map((it, i) =>
                          it.group === group ? (
                            <option value={i} key={i}>
                              {it.name}
                            </option>
                          ) : null,
                        )}
                      </optgroup>
                    ))}
                  </select>
                </label>
                {range(l("size"), 12, mix ? 40 : 112, mix ? Math.min(c.size, 40) : c.size, (size) =>
                  update({ size }),
                )}
                {range(l("stroke"), 0.5, 3.5, c.weight, (weight) => update({ weight }), 0.1, "")}
                <label className="frCheck">
                  <input
                    type="checkbox"
                    checked={c.inherit}
                    onChange={(e) => update({ inherit: e.target.checked })}
                  />
                  {l("inherit")}
                </label>
                {!c.inherit && swatch(t("Color"), c.color, (color) => update({ color }))}
                {select(
                  l("effect"),
                  c.gesture,
                  gestures.filter(
                    (g) =>
                      (g !== "Menu" || icon.name === "Menu") &&
                      (g !== "Unlock" || icon.name === "Lock"),
                  ),
                  (gesture) => {
                    update({ gesture })
                    if (!mix && gesture === "Static" && format === "CSS") show("SVG")
                  },
                  (v) =>
                    v === "Auto"
                      ? l("auto") + " · " + signature(icon.name)
                      : v === "Static"
                        ? l("static")
                        : v,
                )}
                {c.gesture !== "Static" &&
                  range(l("duration"), 200, 2400, c.speed, (speed) => update({ speed }), 25, "ms")}
              </>
            ) : (
              <>
                {select(
                  t("Motion"),
                  motion.name,
                  motions.map((m) => m.name),
                  (v) =>
                    set(
                      choose(
                        c,
                        "motion",
                        motions.findIndex((m) => m.name === v),
                      ),
                    ),
                )}
                {range(
                  l("duration"),
                  150,
                  3000,
                  c.duration,
                  (duration) => update({ duration }),
                  10,
                  "ms",
                )}
                {select(l("ease"), c.ease, Object.keys(easings), (v) =>
                  update({ ease: v as Mix["ease"] }),
                )}
                <svg className="frCurve" aria-hidden="true" viewBox="0 0 240 112">
                  <path d="M10 100H230V10M10 100L230 10" stroke="var(--line)" fill="none" />
                  <path d={curve(c.ease)} stroke="var(--accent)" strokeWidth={2.5} fill="none" />
                </svg>
              </>
            )}
            <button
              className="frReset"
              onClick={() => {
                set(initial)
                show("Preview")
                restart()
              }}
            >
              <RotateCcw />
              {t("Reset")}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
function curve(ease: Mix["ease"]) {
  const [a, b, c, d] = {
    Silk: [0.22, 0.74, 0.2, 1],
    Snap: [0.8, 0, 0.2, 1],
    Soft: [0.42, 0, 0.58, 1],
    Linear: [0, 0, 1, 1],
  }[ease]
  return "M10 100C" + [a * 220 + 10, 100 - b * 90, c * 220 + 10, 100 - d * 90, 230, 10].join(" ")
}
export function PieceMix({
  id,
  lang,
  dismiss,
}: {
  id: string
  lang: Language
  dismiss: () => void
}) {
  const initial = {
    ...session.mix,
    piece: id,
    ...(session.iconPicked
      ? {}
      : { icon: icons.findIndex((i) => i.name === slotIcons[id]), gesture: "Auto" }),
  }
  return (
    <Editor
      initial={initial}
      section="themes"
      mode="mix"
      lang={lang}
      close={(next) => {
        session.mix = next
        dismiss()
      }}
    />
  )
}
