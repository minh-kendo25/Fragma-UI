import { useEffect, useState, useRef, type CSSProperties, type MouseEvent } from "react"
import { Languages } from "lucide-react"
const languages = [
  ["en", "EN", "ENG", "English", "Hello"],
  ["vi", "VI", "VIE", "Tiếng Việt", "Xin chào"],
  ["ja", "JA", "日本語", "日本語", "こんにちは"],
  ["ko", "KO", "한국어", "한국어", "안녕하세요"],
  ["zh-Hans", "简", "简体中文", "简体中文", "你好"],
  ["zh-Hant", "繁", "繁體中文", "繁體中文", "您好"],
] as const
export default function LocaleRush({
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
    }, 460 / motion.rate)
    const end = window.setTimeout(() => play(null), 940 / motion.rate)
    return () => {
      clearTimeout(swap)
      clearTimeout(end)
    }
  }, [motion])
  return (
    <div className="fg-localerush">
      <div className="display">
        <div className="heading">
          <Languages />
          Fragma UI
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
          <div className="rushRays" />
          <div className="rushOrbit" />
          <div className="rushWord" data-latin={target < 2} data-long={word.length > 3}>
            {Array.from(word, (c, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
      <style>{`
.fg-localerush{isolation:isolate;position:relative;width:100%;height:100%;container-type:size;overflow:hidden}
.fg-localerush .display{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1.25em;font:600 min(3.85cqw,5.6cqh,36px)/1.28 var(--fg-sans,system-ui,sans-serif)}
.fg-localerush .heading svg{width:1.45em;height:1.45em}
.fg-localerush .greeting{font-size:3.85em;line-height:1.34;white-space:nowrap;letter-spacing:-.04em}
.fg-localerush .keys{display:flex;gap:.28em}
.fg-localerush button{cursor:pointer;touch-action:manipulation;font:inherit;color:inherit;border:none;background:none;display:grid;place-items:center;width:3.25em;height:2.9em;padding:0;border-radius:2em;transition:background-color .2s,transform .14s}
.fg-localerush button:focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 4px #13204c}
.fg-localerush button:hover{background-color:#ffffff26}
.fg-localerush button:active{transform:scale(.9)}
.fg-localerush .effect{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;overflow:hidden}
.fg-localerush{background:radial-gradient(ellipse at 50% 115%,#41671b,transparent 60%),#0c0c0e;color:#caff78}
.fg-localerush .heading{display:flex;align-items:center;gap:.6em;font-weight:750;color:white}
.fg-localerush .greeting{font-weight:950;font-style:italic;letter-spacing:-.07em;padding-right:.12em}
.fg-localerush .keys{background:#ffffff10;border-radius:4em;padding:.35em;color:white;border:1px solid #fff2}
.fg-localerush button[aria-pressed=true]{background:var(--fg-accent,#caff78);color:#10170c}
.fg-localerush .effect{perspective:800px}
.fg-localerush .effect::before,
.fg-localerush .rushRays,
.fg-localerush .rushOrbit,
.fg-localerush .rushWord {
  grid-area: 1/1;
}
.fg-localerush .effect::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, #394c25 0%, #172011 32%, #0c0c0e 68%);
  animation: rushVeil calc(920ms / var(--rate)) both;
}
.fg-localerush .rushRays {
  position: absolute;
  inset: -8%;
  background: repeating-conic-gradient(
    from 11deg,
    #e4ffc7a6 0 0.11deg,
    transparent 0.15deg 7deg,
    #bafb6655 7.1deg 7.4deg,
    transparent 7.5deg 17deg
  );
  mask-image: radial-gradient(ellipse, transparent 24%, black 54%, transparent 71%);
  animation: rushRush calc(490ms / var(--rate)) calc(330ms / var(--rate)) ease-in both;
}
.fg-localerush .rushOrbit {
  width: 72cqmin;
  aspect-ratio: 1;
  border: 2px solid #dcffae;
  border-radius: 50%;
  box-shadow:
    0 0 40px #bafb6650,
    inset 0 0 40px #bafb6644,
    0 0 0 20px #bafb6614;
  animation: rushRing calc(670ms / var(--rate)) calc(80ms / var(--rate)) cubic-bezier(0.16, 0.68, 0.52, 1) both;
}
.fg-localerush .rushWord {
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font: 950 min(23cqw, 32cqh)/1.2 var(--fg-sans,system-ui,sans-serif);
  transform-style: preserve-3d;
  animation: rushZoom calc(410ms / var(--rate)) calc(440ms / var(--rate)) cubic-bezier(0.55, 0, 0.88, 0.49) both;
}
.fg-localerush .rushWord[data-long="true"] {
  font-size: min(18cqw, 30cqh);
}
.fg-localerush .rushWord[data-latin="true"] {
  font-size: min(29cqw, 40cqh);
  letter-spacing: -0.075em;
  padding-right: 0.075em;
  font-style: italic;
}
.fg-localerush .rushWord span {
  display: inline-block;
  text-shadow:
    0 0.025em 0 #709b39,
    0 0.06em 0.18em #bbff672b;
  animation: rushJump calc(370ms / var(--rate)) calc(calc(30ms / var(--rate)) + var(--i) * calc(32ms / var(--rate))) cubic-bezier(0.2, 0.7, 0.24, 1) both;
}
@keyframes rushVeil {
  0%,
  100% {
    opacity: 0;
  }
  23%,
  66% {
    opacity: 1;
  }
}
@keyframes rushJump {
  0% {
    opacity: 0;
    transform: translate3d(0, 55cqh, -320px) rotateX(-68deg) rotate(-9deg);
  }
  48% {
    opacity: 1;
    transform: translate3d(0, -0.09em, 30px) rotateX(12deg) rotate(2deg);
  }
  75% {
    transform: translate3d(0, 0.022em, 0) rotateX(-3deg);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}
@keyframes rushRing {
  0% {
    opacity: 0;
    transform: scale(0.15);
  }
  30% {
    opacity: 0.52;
  }
  100% {
    opacity: 0;
    transform: scale(2.2);
  }
}
@keyframes rushRush {
  0% {
    opacity: 0;
    transform: scale(0.45);
  }
  56% {
    opacity: 0.56;
  }
  100% {
    opacity: 0;
    transform: scale(1.9);
  }
}
@keyframes rushZoom {
  0% {
    transform: translateZ(0);
  }
  60% {
    opacity: 1;
  }
  100% {
    transform: translateZ(752px);
    opacity: 0;
  }
}
@media(prefers-reduced-motion:reduce){.fg-localerush .effect{display:none}.fg-localerush button{transition:none}}
`}</style>
    </div>
  )
}
