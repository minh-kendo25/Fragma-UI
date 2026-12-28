import * as FrReact from "react"
export function FrFrame({
  effect,
  scroll,
  follow,
  children,
}: {
  effect: string
  scroll: boolean
  follow: boolean
  children: FrReact.ReactNode
}) {
  const ref = FrReact.useRef<HTMLDivElement>(null)
  FrReact.useEffect(() => {
    const node = ref.current
    if (!node || !scroll) return
    if (!("IntersectionObserver" in window)) {
      node.classList.add("fr-in")
      return
    }
    const observer = new IntersectionObserver(([entry]) =>
      node.classList.toggle("fr-in", entry.isIntersecting),
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [scroll])
  return (
    <div
      ref={ref}
      className={"fr-frame " + effect}
      tabIndex={follow ? 0 : undefined}
      onPointerMove={
        follow
          ? (e) => {
              const el = e.currentTarget,
                box = el.getBoundingClientRect()
              el.style.setProperty("--fx", String((2 * (e.clientX - box.left)) / box.width - 1))
              el.style.setProperty("--fy", String((2 * (e.clientY - box.top)) / box.height - 1))
            }
          : undefined
      }
      onPointerLeave={
        follow
          ? (e) => {
              e.currentTarget.style.removeProperty("--fx")
              e.currentTarget.style.removeProperty("--fy")
            }
          : undefined
      }
    >
      <div className="fr-actor">{children}</div>
    </div>
  )
}
