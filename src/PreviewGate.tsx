import { useEffect, useRef, useState, type FormEvent } from "react"
import { LockKeyhole, LockKeyholeOpen, ArrowRight } from "lucide-react"
import type { Language } from "./siteText"

const labels = {
  en: [
    "Developer mode",
    "Six-digit code",
    "Unlock",
    "Incorrect code",
    "Try again in a minute",
    "Preview unavailable",
    "Lock",
  ],
  vi: [
    "Chế độ nhà phát triển",
    "Mã gồm 6 chữ số",
    "Mở khóa",
    "Mã chưa đúng",
    "Thử lại sau một phút",
    "Chưa thể mở bản xem thử",
    "Khóa lại",
  ],
  ja: [
    "開発者モード",
    "6桁のコード",
    "ロック解除",
    "コードが違います",
    "1分後にお試しください",
    "プレビューを利用できません",
    "ロック",
  ],
  ko: [
    "개발자 모드",
    "6자리 코드",
    "잠금 해제",
    "코드가 틀렸습니다",
    "1분 후 다시 시도하세요",
    "미리보기를 사용할 수 없습니다",
    "잠금",
  ],
  "zh-Hans": ["开发者模式", "六位数密码", "解锁", "密码错误", "请稍后再试", "预览不可用", "锁定"],
  "zh-Hant": ["開發者模式", "六位數密碼", "解鎖", "密碼錯誤", "請稍後再試", "無法預覽", "鎖定"],
}

export function PreviewGate({ lang, lock }: { lang: Language; lock: () => void }) {
  const [title, label, open, wrong, wait, offline, close] = labels[lang]
  const input = useRef<HTMLInputElement>(null)
  const request = useRef<AbortController | null>(null)
  const [digits, setDigits] = useState(0)
  const lockButton = useRef<HTMLButtonElement>(null)
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const [html, setHtml] = useState("")
  useEffect(() => () => request.current?.abort(), [])
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (request.current || !input.current) return
    const controller = new AbortController()
    request.current = controller
    const pin = input.current.value
    input.current.value = ""
    setDigits(0)
    setPending(true)
    setError("")
    const timeout = window.setTimeout(() => controller.abort(), 12000)
    try {
      const response = await fetch("/api/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
        signal: controller.signal,
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
      })
      if (response.status === 403) setError(wrong)
      else if (response.status === 429) setError(wait)
      else if (
        response.ok &&
        response.headers.get("content-type")?.startsWith("application/octet-stream")
      )
        setHtml(await response.text())
      else setError(offline)
    } catch {
      setError(offline)
    } finally {
      window.clearTimeout(timeout)
      request.current = null
      setPending(false)
    }
  }
  useEffect(() => {
    if (html) lockButton.current?.focus()
    else if (!pending) input.current?.focus()
  }, [pending, html])
  return (
    <section
      className="previewGate"
      data-state={html ? "open" : pending ? "pending" : error ? "denied" : "sealed"}
      aria-labelledby="projectHeading"
    >
      <div className="previewHead">
        <h2 id="projectHeading">
          {html ? <LockKeyholeOpen aria-hidden="true" /> : <LockKeyhole aria-hidden="true" />}
          {title}
        </h2>
        <button type="button" onClick={lock} ref={lockButton}>
          {close}
        </button>
      </div>
      {html ? (
        <>
          <iframe
            title={title}
            sandbox="allow-scripts"
            srcDoc={html}
            referrerPolicy="no-referrer"
          />
          <div className="gateRelease" aria-hidden="true">
            <i />
            <i />
            <i />
            <img src="/mark.svg" alt="" />
          </div>
        </>
      ) : (
        <>
          <div className="gateField" aria-hidden="true">
            <svg viewBox="0 0 900 480" preserveAspectRatio="xMidYMid slice" fill="none">
              {Array.from({ length: 26 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="450"
                  cy="147"
                  rx={84 + i * 18}
                  ry={54 + i * 7}
                  transform={`rotate(${i * 4 - 50} 450 147)`}
                  stroke="currentColor"
                  opacity={0.15 + i * 0.018}
                />
              ))}
            </svg>
          </div>
          <div className="gatePulse" aria-hidden="true" />
          <form onSubmit={submit}>
            <div className="gateCore" aria-hidden="true">
              <svg viewBox="0 0 36 36" fill="currentColor">
                <path d="M9 3h27l-4 8H5z" />
                <path d="M4 14h23l-4 8H0z" />
                <path d="M0 25h13l-4 8H0z" />
              </svg>
            </div>
            <label htmlFor="preview-pin">{label}</label>
            <input
              ref={input}
              onInput={(event) => {
                setDigits(event.currentTarget.value.length)
                setError("")
              }}
              type="password"
              id="preview-pin"
              required
              pattern="[0-9]{6}"
              maxLength={6}
              inputMode="numeric"
              autoComplete="off"
              disabled={pending}
            />
            <div className="gateDigits" aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => (
                <i key={i} data-lit={i < digits} />
              ))}
            </div>
            <button type="submit" disabled={pending}>
              {pending ? "…" : open}
              <ArrowRight aria-hidden="true" />
            </button>
            <span role="alert">{error}</span>
          </form>
        </>
      )}
    </section>
  )
}
