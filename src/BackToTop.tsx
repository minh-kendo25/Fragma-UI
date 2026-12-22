import { useSyncExternalStore } from "react"
import { ArrowUp } from "lucide-react"

function observeScroll(check: () => void) {
  window.addEventListener("scroll", check, { passive: true })
  window.addEventListener("resize", check)
  return () => {
    window.removeEventListener("scroll", check)
    window.removeEventListener("resize", check)
  }
}
function pastTwoScreens() {
  return window.scrollY > 2 * window.innerHeight
}
export function returnToTop() {
  // Skip the long trip through dozens of lazy-loaded previews.
  const instant =
    window.scrollY > 6 * window.innerHeight ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  document.querySelector<HTMLButtonElement>(".bar .brand")?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: instant ? "instant" : "smooth" })
}

export function BackToTop({ label }: { label: string }) {
  const visible = useSyncExternalStore(observeScroll, pastTwoScreens, () => false)
  if (!visible) return null
  return (
    <button
      className="backFloat"
      type="button"
      aria-label={label}
      title={label}
      onClick={returnToTop}
    >
      <svg className="pageProgress" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" pathLength="1" />
      </svg>
      <ArrowUp aria-hidden="true" size={22} strokeWidth={2.5} />
    </button>
  )
}
