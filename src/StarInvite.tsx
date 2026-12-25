import { useEffect, useRef, useState, type MouseEvent } from "react"
import { createPortal } from "react-dom"
import { ArrowUpRight, X } from "lucide-react"
import type { Language } from "./siteText"
import { repo } from "./Site"
import "./starInvite.css"

const messages = {
  en: [
    "Enjoying Fragma UI?",
    "If you found something useful, a star on GitHub would mean a lot to me.",
    "Star on GitHub",
    "Maybe later",
    "Close",
    "Open GitHub",
  ],
  vi: [
    "Bạn thích Fragma UI chứ?",
    "Nếu tìm được mẫu ưng ý, bạn tặng mình một sao trên GitHub nhé!",
    "Tặng sao trên GitHub",
    "Để sau",
    "Đóng",
    "Mở GitHub",
  ],
  ja: [
    "Fragma UI はいかがですか？",
    "気に入ったサンプルがあれば、GitHub でスターを付けていただけるとうれしいです。",
    "GitHub でスターを付ける",
    "あとで",
    "閉じる",
    "GitHub を開く",
  ],
  ko: [
    "Fragma UI가 마음에 드세요?",
    "도움이 되셨다면 GitHub에서 스타를 눌러 주세요. 큰 힘이 됩니다!",
    "GitHub에서 스타 주기",
    "다음에",
    "닫기",
    "GitHub 열기",
  ],
  "zh-Hans": [
    "喜欢 Fragma UI 吗？",
    "如果找到了喜欢的组件，欢迎在 GitHub 上点个星，支持我的创作。",
    "在 GitHub 上点星",
    "稍后再说",
    "关闭",
    "打开 GitHub",
  ],
  "zh-Hant": [
    "喜歡 Fragma UI 嗎？",
    "如果有找到喜歡的元件，歡迎到 GitHub 給我一顆星，支持我的創作。",
    "在 GitHub 上給星",
    "稍後再說",
    "關閉",
    "開啟 GitHub",
  ],
}

const key = "fragma.starInvite"
const day = 86400000
function muted() {
  try {
    const value = localStorage.getItem(key)
    return value === "opened" || Number(value) > Date.now()
  } catch {
    return false
  }
}
function remember(days: 3 | 7 | 0) {
  try {
    localStorage.setItem(key, days ? String(Date.now() + day * days) : "opened")
  } catch {
    /* Still dismiss for this visit. */
  }
}

// Facets share the same ten vertices. No image download or animation library.
function GoldStar() {
  const points = "32,3 41,21 61,24 46,39 50,60 32,50 14,60 18,39 3,24 23,21".split(" ")
  const shades = [
    "#ffcd42",
    "#fff3a2",
    "#ffbc14",
    "#ed8807",
    "#ffd347",
    "#fff49a",
    "#f49b0d",
    "#ffe15b",
    "#fff3ad",
    "#ffdc42",
  ]
  return (
    <svg className="starGem" viewBox="0 0 64 68" aria-hidden="true">
      <polygon
        points={points.join(" ")}
        transform="translate(0,4)"
        fill="#bc6100"
        stroke="#bc6100"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points={points.join(" ")}
        fill="#ffcc35"
        stroke="#ffe37c"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {points.map((point, i) => (
        <polygon
          key={point}
          points={point + " " + points[(i + 1) % 10] + " 32,33"}
          fill={shades[i]}
        />
      ))}
    </svg>
  )
}

