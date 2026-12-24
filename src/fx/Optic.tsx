import * as Optics from "react"

// Signed distance to a rounded rectangle. The displacement vector follows the
// inward normal of its bevel, reaching zero on the flat part of the pane.
const lensMaps = new Map<string, string>()
function lensMap(w: number, h: number, r: number) {
  const key = [w, h, r].join("/")
  const cached = lensMaps.get(key)
  if (cached) return cached
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!
  const image = ctx.createImageData(w, h)
  const bevel = Math.min(15, r * 0.72, w / 3, h / 3)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = x + 0.5 - w / 2,
        v = y + 0.5 - h / 2
      const a = Math.max(0, Math.abs(u) - w / 2 + r),
        b = Math.max(0, Math.abs(v) - h / 2 + r)
      const d = Math.sqrt(a * a + b * b)
      const f = Math.max(0, Math.min(1, (r - d) / bevel))
      const gain = (124 * Math.pow(1 - f, 2)) / Math.max(0.01, d)
      const i = 4 * (y * w + x)
      image.data[i] = 128 - Math.sign(u) * a * gain
      image.data[i + 1] = 128 - Math.sign(v) * b * gain
      image.data[i + 3] = 255
    }
  ctx.putImageData(image, 0, 0)
  const url = canvas.toDataURL()
  // Reuse identical glass controls and recently scrolled previews.
  if (lensMaps.size >= 12) lensMaps.delete(lensMaps.keys().next().value!)
  lensMaps.set(key, url)
  return url
}

// Place inside a positioned parent with isolation:isolate and a pixel radius.
export function Optic({
  tint = "#ffffff29",
  liquid = false,
  blur = 3,
  power = 32,
}: {
  tint?: string
  liquid?: boolean
  blur?: number
  power?: number
}) {
  const id = "optic" + Optics.useId().replace(/[^a-z0-9]/gi, "")
  const ref = Optics.useRef<HTMLSpanElement>(null)
  const ripple = Optics.useRef<HTMLSpanElement>(null)
  const [map, update] = Optics.useState("")

  Optics.useEffect(() => {
    const node = ref.current!,
      host = node.parentElement!
    let lastSize = ""
    let timer = 0,
      visible = false
    function resize() {
      window.clearTimeout(timer)
      if (!visible) return
      timer = window.setTimeout(() => {
        const w = node.offsetWidth,
          h = node.offsetHeight
        if (w < 4 || h < 4 || w * h > 400000) return
        const r = Math.min(
          w / 2,
          h / 2,
          parseFloat(getComputedStyle(host).borderTopLeftRadius) || 20,
        )
        const size = [w, h, r].join("/")
        if (size === lastSize) return
        lastSize = size
        update(lensMap(w, h, r))
      }, 65)
    }
    const view = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      resize()
    })
    const measure = new ResizeObserver(resize)
    view.observe(node)
    measure.observe(node)
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    function shine(e: PointerEvent) {
      if (reduce.matches) return
      const bounds = host.getBoundingClientRect()
      node.style.setProperty("--glint", (100 * (e.clientX - bounds.left)) / bounds.width + "%")
    }
    // One short caustic per activation, clipped to the optical surface.
    let wave: Animation | undefined
    function refract(e: MouseEvent) {
      const light = ripple.current
      if (!light || reduce.matches || !light.animate) return
      if (!(e.target instanceof Element) || !e.target.closest("button,input")) return
      const rect = host.getBoundingClientRect()
      const target = e.target.getBoundingClientRect()
      const x = e.detail ? e.clientX : target.left + target.width / 2
      const y = e.detail ? e.clientY : target.top + target.height / 2
      wave?.cancel()
      light.style.left = ((x - rect.left) / rect.width) * 100 + "%"
      light.style.top = ((y - rect.top) / rect.height) * 100 + "%"
      const rate = Number(getComputedStyle(host).getPropertyValue("--fg-rate")) || 1
      wave = light.animate(
        [
          { transform: "translate(-50%,-50%) scale(.08)", opacity: 0.84 },
          { transform: "translate(-50%,-50%) scale(1.25)", opacity: 0 },
        ],
        { duration: 530 / rate, easing: "cubic-bezier(.16,.67,.32,1)" },
      )
    }
    if (liquid) host.addEventListener("click", refract)
    host.addEventListener("pointermove", shine)
    return () => {
      wave?.cancel()
      host.removeEventListener("click", refract)
      host.removeEventListener("pointermove", shine)
      window.clearTimeout(timer)
      measure.disconnect()
      view.disconnect()
    }
  }, [liquid])
  const base = "blur(" + blur + "px) saturate(155%)"
  const bend = map && power && typeof window !== "undefined" && "chrome" in window
  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        borderRadius: "inherit",
        zIndex: -1,
        background:
          "radial-gradient(ellipse 48% 50% at var(--glint,28%) -15%,#ffffff8a,transparent),linear-gradient(152deg,#ffffff35,transparent 44%,#ffffff0c)," +
          tint,
        boxShadow:
          "inset 1px 1.3px 1px #fffffff0,inset -1px -1px 1px #ffffffa6,inset 2px -2px 3px #fff5,inset -3px 3px 6px #fff2,0 2px 4px #1323481c,0 12px 23px -6px #101d4142",
        WebkitBackdropFilter: base,
        backdropFilter: bend ? base + " url(#" + id + ")" : base,
      }}
    >
      {liquid && (
        <span
          style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "inherit" }}
        >
          <span
            ref={ripple}
            style={{
              position: "absolute",
              opacity: 0,
              width: "145%",
              aspectRatio: "1",
              background:
                "radial-gradient(closest-side, #ffffff20 20%,transparent 54%,#e2ffff77 66%,#ffffff12 69%,transparent 79%)",
            }}
          />
        </span>
      )}
      {map && (
        <svg style={{ position: "absolute", width: 0, height: 0 }}>
          <defs>
            <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feImage
                href={map}
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                result="map"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={power}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}
    </span>
  )
}
