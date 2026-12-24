import { useEffect, useState, useRef, type CSSProperties, type MouseEvent } from "react"
import { Plane } from "lucide-react"
const languages = [
  ["en", "EN", "ENG", "English", "Hello"],
  ["vi", "VI", "VIE", "Tiếng Việt", "Xin chào"],
  ["ja", "JA", "日本語", "日本語", "こんにちは"],
  ["ko", "KO", "한국어", "한국어", "안녕하세요"],
  ["zh-Hans", "简", "简体中文", "简体中文", "你好"],
  ["zh-Hant", "繁", "繁體中文", "繁體中文", "您好"],
] as const
export default function GateFlip({
  initialLanguage = "en",
  onLanguageChange,
}: { initialLanguage?: string; onLanguageChange?: (code: string) => void } = {}) {
  const [current, set] = useState(() =>
    Math.max(
      0,
      languages.findIndex((l) => l[0] === initialLanguage),
    ),
  )
  const [motion, play] = useState<null | { target: number; rate: number; origin: CSSProperties }>(
    null,
  )
  const target = motion?.target ?? current
  const word = languages[target][2]
  const notify = useRef(onLanguageChange)
  useEffect(() => {
    notify.current = onLanguageChange
  }, [onLanguageChange])
  function choose(event: MouseEvent<HTMLButtonElement>, index: number) {
    if (motion || index === current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(index)
      onLanguageChange?.(languages[index][0])
      return
    }
    const key = event.currentTarget
    const rate = Math.max(0.1, parseFloat(getComputedStyle(key).getPropertyValue("--fg-rate")) || 1)
    const origin = {}
    play({ target: index, rate, origin })
  }
  useEffect(() => {
    if (!motion) return
    const swap = window.setTimeout(() => {
      set(motion.target)
      notify.current?.(languages[motion.target][0])
    }, 540 / motion.rate)
    const end = window.setTimeout(() => play(null), 1130 / motion.rate)
    return () => {
      clearTimeout(swap)
      clearTimeout(end)
    }
  }, [motion])
  return (
    <div className="fg-gateflip">
      <div className="display">
        <div className="heading">
          <Plane /> LANGUAGE <span>GATE 0{current + 1}</span>
        </div>
        <div className="greeting" lang={languages[current][0]} aria-live="polite">
          {languages[current][4]}
        </div>
        <div className="keys" role="group" aria-label="Language">
          {languages.map(([code, short, , label], i) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={label}
              title={label}
              aria-pressed={current === i}
              aria-disabled={!!motion}
              onClick={(e) => choose(e, i)}
            >
              {short}
            </button>
          ))}
        </div>
      </div>
      {motion && (
        <div
          className="effect"
          aria-hidden="true"
          lang={languages[target][0]}
          style={{ "--rate": motion.rate, ...motion.origin } as CSSProperties}
        >
          <div className="flaps">
            {Array.from(word, (c, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
      <style>{`
.fg-gateflip{isolation:isolate;position:relative;width:100%;height:100%;container-type:size;overflow:hidden}
.fg-gateflip .display{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1.25em;font:600 min(3.85cqw,5.6cqh,36px)/1.28 var(--fg-sans,system-ui,sans-serif)}
.fg-gateflip .heading svg{width:1.45em;height:1.45em}
.fg-gateflip .greeting{font-size:3.85em;line-height:1.34;white-space:nowrap;letter-spacing:-.04em}
.fg-gateflip .keys{display:flex;gap:.28em}
.fg-gateflip button{cursor:pointer;touch-action:manipulation;font:inherit;color:inherit;border:none;background:none;display:grid;place-items:center;width:3.25em;height:2.9em;padding:0;border-radius:2em;transition:background-color .2s,transform .14s}
.fg-gateflip button:focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 4px #13204c}
.fg-gateflip button:hover{background-color:#ffffff26}
.fg-gateflip button:active{transform:scale(.9)}
.fg-gateflip .effect{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;overflow:hidden}
.fg-gateflip{background:repeating-linear-gradient(0deg,#ffffff04 0 1px,transparent 1px 5px),#161819;color:#ffcf55}
.fg-gateflip .heading{display:flex;width:21em;align-items:center;gap:.6em;border-block:1px solid #fff4;padding:.65em 0;font:700 1em monospace;letter-spacing:.08em}
.fg-gateflip .heading span{margin-left:auto;color:white}
.fg-gateflip .greeting{font-weight:700;font-family:monospace;color:white}
.fg-gateflip .keys button{border-radius:.35em;background:#343536;box-shadow:0 .2em #050505,inset 0 1px #ffffff2b}
.fg-gateflip .keys button[aria-pressed=true]{background:var(--fg-accent,#ffcf55);color:#161819}
.fg-gateflip .effect{background:#101113;animation:GateCurtain calc(1120ms / var(--rate)) both}
.fg-gateflip .flaps{display:flex;gap:.05em;perspective:80cqw;font:800 min(17cqw,32cqh)/1.4 monospace}
.fg-gateflip .flaps span{position:relative;display:grid;place-items:center;width:1.22em;border-radius:.09em;background:linear-gradient(#404143 49%,#222426 51%);box-shadow:inset 0 1px #fff5,0 .06em #000;animation:GateLeaf calc(510ms / var(--rate)) calc((85ms + var(--i)*80ms) / var(--rate)) both}
.fg-gateflip .flaps span::after{content:"";position:absolute;inset:49% 0;height:2%;background:#111b}
@keyframes GateCurtain{0%{transform:translateY(-101%)}16%,76%{transform:none}100%{transform:translateY(101%)}}
@keyframes GateLeaf{0%{opacity:0;transform:rotateX(100deg)}54%{opacity:1;transform:rotateX(-32deg)}78%{transform:rotateX(12deg)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){.fg-gateflip .effect{display:none}.fg-gateflip button{transition:none}}
`}</style>
    </div>
  )
}
