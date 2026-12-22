import { translator, type Language } from "./siteText"
import { description } from "./descriptions"
import { useRef, type ReactNode } from "react"
import { ArrowUp, ArrowUpRight, ArrowLeft, Bookmark, CodeXml, Expand, Sparkles } from "lucide-react"
import { parts, pieces, themes, kinds, type Piece, type Part } from "./catalog"
import license from "../LICENSE?raw"
import { version } from "../package.json"

export const ocean = "https://theoceandev.com/"
export const feedback = ocean + "feedback"
export const author = "https://github.com/minh-kendo25"
export const repo = author + "/Fragma-UI"
const offline = typeof location !== "undefined" && location.protocol === "file:"
export const home = offline ? "#library" : "/"
export const piecePath = (slug: string) => "/components/" + slug + "/"
export const pagePath = (name: string) => (offline ? "#" + name : "/" + name + "/")
export const pages = {
  about: "About Fragma UI",
  guide: "Getting started",
  changelog: "Changelog",
  privacy: "Privacy policy",
  terms: "Terms of use",
  license: "MIT license",
} as const
export type PageName = keyof typeof pages
export function infoName(path: string): PageName | undefined {
  return (Object.keys(pages) as PageName[]).find((key) => pagePath(key) === path)
}

export function Footer({ lang, filter }: { lang: Language; filter?: (part: Part) => void }) {
  const beam = useRef<SVGLinearGradientElement>(null)
  function moveBeam(position: number) {
    beam.current?.setAttribute("x1", String(position - 0.5))
    beam.current?.setAttribute("x2", String(position + 0.5))
  }
  const t = translator(lang)
  const doc = (id: PageName) => <a href={pagePath(id)}>{t(pages[id])}</a>
  return (
    <footer className="siteFoot">
      <div className="wrap">
        <div className="footColumns">
          <div className="footBrand">
            <a href={home}>
              <img src="/mark.svg" alt="" />
              Fragma UI
            </a>
            <p>
              {t("Try a component, tune its motion and bring the React code into your project.")}
            </p>
            <a href={ocean}>
              The Ocean Dev <ArrowUpRight />
            </a>
          </div>
          <nav aria-label={t("Library")}>
            <h2>{t("Library")}</h2>
            {(Object.keys(parts) as Part[]).map((id) => (
              <a
                key={id}
                href={offline ? "#part-" + id : "/?part=" + id}
                onClick={(event) => {
                  if (!filter || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
                    return
                  event.preventDefault()
                  filter(id)
                  window.scrollTo(0, 0)
                }}
              >
                {parts[id][lang]}
              </a>
            ))}
          </nav>
          <nav aria-label={t("Project")}>
            <h2>{t("Project")}</h2>
            {doc("about")}
            {doc("guide")}
            {doc("changelog")}
            <a href={offline ? "#christmas" : "/?theme=christmas"}>{t("Christmas collection")}</a>
            <a href={author}>
              {t("Author on GitHub")} <ArrowUpRight />
            </a>
          </nav>
          <nav aria-label={t("Information")}>
            <h2>{t("Information")}</h2>
            {doc("privacy")}
            {doc("terms")}
            {doc("license")}
            <a className="footContact" href={feedback}>
              {t("Contact")} <ArrowUpRight />
            </a>
          </nav>
        </div>
        <div
          className="footArt"
          aria-hidden="true"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
              moveBeam((e.clientX - rect.left) / rect.width)
          }}
          onPointerLeave={() => moveBeam(0.5)}
        >
          <svg viewBox="0 0 1100 150" fill="currentColor">
            <defs>
              <linearGradient ref={beam} id="footGlow" x1="0" x2="1" y1="0" y2="0">
                <stop stopColor="var(--foot-dim)" />
                <stop offset=".34" stopColor="var(--foot-mid)" />
                <stop offset=".5" stopColor="var(--accent)" />
                <stop offset=".66" stopColor="var(--foot-mid)" />
                <stop offset="1" stopColor="var(--foot-dim)" />
              </linearGradient>
            </defs>
            <text
              x="550"
              textAnchor="middle"
              y="145"
              textLength="1098"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footGlow)"
            >
              FRAGMA UI
            </text>
          </svg>
        </div>
        <div className="footBase">
          <span>
            © 2026 Fragma UI <span>·</span> Pham Hoang Bao Minh
          </span>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            {t("Back to top")} <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}

