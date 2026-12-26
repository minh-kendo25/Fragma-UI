import { useState, useRef } from "react"

const identity = { name: "Mika Ito", role: "Visual designer", photo: "" }
export default function VinylProfile({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo } = { ...identity, ...profile }

  const [n, set] = useState(0)
  const deck = useRef<HTMLButtonElement>(null)
  const drag = useRef({ angle: 0, amount: 0, id: -1 })
  const pick = (delta: number) => set((v) => v + delta)
  const tracks = ["Jazz piano", "35mm film", "Night runs"]
  const index = ((n % 3) + 3) % 3
  function angle(e: React.PointerEvent<HTMLButtonElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    return Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2)
  }
  function end(e: React.PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (e.pointerId !== d.id) return
    d.id = -1
    if (e.type === "pointerup" && Math.abs(d.amount) > 0.12) pick(Math.sign(d.amount))
    deck.current?.style.removeProperty("--scratch")
  }

  return (
    <div className="fg-vinylprofile">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="player" data-track={index}>
          <div className="plinth">
            <button
              type="button"
              className="vinyl"
              ref={deck}
              aria-label="Next interest"
              onPointerDown={(e) => {
                if (e.button !== 0 || drag.current.id !== -1) return
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = { id: e.pointerId, angle: angle(e), amount: 0 }
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (d.id !== e.pointerId) return
                const a = angle(e),
                  diff = a - d.angle
                d.amount += Math.atan2(Math.sin(diff), Math.cos(diff))
                d.angle = a
                e.currentTarget.style.setProperty("--scratch", d.amount + "rad")
              }}
              onPointerUp={end}
              onPointerCancel={end}
              onLostPointerCapture={end}
              onClick={(e) => {
                if (!e.detail || Math.abs(drag.current.amount) <= 0.12) pick(1)
              }}
            >
              <span className="record" key={n}>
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
              </span>
            </button>
            <i key={n} className="arm" />
          </div>
          <div className="info">
            <small>●　SIDE 0{index + 1}</small>
            <strong>{name}</strong>
            {role}
            <div className="meter" key={n} aria-hidden="true">
              {Array.from({ length: 19 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height: 22 + ((i * 43 + index * 11) % 78) + "%",
                    animationDelay: -i * 0.073 + "s",
                  }}
                />
              ))}
            </div>
            <div aria-live="polite">{tracks[index]}</div>
            <div className="controls">
              <button type="button" aria-label="Previous interest" onClick={() => pick(-1)}>
                ←
              </button>
              <button type="button" aria-label="Next side" onClick={() => pick(1)}>
                →
              </button>
            </div>
          </div>
        </div>
      </section>
      <style>{`.fg-vinylprofile{--paper:#ffbcd9;--ink:#141417;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(33deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:VinylProfileSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .scenery i{background:radial-gradient(ellipse at 20% 25%,#fff9df78,transparent 48%),radial-gradient(ellipse at 65% 92%,#b490df4d,transparent 55%);mask-image:none}
& .scenery i:before,& .scenery i:after{content:"";position:absolute;inset:-30% 50% 20% -20%;border-radius:50%;box-shadow:1cqw 1cqw 4cqw #411d4510,inset -1cqw -1cqw 4cqw #fff8e744}
& .scenery i:after{inset:40% -22% -30% 52%}
& *{box-sizing:border-box;min-width:0}
& section{position:relative;width:28em;height:18em;font:540 min(3.33cqw,5.1cqh,32px)/1.22 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em;overflow-wrap:anywhere}
& button,& a{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
& :focus-visible{outline:.16em solid currentColor;outline-offset:.12em;box-shadow:0 0 0 .16em #888}
& small{font:700 .8em/1.2 monospace;letter-spacing:.06em}
& strong{display:block;font-weight:800;line-height:1.02;letter-spacing:-.055em}
& .face{display:block;aspect-ratio:1;overflow:hidden;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}

background:radial-gradient(ellipse at 20% 100%,#8a352b,transparent 65%),#231920;color:#ffe7d6;
& section{display:grid;align-items:center}
& .player{--wax:#ff805e;display:grid;grid-template-columns:15.8em 1fr;align-items:center;gap:1.2em}
& .player[data-track="1"]{--wax:#9ff2ce}
& .player[data-track="2"]{--wax:#f5bbf3}
& .plinth{position:relative;display:grid;place-items:center;height:15.8em;border-radius:1.2em;background:linear-gradient(145deg,#f9dcc2,#cba78b);box-shadow:inset 0 .12em #fff8,0 .28em #a07054,0 1em 1.2em #0006}
& .vinyl{width:13.95em;aspect-ratio:1;border-radius:50%;touch-action:none;cursor:grab;user-select:none;position:relative;background:#0f0f14;box-shadow:0 .45em .75em #1b0b0bb0}
& .vinyl:active{cursor:grabbing}
& .record{position:absolute;inset:.12em;display:grid;place-items:center;border-radius:50%;background:repeating-radial-gradient(#1111 0 2px,#fff2 2px 3px),conic-gradient(from 40deg,#0e0d12,#59454f 12%,#0a0a0d 22%,#242632 40%,#0a0a0e 57%,#666370 67%,#111 77%,#0e0d12);animation:VinylProfileSpin calc(3200ms / var(--fg-rate,1)) cubic-bezier(.22,.47,.3,1);rotate:var(--scratch,0rad);pointer-events:none}
& .vinyl:active .record{animation-play-state:paused}
& .face{width:5.9em;border-radius:50%;border:.65em solid var(--wax);outline:.22em solid black}
& .arm{pointer-events:none;position:absolute;top:1.6em;right:1.5em;transform-origin:50% 0;rotate:17deg;height:6.5em;width:.38em;background:linear-gradient(90deg,#545154,#fff,#46424b);box-shadow:.25em .4em .32em #0006;animation:VinylProfileNeedle calc(940ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}
& .arm:before,& .arm:after{position:absolute;content:"";left:50%;translate:-50% -50%;border-radius:50%;width:1.7em;height:1.7em;background:radial-gradient(#bbb 25%,#25232a 28% 59%,#aaa 60%)}
& .arm:after{top:100%;width:1em;height:2em;border-radius:.18em;background:linear-gradient(#191922 65%,var(--wax) 65%);rotate:12deg}
& .info{font-size:.98em}
& strong{font:italic bold 2.1em/1 Georgia;margin:.32em 0}
& small{color:var(--wax)}
& .meter{display:flex;gap:.17em;height:2.7em;align-items:end;margin:1em 0 .6em}
& .meter i{flex:1;background:var(--wax);border-radius:.22em;transform-origin:bottom;animation:VinylProfileVU calc(590ms / var(--fg-rate,1)) ease-in-out 7 alternate}
& .controls{display:flex;gap:.6em;margin-top:.65em}
& .controls button{font-size:1.32em;width:2.3em;height:2em;border-radius:1em;border:1px solid #fff6;text-align:center}
& .controls button:hover{background:var(--wax);color:#1b1015}

}
@keyframes VinylProfileSpin{from{transform:rotate(-720deg)}}
@keyframes VinylProfileNeedle{0%,100%{transform:rotate(0)}36%{transform:rotate(-26deg)}84%{transform:rotate(4deg)}}
@keyframes VinylProfileVU{from{transform:scaleY(.16)}to{transform:scaleY(1)}}
@keyframes VinylProfileSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-vinylprofile *,.fg-vinylprofile *::before,.fg-vinylprofile *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
