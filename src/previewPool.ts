// Keep a small warm set for reverse scrolling. Only untouched previews can be evicted.
type Preview = {
  load: () => void
  release: () => void
  visible: (value: boolean) => void
  touched: boolean
  loaded: boolean
}
const previews = new WeakMap<Element, Preview>()
const cold = new Set<Element>()
let preload: IntersectionObserver
let viewport: IntersectionObserver
function limitedDevice() {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  return (memory ?? Infinity) <= 4 || (navigator.hardwareConcurrency || Infinity) <= 4
}

// During a fling, leave the previews in their static frame. Resume only the
// tiles still visible once scrolling settles, without rerendering all cards.
const onscreen = new Set<Preview>()
let settle = 0
function scroll() {
  if (!settle) {
    for (const preview of onscreen) {
      if (!preview.touched) preview.visible(false)
    }
  }
  window.clearTimeout(settle)
  settle = window.setTimeout(() => {
    settle = 0
    for (const preview of onscreen) preview.visible(true)
  }, 140)
}

function leave(preview: Preview) {
  if (onscreen.delete(preview) && !onscreen.size) {
    window.removeEventListener("scroll", scroll)
    window.clearTimeout(settle)
    settle = 0
  }
}
function visibility(preview: Preview, visible: boolean) {
  if (visible) {
    if (!onscreen.size && limitedDevice())
      window.addEventListener("scroll", scroll, { passive: true })
    onscreen.add(preview)
  } else leave(preview)
  preview.visible(visible && (!settle || preview.touched))
}

export function preservePreview(node: Element) {
  const preview = previews.get(node)
  if (preview) preview.touched = true
  if (preview && settle && onscreen.has(preview)) preview.visible(true)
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
    { rootMargin: "320px 0px" },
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
  preload.observe(node)
  return () => {
    const preview = previews.get(node)!
    leave(preview)
    previews.delete(node)
    cold.delete(node)
    preload.unobserve(node)
    viewport.unobserve(node)
  }
}

// Reserve animation slots for visible canvas demos, favoring the one being used.
const effects = new Map<HTMLElement, (blocked: boolean) => void>()
function rebalance() {
  let slots = limitedDevice() ? 2 : 4
  const ordered = [...effects].reverse()
  // A late import must not preempt a demo already under the pointer or in focus.
  const priority = ordered.find(([el]) => el.matches(":hover, :focus-within"))
  if (priority) {
    priority[1](false)
    slots--
  }
  for (const pair of ordered) {
    if (pair !== priority) pair[1](slots-- <= 0)
  }
}

export function watchCanvas(node: HTMLElement, setBlocked: (blocked: boolean) => void) {
  const prioritize = () => {
    effects.delete(node)
    effects.set(node, setBlocked)
    rebalance()
  }
  prioritize()
  node.addEventListener("pointerenter", prioritize)
  node.addEventListener("focusin", prioritize)
  node.addEventListener("pointerdown", prioritize)
  return () => {
    effects.delete(node)
    node.removeEventListener("pointerenter", prioritize)
    node.removeEventListener("focusin", prioritize)
    node.removeEventListener("pointerdown", prioritize)
    rebalance()
  }
}