export function InfoPage({ name, lang }: { name: PageName; lang: Language }) {
  const t = translator(lang)
  const contact = <a href={feedback}>{t("Contact The Ocean Dev")}</a>
  const mit = <a href={pagePath("license")}>{t("MIT license")}</a>

  const block = (title: string, body: ReactNode) => (
    <section>
      <h2>{title}</h2>
      <p>{body}</p>
    </section>
  )
  const updates = [
    ["16", "Snowfall", "Snowy backgrounds, navigation and headers", "MidnightExpress"],
    ["15", "Christmas", "Interactive cards, lights and holiday gifts", "SnowGlobe"],
    ["14", "Spectrum", "Color filters and more button interactions", "CherryPop"],
    ["13", "Find by function", "Browse UI parts by function", ""],
    ["12", "Kinetic", "Animated actions and transitions", "ReelRoll"],
  ] as const
  const info = {
    about: (
      <>
        <p>
          {t(
            "Fragma UI is a collection of {n} interactive React examples for web, mobile and desktop. Try a piece in your browser, change its motion and take the code or an AI prompt into your project.",
          ).replace("{n}", String(pieces.length))}
        </p>
        {block(
          t("Explore the library"),
          <>
            {t(
              "Start with a UI part such as a header or menu, then filter by theme, device or color. ",
            )}
            <a href={pagePath("guide")}>{t("Read the guide")}</a>
          </>,
        )}
        {block(
          t("Creator and maintainer"),
          <>
            Pham Hoang Bao Minh · <a href={author}>@minh-kendo25</a>
            <br />
            <a href={ocean}>The Ocean Dev</a> · {contact}
            <br />
            <a href="mailto:theocean2505@gmail.com">theocean2505@gmail.com</a>
          </>,
        )}
      </>
    ),
    guide: (
      <>
        {block(
          t("1. Find a component"),
          t(
            "Search by name or choose a UI part, theme or platform. Use the bookmark to save a component in this browser.",
          ),
        )}
        {block(
          t("2. Preview and adjust"),
          t(
            "Open a piece and switch between Mobile, Tablet and Desktop. If Playground is available, change a setting and compare the result with the default.",
          ),
        )}
        {block(
          t("3. Use the result"),
          t(
            "Copy or download the React tab as a .tsx file. Install lucide-react if the file imports it. Use the default export in your app and replace demo content and actions. The AI prompt tab lets you choose another stack.",
          ),
        )}
        <p>
          {mit} · {contact}
        </p>
      </>
    ),
    changelog: (
      <>
        <p>
          {t("Recent highlights")} · v{version}
        </p>
        {updates.map(([rc, title, en, id]) => {
          const item = pieces.find((p) => p.id === id)
          return (
            <section key={rc}>
              <h2>
                RC{rc} · {t(title)}
              </h2>
              <p>
                {t(en)}.{" "}
                {item && (
                  <a href={offline ? "#piece-" + item.slug : piecePath(item.slug)}>{item.name} →</a>
                )}
              </p>
            </section>
          )
        })}
      </>
    ),
    privacy: (
      <>
        <p>
          {t(
            "This page explains how the Fragma UI gallery handles data when you browse, save and copy examples.",
          )}
        </p>
        {block(
          t("On your device"),
          t(
            "Fragma UI stores your language, color mode and saved component IDs in this browser’s local storage. Remove a bookmark to unsave it, or clear site data in your browser to reset all three settings.",
          ),
        )}
        {block(
          t("Demos and prompts"),
          t(
            "Use fictional details in the examples. The gallery builds prompts in your browser. Copying a prompt places it on your clipboard. You choose whether to share it with an AI service.",
          ),
        )}
        {block(
          t("Traffic analytics"),
          t(
            "On fragmaui.io.vn, Vercel Web Analytics measures visits and page views without cookies. Fragma UI removes URL query parameters and fragments from the page URLs it reports. Text entered in demos and generated prompts are not sent to Web Analytics.",
          ),
        )}
        {block(
          t("Hosting and external services"),
          t(
            "Vercel serves the site and receives request data such as your IP address and requested URL. The repository counter uses a server request to GitHub. Opening the author dialog loads an avatar from GitHub. Links to other sites, including the feedback form, follow those sites’ own policies.",
          ),
        )}
        <p>{contact}</p>
      </>
    ),
    terms: (
      <>
        {block(
          t("Using the examples"),
          <>
            {t("Original Fragma UI code is available under the ")}
            {mit}.{" "}
            {t(
              "Keep the copyright and permission notice with copies or substantial portions of the software.",
            )}
          </>,
        )}
        {block(
          t("Before shipping"),
          t(
            "The gallery provides interface demos. Connect your own services for sign-in, OTP, payments and email. Review copied code and AI output, replace demo assets and test accessibility and security in your project.",
          ),
        )}
        {block(
          t("Other materials"),
          t(
            "Photos, fonts and third-party libraries keep their own licenses. Check those terms before reuse.",
          ),
        )}
        <p>{contact}</p>
      </>
    ),
    license: (
      <>
        <p>
          {t(
            "This license covers original Fragma UI code. Photos, fonts and dependencies retain their own licenses.",
          )}
        </p>
        <pre className="mitText">{license}</pre>
        {!offline && <a href="/NOTICE.txt">{t("Third-party notices")}</a>}
      </>
    ),
  }
  return (
    <main className="readingPage wrap">
      <a className="backHome" href={home}>
        <ArrowLeft /> Fragma UI
      </a>
      <h1>{t(pages[name])}</h1>
      {info[name]}
    </main>
  )
}

export function PiecePage({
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
          <h1>{piece.name}</h1>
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
          {piece.devices.join(" · ")} &nbsp; / &nbsp; {piece.size}
        </p>
        <p>{piece.themes.map((t) => themes[t][lang]).join(" · ")}</p>
      </div>
      {related.length > 0 && (
        <div className="morePieces">
          <h2>{t("Related components")}</h2>
          {related.map((p) => (
            <a key={p.id} href={piecePath(p.slug)}>
              {p.name} <ArrowUpRight />
            </a>
          ))}
        </div>
      )}
    </main>
  )
}
