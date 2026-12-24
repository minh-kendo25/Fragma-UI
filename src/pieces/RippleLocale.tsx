import { useEffect, useState, useRef, type CSSProperties, type MouseEvent } from "react"
import { Globe2 } from "lucide-react"
const languages = [
  ["en", "EN", "ENG", "English", "Hello"],
  ["vi", "VI", "VIE", "Tiếng Việt", "Xin chào"],
  ["ja", "JA", "日本語", "日本語", "こんにちは"],
  ["ko", "KO", "한국어", "한국어", "안녕하세요"],
  ["zh-Hans", "简", "简体中文", "简体中文", "你好"],
  ["zh-Hant", "繁", "繁體中文", "繁體中文", "您好"],
] as const
export default function RippleLocale({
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
    const panel = key.closest(".fg-ripplelocale")!.getBoundingClientRect()
    const rect = key.getBoundingClientRect()
    const origin = {
      "--x": ((rect.left + rect.width / 2 - panel.left) / panel.width) * 100 + "%",
      "--y": ((rect.top + rect.height / 2 - panel.top) / panel.height) * 100 + "%",
    } as CSSProperties
    play({ target: index, rate, origin })
  }
  useEffect(() => {
    if (!motion) return
    const swap = window.setTimeout(() => {
      set(motion.target)
      notify.current?.(languages[motion.target][0])
    }, 610 / motion.rate)
    const end = window.setTimeout(() => play(null), 1090 / motion.rate)
    return () => {
      clearTimeout(swap)
      clearTimeout(end)
    }
  }, [motion])
  return (
    <div className="fg-ripplelocale">
      <div className="display">
        <div className="heading">
          <Globe2 /> {languages[current][3]}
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
          <i />
          <i />
          <i />
          <b>{word}</b>
        </div>
      )}
      <style>{`
.fg-ripplelocale{isolation:isolate;position:relative;width:100%;height:100%;container-type:size;overflow:hidden}
.fg-ripplelocale .display{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1.25em;font:600 min(3.85cqw,5.6cqh,36px)/1.28 var(--fg-sans,system-ui,sans-serif)}
.fg-ripplelocale .heading svg{width:1.45em;height:1.45em}
.fg-ripplelocale .greeting{font-size:3.85em;line-height:1.34;white-space:nowrap;letter-spacing:-.04em}
.fg-ripplelocale .keys{display:flex;gap:.28em}
.fg-ripplelocale button{cursor:pointer;touch-action:manipulation;font:inherit;color:inherit;border:none;background:none;display:grid;place-items:center;width:3.25em;height:2.9em;padding:0;border-radius:2em;transition:background-color .2s,transform .14s}
.fg-ripplelocale button:focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 4px #13204c}
.fg-ripplelocale button:hover{background-color:#ffffff26}
.fg-ripplelocale button:active{transform:scale(.9)}
.fg-ripplelocale .effect{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;overflow:hidden}
.fg-ripplelocale{background:radial-gradient(ellipse at 12% 0%,#76f9ed 0 9%,transparent 55%),radial-gradient(ellipse at 95% 110%,#ff98ba 0 20%,transparent 60%),#1c3ec6;color:white}
.fg-ripplelocale .heading{display:flex;align-items:center;gap:.5em;padding:.45em 1em;background:#06155444;border-radius:3em}
.fg-ripplelocale .greeting{font:italic 4em/1.32 var(--fg-serif,Georgia);text-shadow:0 .05em .25em #16114e6b}
.fg-ripplelocale .keys{background:#10185955;border-radius:3em;box-shadow:inset 1px 1px 2px #fff9,inset -1px -1px 2px #fff5,0 .6em 1.3em #14125844;padding:.4em;backdrop-filter:blur(.7em)}
.fg-ripplelocale button[aria-pressed=true]{background:linear-gradient(145deg,#fff,#ffffff80);box-shadow:inset 1px 1px 3px white;color:#101859}
.fg-ripplelocale .effect i{position:absolute;left:var(--x);top:var(--y);width:290cqmax;aspect-ratio:1;border-radius:50%;background:#76f9ed;animation:RippleFlood calc(740ms / var(--rate)) cubic-bezier(.5,0,.3,1) both}
.fg-ripplelocale .effect i:nth-child(2){background:#ff98ba;animation-delay:calc(85ms / var(--rate))}
.fg-ripplelocale .effect i:nth-child(3){background:var(--fg-accent,#1c3ec6);animation-delay:calc(170ms / var(--rate))}
.fg-ripplelocale .effect b{position:relative;font:italic 800 min(19cqw,32cqh)/1.25 var(--fg-serif,Georgia);animation:RippleRise calc(730ms / var(--rate)) calc(245ms / var(--rate)) both}
.fg-ripplelocale .effect{animation:RippleClear calc(1080ms / var(--rate)) both}
@keyframes RippleFlood{from{transform:translate(-50%,-50%) scale(0)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes RippleRise{0%{opacity:0;transform:translateY(.4em) skewX(22deg)}40%,75%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-.25em)}}
@keyframes RippleClear{0%,75%{opacity:1}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-ripplelocale .effect{display:none}.fg-ripplelocale button{transition:none}}
`}</style>
    </div>
  )
}
