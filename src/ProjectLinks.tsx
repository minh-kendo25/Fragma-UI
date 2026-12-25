import { StarInvite } from "./StarInvite"
import { LocaleFlight } from "./LanguageSwitch"
import { PreviewGate } from "./PreviewGate"
import { translator, type Language } from "./siteText"
import { useRef, useState, useEffect } from "react"
import { ArrowUpRight, CodeXml, Globe, BookOpen, Star, LockKeyhole, X } from "lucide-react"
import { pieces, parts, themes } from "./catalog"
import { author, repo, ocean } from "./Site"

export function ProjectLinks({
  lang,
  gallery,
  unlock,
}: {
  lang: Language
  gallery: boolean
  unlock: (html: string) => void
}) {
  const t = translator(lang)
  const [stars, setStars] = useState<number | null>(null)
  useEffect(() => {
    if (location.hostname !== "fragmaui.io.vn" && !location.hostname.endsWith(".vercel.app")) return
    const controller = new AbortController()
    fetch("/api/repository", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return
        const info = await response.json()
        if (Number.isSafeInteger(info.stars)) setStars(info.stars)
      })
      .catch(() => {}) // A private repository or unavailable API has no public count.
    return () => controller.abort()
  }, [])
  const panel = useRef<HTMLDialogElement>(null)
  const [portrait, setPortrait] = useState(location.protocol !== "file:")
  const [taps, setTaps] = useState(0)
  const [gate, setGate] = useState(false)
  const [flying, fly] = useState(false)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), [])
  function enter(html: string) {
    if (!panel.current?.open) return
    panel.current.close()
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      unlock(html)
      return
    }
    fly(true)
    timers.current = [
      window.setTimeout(() => unlock(html), 460),
      window.setTimeout(() => fly(false), 940),
    ]
  }
  function resetGate() {
    setTaps(0)
    setGate(false)
  }
  const [visible, show] = useState(false)
  useEffect(() => {
    if (visible) panel.current?.showModal()
  }, [visible])
  return (
    <div className="projectLinks">
      <button
        className="aboutLink"
        aria-haspopup="dialog"
        aria-label={t("About")}
        onClick={() => {
          if (!flying) show(true)
        }}
      >
        <BookOpen aria-hidden="true" />
        <span>{t("About")}</span>
      </button>
      <a
        className="repoLink"
        href={repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={stars !== null ? "GitHub" : t("GitHub · Private repository")}
        title={stars !== null ? "Fragma UI" : t("Private repository · access required")}
      >
        GitHub{" "}
        {stars === null ? (
          <LockKeyhole aria-hidden="true" />
        ) : (
          <>
            <Star aria-hidden="true" />
            {stars}
          </>
        )}
      </a>
      {flying && <LocaleFlight />}
      {gallery && !flying && <StarInvite lang={lang} stars={stars} />}
      {visible && (
        <dialog
          onClose={() => {
            resetGate()
            show(false)
          }}
          ref={panel}
          className="projectInfo"
          aria-labelledby="projectHeading"
          onClick={(e) => {
            if (e.target === e.currentTarget) panel.current?.close()
          }}
        >
          <div className="aboutBody">
            <button
              type="button"
              className="icon closeAbout"
              aria-label={t("Close")}
              onClick={() => panel.current?.close()}
            >
              <X />
            </button>
            {gate ? (
              <PreviewGate
                unlock={enter}
                lang={lang}
                lock={() => {
                  resetGate()
                  requestAnimationFrame(() =>
                    panel.current?.querySelector<HTMLButtonElement>(".avatar")?.focus(),
                  )
                }}
              />
            ) : (
              <>
                <section className="aboutCopy">
                  <div className="aboutTitle">
                    <img className="aboutLogo" src="/mark.svg" alt="" />
                    <h2 id="projectHeading">{t("About Fragma UI")}</h2>
                  </div>
                  <p>
                    {t(
                      "Fragma UI is a library of interactive interface components, from navigation bars to full-screen effects.",
                    )}
                  </p>
                  <p>
                    {t(
                      "Try each piece at different screen sizes, tune the motion and copy the React code or AI prompt for your project.",
                    )}
                  </p>
                  <dl>
                    {[
                      [pieces.length, t("Components")],
                      [Object.keys(parts).length, t("UI parts")],
                      [Object.keys(themes).length, t("Themes")],
                    ].map(([n, name]) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd>{n}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={repo} target="_blank" rel="noopener noreferrer" className="repoNote">
                    {stars !== null ? (
                      <>
                        <Star aria-hidden="true" />
                        Fragma-UI · {stars}
                      </>
                    ) : (
                      <>
                        <LockKeyhole aria-hidden="true" />
                        {t("Fragma-UI · Private repository")}
                      </>
                    )}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </section>
                <section className="authorBox" aria-labelledby="authorName">
                  <div className="authorArt" aria-hidden="true">
                    <svg viewBox="0 0 380 145" preserveAspectRatio="none" fill="none">
                      {Array.from({ length: 50 }, (_, i) => (
                        <path
                          key={i}
                          d={`M-45 ${24 + i * 3.4} C90 ${-114 + i * 6} 206 ${294 - i * 5} 430 ${-32 + i * 2.2}`}
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="authorBio">
                    <button
                      className="avatar"
                      type="button"
                      aria-label="Pham Hoang Bao Minh"
                      onClick={() => {
                        if (taps === 9) {
                          if (panel.current) panel.current.scrollTop = 0
                          setGate(true)
                        } else setTaps(taps + 1)
                      }}
                    >
                      {taps >= 5 && (
                        <span
                          aria-hidden="true"
                          key={taps}
                          className="chargeArc"
                          style={{
                            backgroundImage:
                              "conic-gradient(#172e1e, #80ff69 " + taps * 36 + "deg, #122e2730 0)",
                          }}
                        />
                      )}
                      {portrait ? (
                        <img
                          src="https://avatars.githubusercontent.com/u/67198466?v=4&s=192"
                          referrerPolicy="no-referrer"
                          onError={() => setPortrait(false)}
                          alt=""
                        />
                      ) : (
                        "PM"
                      )}
                    </button>
                    <small>{t("Creator & maintainer")}</small>
                    <h3 id="authorName">Pham Hoang Bao Minh</h3>
                    <a
                      href={author}
                      className="authorHandle"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @minh-kendo25
                    </a>
                    <div className="authorLinks">
                      <a href={ocean} target="_blank" rel="noopener noreferrer">
                        <Globe aria-hidden="true" /> The Ocean Dev{" "}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                      <a href={author} target="_blank" rel="noopener noreferrer">
                        <CodeXml aria-hidden="true" /> {t("GitHub profile")}{" "}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </dialog>
      )}
    </div>
  )
}
