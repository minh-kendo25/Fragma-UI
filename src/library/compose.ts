import { icons } from "./icons"
import { glyphCSS } from "./gestures"
import { glyphProps, type Mix } from "./model"
import { tokens, tailwind } from "./palettes"
import { motions, easings, motionCSS, motionClass } from "./motions"
import glyphRaw from "./Glyph.tsx?raw"
import frameRaw from "./Frame.tsx?raw"
import reportRaw from "./ThemeSample.tsx?raw"
import notice from "../../node_modules/lucide-react/LICENSE?raw"
import mit from "../../LICENSE?raw"
import type { Collection } from "./Switch"
export const sampleCSS = `.fr-report{width:min(360px,100%);background:var(--fr-surface);color:var(--fr-ink);border-radius:var(--fr-radius);box-shadow:var(--fr-shadow);font:500 16px/1.4 var(--fr-font);display:grid;gap:4px;padding:6%;box-sizing:border-box}
.fr-report>div{display:flex;align-items:center;justify-content:space-between;gap:6px}
.fr-report button{background:var(--fr-accent);color:var(--fr-on);font:600 13px var(--fr-font);padding:10px 14px;border-radius:var(--fr-radius);border:none;cursor:pointer}
.fr-report small{margin-top:22px}
.fr-report b{font-size:clamp(2rem,5vw,3.25rem);line-height:1.1;letter-spacing:-.04em}
.fr-report>div:last-of-type{height:110px;align-items:end;margin-top:14px;border-bottom:1px solid var(--fr-detail)}
.fr-report i{flex:1;background:var(--fr-detail);border-radius:min(10px,var(--fr-radius)) min(10px,var(--fr-radius)) 0 0}`
const recipes: Record<string, string> = {
  LaunchButton: `a{background:var(--fr-accent);color:var(--fr-on);box-shadow:var(--fr-shadow);border-radius:var(--fr-radius)}
 span{background:var(--fr-surface);color:var(--fr-ink);border-radius:var(--fr-radius)}`,
  PulseLike: `button{background:var(--fr-surface);color:var(--fr-ink);box-shadow:var(--fr-shadow);border-radius:var(--fr-radius)}
 button[aria-pressed=true]{background:var(--fr-accent);color:var(--fr-on)}
 button[aria-pressed=true] svg{fill:currentColor}`,
  ShopHeader: `width:100%;min-width:0;header{background:var(--fr-surface);color:var(--fr-ink);max-width:100%;box-shadow:var(--fr-shadow);border-radius:var(--fr-radius)}
 header button{background:var(--fr-accent);color:var(--fr-on);border-radius:var(--fr-radius)}
 section{background:var(--fr-surface);color:var(--fr-ink)}`,
  NoteComposer: `.scene14{background:var(--fr-surface);color:var(--fr-ink)}
 form{box-shadow:var(--fr-shadow);background:var(--fr-ink);color:var(--fr-surface);border-radius:var(--fr-radius)}
 input{color:inherit}input::placeholder{color:inherit;opacity:.75}
 p,form button{background:var(--fr-accent);color:var(--fr-on);border-radius:var(--fr-radius)}`,
  PostFooter: `.scene14{background:var(--fr-detail)}
 footer{background:var(--fr-surface);color:var(--fr-ink)}
 form{background:var(--fr-ink);color:var(--fr-surface);border-radius:var(--fr-radius)}
 input{color:inherit}input::placeholder{color:inherit;opacity:.75}
 form button{background:var(--fr-accent);color:var(--fr-on);border-radius:var(--fr-radius)}`,
  PaceShift: `.track,.size button[aria-pressed=true]{background:var(--fr-accent);color:var(--fr-on)}
 .track .word{color:var(--fr-on)}
 .ps-info{background:var(--fr-surface);color:var(--fr-ink)}
 .size button{border-color:var(--fr-detail)}
 .buy{background:var(--fr-ink);color:var(--fr-surface);border-radius:var(--fr-radius)}
 .buy svg:last-child{color:inherit}`,
  CounterClub: `.db{background:var(--fr-surface);color:var(--fr-ink)}
 .cc-stock,.cc-list button[aria-pressed=true]:enabled{background:var(--fr-accent);color:var(--fr-on)}
 .cc-list .cc-do{background:var(--fr-ink);color:var(--fr-surface);border-radius:var(--fr-radius)}`,
  RackSignal: `.db{background:var(--fr-surface);color:var(--fr-ink)}
 .rs-monitor button{background:var(--fr-accent);color:var(--fr-on);border-radius:var(--fr-radius)}
 .rs-tower{color:#fff}.rs-tower button[aria-pressed=true]{border-color:var(--fr-accent)}
 .rs-bars i{background:var(--fr-accent)!important}
 .rs-head span{color:var(--fr-ink)}`,
}
export function composition(c: Mix, mode: Collection | "mix") {
  const isMix = mode === "mix",
    icon = icons[c.icon],
    glyph = glyphProps(c),
    motion = motions[c.motion]
  const themeCSS = ":root {\n" + tokens(c.palette) + "\n}"
  const effect = motionClass(motion) + c.duration + c.ease
  const anim = motionCSS(motion, c.duration, easings[c.ease], effect)
  const shape = glyphCSS(glyph.gesture)
  const full = ["NoteComposer", "PostFooter", "CounterClub", "RackSignal"].includes(c.piece)
  const big = full || c.piece === "PaceShift"
  const className =
    "frMix" +
    c.piece +
    effect +
    icon.name +
    "-" +
    Object.values(c.palette)
      .slice(2)
      .join("")
      .replace(/[^\da-z]/gi, "")
  const mixCSS =
    "." +
    className +
    "{\n" +
    tokens(c.palette) +
    `
 --fg-sans:var(--fr-font);--fg-serif:var(--fr-font);--fg-mono:var(--fr-font);--fg-radius:var(--fr-radius);
 display:grid;place-items:center;box-sizing:border-box;background:var(--fr-base);color:var(--fr-ink);padding:5%;width:100%;font-family:var(--fr-font);
 & .fr-frame{width:` +
    (big ? "100%" : "fit-content") +
    `;max-width:100%;container-type:inline-size;` +
    (big ? "" : "min-width:min(100%, " + (c.piece === "ShopHeader" ? 300 : 240) + "px);") +
    `}
 & .fr-actor{display:grid;grid-template-columns:minmax(0,1fr);place-items:center;` +
    (full ? "height:clamp(280px,65cqw,460px);@container(max-width:415px){height:112cqw}" : "") +
    `}
 & .fr-actor>.fg-` +
    c.piece.toLowerCase() +
    "{" +
    (big ? "border-radius:var(--fr-radius);box-shadow:var(--fr-shadow);" : "") +
    recipes[c.piece] +
    "}\n}"
  const reportClass = "frThemeSample " + className
  const sample =
    ".frThemeSample." +
    className +
    "{\n" +
    tokens(c.palette) +
    "\n display:grid;place-items:center;background:var(--fr-base);padding:6%;box-sizing:border-box;width:100%}\n" +
    sampleCSS
  const css = isMix
    ? [mixCSS, shape, anim].join("\n")
    : mode === "themes"
      ? sample
      : mode === "icons"
        ? shape
        : anim
  const frame = {
    effect,
    scroll: motion.group === "Scroll",
    follow: motion.group === "Hover",
  }
  const prompt = [
    "Build an accessible, responsive React + TypeScript " +
      (isMix
        ? c.piece
        : mode === "themes"
          ? "analytics summary card"
          : mode === "icons"
            ? "SVG icon"
            : "motion wrapper") +
      ".",
    ...(isMix || mode === "themes"
      ? [
          "Use the " +
            c.palette.name +
            " palette. Keep readable foreground contrast and use the supplied typography, radius and shadow.",
          themeCSS,
        ]
      : []),
    ...(isMix || mode === "icons"
      ? [
          "Use " +
            icon.name +
            " from lucide-react, " +
            glyph.size +
            "px, stroke " +
            glyph.weight +
            ", color " +
            glyph.color +
            ". Gesture: " +
            glyph.gesture +
            " (" +
            glyph.speed +
            "ms).",
        ]
      : []),
    ...(isMix || mode === "motion"
      ? [
          "Motion: " +
            motion.name +
            " on " +
            motion.group +
            " (" +
            c.duration +
            "ms, " +
            easings[c.ease] +
            ")." +
            (motion.interaction
              ? " Track pointer coordinates relative to the element for " + motion.interaction + "."
              : ""),
          anim,
        ]
      : []),
    "Provide visible keyboard focus and honor prefers-reduced-motion.",
  ].join("\n")
  function react(source: string) {
    const glyphCode = "import { " + icon.name + ' as PickedIcon } from "lucide-react"\n' + glyphRaw
    const iconTag = "<FrGlyph Icon={PickedIcon} {..." + JSON.stringify(glyph) + "} />"
    const wrapper = (child: string) =>
      "<FrFrame {..." + JSON.stringify(frame) + "}>\n" + child + "\n</FrFrame>"
    const noticeText = "/*\n" + mit.trim() + "\n*/\n"
    const content = isMix
      ? '<div className="' +
        className +
        '">' +
        wrapper("<" + c.piece + " glyph={" + iconTag + "} />") +
        "</div>"
      : mode === "themes"
        ? '<div className="' + reportClass + '"><ThemeSample /></div>'
        : mode === "icons"
          ? iconTag
          : wrapper("{children}")
    const helpers = isMix
      ? [
          source.replace("export default function " + c.piece, "function " + c.piece),
          glyphCode,
          frameRaw,
        ].join("\n")
      : noticeText + (mode === "themes" ? reportRaw : mode === "icons" ? glyphCode : frameRaw)
    return (
      '"use client"\n' +
      helpers +
      "\nexport default function FragmaExample(" +
      (mode === "motion" ? "{ children }: { children: FrReact.ReactNode }" : "") +
      "){\nreturn <>\n" +
      content +
      "\n<style>{" +
      JSON.stringify(css) +
      "}</style>\n</>\n}\n"
    )
  }
  function svg(raw: string) {
    return (
      "<!--\n" +
      notice.trim().replaceAll("--", "—") +
      "\n-->\n" +
      raw.replace("</svg>", () => (shape ? "<style>" + shape + "</style>" : "") + "</svg>")
    )
  }
  return {
    frame,
    className,
    reportClass,
    css,
    glyph,
    prompt,
    react,
    svg,
    style:
      mode === "themes"
        ? themeCSS
        : mode === "icons"
          ? '/* Add class="fr-glyph fr-g' +
            glyph.gesture +
            ' fr-play" and style="--g-time:' +
            glyph.speed +
            'ms" to the SVG. */\n' +
            css
          : css,
    tailwind: tailwind(c.palette),
  }
}
