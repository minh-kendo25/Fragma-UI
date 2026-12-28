import { useState, useRef, useEffect } from "react"

const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  photo: "",
  email: "hello@example.com",
}
export default function LanyardID({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo, email } = { ...identity, ...profile }

  const [back, flip] = useState(false)
  const pivot = useRef<HTMLDivElement>(null),
    strap = useRef<SVGGElement>(null)
  const motion = useRef({ x: -0.45, y: 0, vx: 0, vy: 0, angle: 0, spin: 0, frame: 0 })
  const grab = useRef({ dx: 0, dy: 0, time: 0, unit: 1, moved: false, id: -1 })
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches
  function paint() {
    const el = pivot.current,
      s = motion.current
    if (!el || !strap.current) return
    const { x, y, angle } = s
    el.style.transform = "translate3d(" + x + "em," + y + "em,0) rotate(" + angle + "deg)"
    // Feed the loose length into a bowed ribbon when the clip is lifted.
    const bow = Math.max(0, -y - 0.09 * x * x) * 1.3
    const curve =
      "M14 -5 Q " + (14 + x * 0.42 + bow) + " " + y / 2 + " " + (14 + x) + " " + (4.35 + y)
    for (const path of strap.current.children) path.setAttribute("d", curve)
  }
  function settle() {
    const s = motion.current
    cancelAnimationFrame(s.frame)
    let last = performance.now()
    function tick(now: number) {
      const el = pivot.current
      if (!el) return
      const dt = Math.min(0.032, (now - last) / 1000)
      last = now
      // Pendulum under gravity plus a tension-only spring. Rest length includes preload.
      for (let i = 0; i < 4; i++) {
        const h = dt / 4,
          l = Math.hypot(s.x, s.y + 9.35),
          force = (165 * Math.max(0, l - 8.35)) / l
        s.vx += (-s.x * force - 3.8 * s.vx) * h
        s.vy += (165 - (s.y + 9.35) * force - 6 * s.vy) * h
        s.x += s.vx * h
        s.y += s.vy * h
        s.spin += (-78 * (s.angle + s.x * 4) - 7 * s.spin - s.vx * 18) * h
        s.angle += s.spin * h
      }
      if (
        reduced() ||
        document.hidden ||
        Math.hypot(s.x, s.y, s.vx, s.vy, s.angle, s.spin) < 0.07
      ) {
        Object.assign(s, { x: 0, y: 0, angle: 0, spin: 0, vx: 0, vy: 0 })
        el.style.transform = ""
        for (const path of strap.current!.children) path.setAttribute("d", "M14 -5 V4.35")
        return
      }
      paint()
      s.frame = requestAnimationFrame(tick)
    }
    tick(last)
  }
  useEffect(() => {
    const s = motion.current
    if (!reduced()) {
      s.x = -1.2
      s.vx = 3
      settle()
    }
    return () => cancelAnimationFrame(s.frame)
  }, [])
  function release(e: React.PointerEvent<HTMLButtonElement>) {
    const g = grab.current,
      s = motion.current
    if (g.id !== e.pointerId) return
    g.id = -1
    if (performance.now() - g.time > 85 || e.type !== "pointerup") s.vx = s.vy = 0
    settle()
  }

  return (
    <div className="fg-lanyardid">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={
                "M-50 " +
                (150 + i * 18) +
                " C 125 " +
                (45 - i * 9) +
                " 420 " +
                (520 - i * 15) +
                " 660 " +
                (138 + i * 12)
              }
            />
          ))}
          <path
            className="signal"
            d="M-50 168 C125 36 420 505 660 150 M-50 240 C125 0 420 445 660 198"
          />
        </svg>
      </div>
      <section>
        <div className="wall" aria-hidden="true">
          STUDIO
          <br />
          PASS
        </div>
        <svg className="cord" viewBox="0 0 28 18" aria-hidden="true">
          <g ref={strap} fill="none">
            <path d="M14 -5 V4.35" stroke="#8e2317" strokeWidth="1.65" />
            <path d="M14 -5 V4.35" stroke="var(--a)" strokeWidth="1.5" />
            <path d="M14 -5 V4.35" stroke="#ff9265" strokeWidth="1.36" strokeDasharray=".034 .11" />
            <path d="M14 -5 V4.35" stroke="#ffe7cb" strokeWidth=".1" strokeDasharray=".28 .19" />
          </g>
        </svg>
        <div className="pivot" ref={pivot}>
          <button
            type="button"
            aria-label="Flip ID"
            aria-pressed={back}
            onPointerDown={(e) => {
              if (e.button !== 0 || grab.current.id !== -1) return
              const s = motion.current
              cancelAnimationFrame(s.frame)
              e.currentTarget.setPointerCapture(e.pointerId)
              const unit = e.currentTarget.closest("section")!.getBoundingClientRect().width / 28
              grab.current = {
                dx: e.clientX - s.x * unit,
                dy: e.clientY - s.y * unit,
                time: performance.now(),
                unit,
                moved: false,
                id: e.pointerId,
              }
            }}
            onPointerMove={(e) => {
              const g = grab.current,
                s = motion.current
              if (g.id !== e.pointerId) return
              const x = Math.max(-7, Math.min(7, (e.clientX - g.dx) / g.unit)),
                y = Math.max(-3.4, Math.min(4.4, (e.clientY - g.dy) / g.unit))
              if (!g.moved && Math.hypot(x - s.x, y - s.y) < 0.24) return
              g.moved = true
              const now = performance.now(),
                dt = Math.max(0.012, (now - g.time) / 1000)
              const velocity = (d: number) => Math.max(-17, Math.min(17, d / dt))
              s.vx = velocity(x - s.x)
              s.vy = velocity(y - s.y)
              s.x = x
              s.y = y
              g.time = now
              s.angle = -x * 2.1
              s.spin = 0
              paint()
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onKeyDown={(e) => {
              if (!e.key.startsWith("Arrow") || grab.current.id !== -1) return
              e.preventDefault()
              const s = motion.current
              s.x = e.key === "ArrowLeft" ? -4 : e.key === "ArrowRight" ? 4 : 0
              s.y = e.key === "ArrowDown" ? 2.5 : e.key === "ArrowUp" ? -2 : 0
              settle()
            }}
            onClick={(e) => {
              if (!e.detail || !grab.current.moved) flip(!back)
            }}
          >
            <span className="clip" />
            <span className="rotor">
              <span className="card" aria-hidden={back}>
                <span className="face">
                  {photo ? (
                    <img alt="" src={photo} />
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="#ffc391" />
                      <circle cx="70" cy="30" r="23" fill="#fff0bf" />
                      <path fill="#242032" d="M13 85Q25 63 22 37C19 3 77 -4 78 34L87 86Z" />
                      <path fill="#cb583a" d="M0 100Q6 73 42 71L58 71Q94 75 100 100" />
                      <path fill="#f59974" d="M41 57V76Q52 89 59 76V56" />
                      <path fill="#ffb38c" d="M31 40Q49 35 58 23L71 37Q74 67 54 68Q33 68 31 40" />
                      <g fill="#242032">
                        <circle cx="43" cy="44" r="2" />
                        <circle cx="62" cy="44" r="2" />
                      </g>
                      <path d="M49 56Q54 59 59 54" stroke="#782f29" strokeWidth="2" fill="none" />
                      <circle fill="#ffeb94" cx="29" cy="54" r="4" />
                    </svg>
                  )}
                </span>
                <strong>{name}</strong>
                <span>{role}</span>
                <small>✳ &nbsp; CREW / 026</small>
              </span>
              <span className="card reverse" aria-hidden={!back}>
                <small>STUDIO / 01</small>
                <b>{email}</b>
                <i />
              </span>
            </span>
          </button>
        </div>
      </section>
      <style>{`.fg-lanyardid{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#ff845c44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#ff845c36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#ff845c;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:LanyardIDPulse calc(6s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{position:relative;width:28em;height:18em;font:540 min(3.33cqw,5.1cqh,32px)/1.22 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em;overflow-wrap:anywhere}
& button,& a{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
& :focus-visible{outline:.16em solid currentColor;outline-offset:.12em;box-shadow:0 0 0 .16em #888}
& small{font:700 .8em/1.2 monospace;letter-spacing:.06em}
& strong{display:block;font-weight:800;line-height:1.02;letter-spacing:-.055em}
& .face{display:block;aspect-ratio:1;overflow:hidden;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}

background:repeating-linear-gradient(45deg,#171719 0 2px,#202023 2px 4px);
& .wall{position:absolute;inset:0;display:grid;place-items:center;font:1000 6.25em/.79 Arial;letter-spacing:-.08em;color:var(--a);text-align:center;transform:skewY(-9deg)}
& .cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
& .pivot{position:absolute;top:4.35em;left:8.7em;width:10.6em;transform-origin:50% 0}
& button{display:block;width:100%;user-select:none;touch-action:none;cursor:grab;border-radius:.8em}
& button:active{cursor:grabbing}
& .clip{position:absolute;top:-.65em;left:4.48em;width:1.64em;height:1.2em;background:linear-gradient(#888,#fff 32%,#999 50%,#ddd);border-radius:.2em;z-index:1}
& .card{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;text-align:center;padding:.35em;height:12.7em;border:.25em solid #bababa;border-radius:.8em;background:linear-gradient(135deg,#fff,#dedbd5);box-shadow:.6em .75em 1em #0006;color:#171719}
& .face{width:5.4em;border-radius:.3em}
& strong{font-size:1.45em}
& .card>span:not(.face){font-size:.9em}
& .card b{max-width:100%}
& i{width:80%;height:2em;background:repeating-linear-gradient(90deg,#000 0 2px,transparent 2px 5px,#111 5px 9px)}

& button{perspective:50em}
& .rotor{display:grid;transform-style:preserve-3d;transition:transform calc(520ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.33,.04,.22,1))}
& .rotor>.card{grid-area:1/1;backface-visibility:hidden;pointer-events:none}
& .reverse{transform:rotateY(180deg)}
& button[aria-pressed=true] .rotor{transform:rotateY(-180deg)}
}
@keyframes LanyardIDPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-lanyardid *,.fg-lanyardid *::before,.fg-lanyardid *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
