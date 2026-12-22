import { ArrowLeft } from "lucide-react"

export default function LostSignal({ homeHref = "/" }: { homeHref?: string } = {}) {
  return (
    <div className="fg-lostsignal">
      <div className="art">
        <div className="stars" aria-hidden="true">
          {Array.from({ length: 55 }, (_, i) => (
            <i
              key={i}
              style={{
                top: ((i * i * 17) % 97) + "%",
                left: ((i * 63) % 103) + "%",
                opacity: 0.25 + (i % 5) * 0.15,
              }}
            />
          ))}
        </div>
        <div className="scene">
          <span className="label">DEEP SPACE　/　SIGNAL LOST</span>
          <div className="digits" role="img" aria-label="404">
            4
            <div className="planet" aria-hidden="true">
              <i />
            </div>
            4
          </div>
          <strong>Page not found</strong>
          <a href={homeHref}>
            <ArrowLeft />
            Back home
          </a>
        </div>
        <svg className="pilot" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path d="M60 75 Q115 127 101 75T139 31" stroke="#bcc7ff" strokeWidth="2" />
          <g stroke="#161b44" strokeWidth="3" strokeLinejoin="round" fill="#eeefff">
            <rect x="66" y="48" width="20" height="30" rx="6" fill="#97a0e7" />
            <path d="M45 49L27 38 18 48 43 68M72 46L86 28 96 37 79 65M42 72L26 87 36 96 57 81 61 101 77 100 73 72Z" />
            <rect x="39" y="40" width="38" height="39" rx="10" />
            <circle cx="52" cy="31" r="24" />
            <rect x="28" y="20" width="39" height="26" rx="12" fill="#263470" />
            <path d="M34 32Q36 24 48 25" stroke="white" strokeLinecap="round" />
            <path d="M47 62H62" stroke="#ff6947" strokeWidth="5" />
          </g>
        </svg>
      </div>
      <style>{`
.fg-lostsignal{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:radial-gradient(ellipse at 56% 122%,#98438e 0,#392569 32%,#111032 64%,#06061a);color:#f0efff;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}

& .scene{text-align:center;position:relative}
& .stars{position:absolute;inset:0}
& .stars i{position:absolute;width:.13em;height:.13em;background:white;border-radius:50%;box-shadow:0 0 .35em white}
& .stars i:nth-child(6n){height:.3em;width:.3em;animation:lostStar calc(2.8s / var(--rate)) ease-in-out alternate infinite}
& .digits{display:flex;align-items:center;justify-content:center;gap:.13em;font-size:10.2em;font-weight:850;letter-spacing:-.055em;line-height:1.09}
& .planet{position:relative;width:.75em;height:.75em;transform:rotate(-22deg);border-radius:50%;background:linear-gradient(150deg,#ffe385,#ff8b60 32%,#ef4763 47%,#a43170 65%,#40164e);box-shadow:inset .03em .02em .025em #ffddad,0 0 .23em #ff616080}
& .planet i{position:absolute;inset:35% -30%;border-radius:100%;border:.043em solid #ffcb94;clip-path:polygon(0 0,17% 0,19% 50%,81% 50%,83% 0,100% 0,100% 100%,0 100%);box-shadow:0 .02em .035em #ff6a57}
& .pilot{position:absolute;right:.35em;top:.5em;width:4.35em;transform:rotate(22deg);animation:lostPilot calc(6s / var(--rate)) ease-in-out infinite alternate;pointer-events:none}
& .label{font:600 .79em var(--fg-mono, monospace);letter-spacing:.17em;color:#d2c8ff}
& strong{display:block;font-size:1.68em;letter-spacing:-.045em}
& a{margin-top:1.1em;background:#fff4e0;color:#231737;font-weight:650;border-radius:2em;padding:.78em 1.22em}
& a:hover{background:#ffc58e}
}
@keyframes lostPilot{to{transform:translate(-.36em,.9em) rotate(-8deg)}}
@keyframes lostStar{to{opacity:.18;scale:.55}}
@media(prefers-reduced-motion:reduce){.fg-lostsignal *,.fg-lostsignal *::before,.fg-lostsignal *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