export function StarInvite({ lang, stars }: { lang: Language; stars: number | null }) {
  const [title, description, cta, later, close, retry] = messages[lang]
  const [phase, set] = useState<"wait" | "show" | "fly" | "done" | "retry">("wait")
  const flight = useRef<HTMLDivElement>(null)
  const source = useRef<HTMLSpanElement>(null)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    if (phase !== "wait" || muted() || location.protocol === "file:") return
    let remaining = 30000
    let start = 0
    let timeout = 0
    let engaged = false
    const visited = new Set<string>()
    function check() {
      if (remaining <= 0 && engaged && !document.hidden && !muted()) set("show")
    }
    function interact(event: Event) {
      const id =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(".grid article")?.dataset.piece
          : null
      if (id) visited.add(id)
      if (visited.size >= 3 || (event.type === "scroll" && window.scrollY >= window.innerHeight)) {
        engaged = true
        check()
      }
    }
    function clock() {
      window.clearTimeout(timeout)
      if (document.hidden) {
        if (start) remaining = Math.max(0, remaining - (performance.now() - start))
        start = 0
      } else {
        start = performance.now()
        timeout = window.setTimeout(() => {
          remaining = 0
          check()
        }, remaining)
      }
    }
    clock()
    document.addEventListener("visibilitychange", clock)
    window.addEventListener("scroll", interact, { passive: true })
    document.addEventListener("pointerover", interact)
    document.addEventListener("focusin", interact)
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener("visibilitychange", clock)
      window.removeEventListener("scroll", interact)
      document.removeEventListener("pointerover", interact)
      document.removeEventListener("focusin", interact)
    }
  }, [phase])
  useEffect(() => {
    if (phase !== "show" && phase !== "retry") return
    function escape(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        !document.querySelector("dialog[open],.localeMenu") &&
        !e.defaultPrevented
      ) {
        if (phase === "show") remember(3)
        set("done")
      }
    }
    function sync() {
      if (muted()) set("done")
    }
    window.addEventListener("keydown", escape)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener("keydown", escape)
      window.removeEventListener("storage", sync)
    }
  }, [phase])
  function dismiss(days: 3 | 7) {
    if (phase === "show") remember(days)
    set("done")
  }
  function launch(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.querySelector<HTMLElement>(".repoLink")
    const from = source.current?.getBoundingClientRect()
    const layer = flight.current
    remember(0)
    if (
      phase === "retry" ||
      !target ||
      !layer ||
      !from ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !layer.animate
    ) {
      set("done")
      return
    }
    event.preventDefault()
    const to = (target.querySelector("svg") ?? target).getBoundingClientRect()
    const x = from.left + from.width / 2,
      y = from.top + from.height / 2
    const dx = to.left + to.width / 2 - x,
      dy = Math.max(-28, to.top + to.height / 2) - y
    const arc = Math.min(118, innerWidth * 0.16)
    set("fly")
    const frames = Array.from({ length: 25 }, (_, i) => {
      const t = i / 24
      const a = Math.sin(Math.PI * t)
      const px = x + dx * t - arc * a
      const py = y + dy * t * t - 36 * a
      return {
        visibility: "visible",
        transform: `translate3d(${px}px,${py}px,0) translate(-50%,-50%) rotate(${t * 360}deg) scale(${1 + 0.45 * a - 0.74 * t * t})`,
      }
    })
    Array.from(layer.children).forEach((node, i) =>
      node.animate(frames, { duration: 630, delay: i * 9, easing: "cubic-bezier(.33,.06,.38,1)" }),
    )
    timer.current = window.setTimeout(() => {
      target.animate([{ boxShadow: "0 0 0 0 #ffd45ab0" }, { boxShadow: "0 0 0 18px #ffd45a00" }], {
        duration: 360,
      })
      // A delayed new tab can be blocked. Keep a regular link available in that case.
      const tab = window.open("about:blank", "_blank")
      if (!tab) {
        set("retry")
        return
      }
      tab.opener = null
      tab.location.replace(repo)
      set("done")
    }, 740)
  }
  const app = document.querySelector(".app")
  if (!app || phase === "wait" || phase === "done") return null
  return createPortal(
    <>
      {phase !== "fly" && (
        <aside
          className="starInvite"
          data-enter={phase === "show" ? "" : undefined}
          aria-label={title}
        >
          <button className="starClose" type="button" aria-label={close} onClick={() => dismiss(3)}>
            <X />
          </button>
          <span className="starJewel" ref={source} aria-hidden="true">
            <GoldStar />
            <i />
            <i />
            <i />
          </span>
          <div className="starCopy">
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
          <div className="starActions">
            <a href={repo} target="_blank" rel="noopener noreferrer" onClick={launch}>
              {phase === "retry" ? retry : cta}
              {stars !== null && <span>{stars.toLocaleString(lang)}</span>}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button type="button" onClick={() => dismiss(7)}>
              {later}
            </button>
          </div>
        </aside>
      )}
      <div ref={flight} className="starTrail" aria-hidden="true">
        <GoldStar />
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ opacity: 1 - i * 0.095, width: 16 - i * 1.3 }} />
        ))}
      </div>
    </>,
    app,
  )
}
