// Keep a small warm set for reverse scrolling. Only untouched previews can be evicted.
type Preview = {
  load: () => void
  release: () => void
  visible: (value: boolean) => void
  touched: boolean
  loaded: boolean
  webgl: boolean
}
const previews = new WeakMap<Element, Preview>()
const cold = new Set<Element>()
let preload: IntersectionObserver
let viewport: IntersectionObserver
export function limitedDevice() {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  return (memory ?? Infinity) <= 4 || (navigator.hardwareConcurrency || Infinity) <= 4
}

// Only queue *new arrivals* during a fast swipe: WebGL compilation is
// expensive on any GPU, and low-memory devices also defer the other demos.
// A wheel notch must never interrupt a demo already playing on screen.
const pending = new Set<Preview>()
let lastScroll = -Infinity
let lastY = 0
let lastFastScroll = -Infinity
let timer = 0
let watched = 0
function onScroll() {
  const now = performance.now()
  const y = window.scrollY
  // Measure velocity in CSS px/ms, including high-refresh trackpads.
  const elapsed = Math.max(4, Math.min(80, now - lastScroll))
  if (Math.abs(y - lastY) / elapsed >= 1.1) lastFastScroll = now
  lastY = y
  lastScroll = now
}
export function scrollDelay(since = lastScroll) {
  return Math.max(0, Math.ceil(since + 160 - performance.now()))
}
function resumeNewcomers() {
  timer = 0
  const delay = scrollDelay(lastFastScroll)
  if (delay) {
    timer = window.setTimeout(resumeNewcomers, delay)
    return
  }
  for (const preview of pending) preview.visible(true)
  pending.clear()
}
function visibility(preview: Preview, visible: boolean) {
  const delay =
    visible && !preview.touched && (preview.webgl || limitedDevice()) ? scrollDelay(lastFastScroll) : 0
  if (delay) {
    pending.add(preview)
    if (!timer) timer = window.setTimeout(resumeNewcomers, delay)
    return
  }
  pending.delete(preview)
  preview.visible(visible)
}

export function preservePreview(node: Element) {
  const preview = previews.get(node)
  if (preview) {
    preview.touched = true
    if (pending.delete(preview)) preview.visible(true)
  }
  cold.delete(node)
}

function cache(node: Element, preview: Preview) {
  if (preview.touched) return
  cold.add(node)
  if (cold.size <= (limitedDevice() ? 8 : 18)) return
  const oldest = cold.values().next().value!
  cold.delete(oldest)
  const entry = previews.get(oldest)
  if (!entry || oldest.contains(document.activeElement)) return
  viewport.unobserve(oldest)
  visibility(entry, false)
  entry.loaded = false
  entry.release()
}

export function watchPreview(node: HTMLElement, actions: Omit<Preview, "touched" | "loaded">) {
  preload ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const preview = previews.get(entry.target)
        if (!preview) continue
        // Initial offscreen notifications are not candidates for eviction.
        if (entry.isIntersecting) {
          cold.delete(entry.target)
          if (preview.loaded) continue
          preview.loaded = true
          preview.load()
          viewport.observe(entry.target)
        } else if (preview.loaded) cache(entry.target, preview)
      }
    },
    { rootMargin: "360px 0px" },
  )
  viewport ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const preview = previews.get(entry.target)
      if (preview?.loaded) visibility(preview, entry.isIntersecting)
    }
  })
  previews.set(node, {
    ...actions,
    touched: false,
    loaded: false,
  })
  if (++watched === 1) {
    lastY = window.scrollY
    window.addEventListener("scroll", onScroll, { passive: true })
  }
  preload.observe(node)
  return () => {
    pending.delete(previews.get(node)!)
    if (--watched === 0) {
      window.removeEventListener("scroll", onScroll)
      window.clearTimeout(timer)
      timer = 0
      lastScroll = -Infinity
      lastFastScroll = -Infinity
    }
    previews.delete(node)
    cold.delete(node)
    preload.unobserve(node)
    viewport.unobserve(node)
  }
}

// Keep slots stable as new rows enter. Scrolling beneath a stationary mouse
// fires pointerenter, so promote only on actual movement, press or focus.
type Effect = {
  setBlocked: (blocked: boolean) => void
  blocked: boolean | undefined
}
const effects: Effect[] = []
function rebalance() {
  const limit = limitedDevice() ? 2 : 4
  effects.forEach((effect, index) => {
    const blocked = index >= limit
    if (effect.blocked === blocked) return
    effect.blocked = blocked
    effect.setBlocked(blocked)
  })
}

export function watchCanvas(node: HTMLElement, setBlocked: (blocked: boolean) => void) {
  const effect: Effect = { setBlocked, blocked: undefined }
  const prioritize = () => {
    const i = effects.indexOf(effect)
    if (i <= 0) return
    effects.splice(i, 1)
    effects.unshift(effect)
    rebalance()
  }
  if (node.matches(":focus-within")) effects.unshift(effect)
  else effects.push(effect)
  rebalance()
  node.addEventListener("pointermove", prioritize, { passive: true })
  node.addEventListener("focusin", prioritize)
  node.addEventListener("pointerdown", prioritize)
  return () => {
    effects.splice(effects.indexOf(effect), 1)
    node.removeEventListener("pointermove", prioritize)
    node.removeEventListener("focusin", prioritize)
    node.removeEventListener("pointerdown", prioritize)
    rebalance()
  }
}
