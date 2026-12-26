import { useState } from "react"

const identity = {
  name: "Mika Ito",
  role: "Visual designer",
  photo: "",
  email: "hello@example.com",
}
export default function PocketBio({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo, email } = { ...identity, ...profile }

  const [n, set] = useState(0)
  const items = ["Bio", "Work", "Contact"]

  return (
    <div className="fg-pocketbio">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="wallet">
          <div className="tabs">
            {items.map((x, i) => (
              <button type="button" key={x} aria-pressed={i === n} onClick={() => set(i)}>
                {x}
              </button>
            ))}
          </div>
          <div className="insert" key={n} aria-live="polite">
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
            <div>
              <small>MEMBER　/　0{n + 1}</small>
              <strong>{name}</strong>
              <span>{[role, "Available in July", email][n]}</span>
            </div>
          </div>
          <div className="pouch">
            <small>PERSONAL FILES</small>
            <i>✳</i>
          </div>
        </div>
      </section>
      <style>{`.fg-pocketbio{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ceb4ff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(33deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:PocketBioSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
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

background:radial-gradient(ellipse at top,#50415f,#16131f 75%);
& section{display:grid;place-items:center}
& .wallet{width:24em;background:#6d5489;border-radius:1.25em;position:relative;padding:.7em .8em 0;box-shadow:0 .9em 1.4em #0006,inset 0 .1em #ffeaff55}
& .tabs{display:flex;gap:.35em}
& .tabs button{flex:1;padding:.85em 0 1.25em;text-align:center;border-radius:.88em .88em 0 0;background:#4a385e;color:white;transition:background calc(250ms / var(--fg-rate,1)),transform calc(340ms / var(--fg-rate,1))}
& button[aria-pressed=true]{background:#fbefda;color:#342340;transform:translateY(-.28em)}
& .insert{position:relative;display:grid;grid-template-columns:5.4em 1fr;align-items:center;gap:1em;padding:.45em 1em 3.6em;margin-top:-.7em;height:11.8em;background:#fbefda;color:#302539;border-radius:.7em;animation:PocketBioDraw calc(620ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}
& .face{width:100%;border-radius:50%;border:.18em solid white}
& strong{font-size:1.55em;margin:.18em 0}
& .pouch{position:absolute;inset:auto 0 0;background:linear-gradient(#c1a3f0,#9372cd);color:#352547;height:3.55em;display:flex;align-items:center;justify-content:space-between;padding:0 1.6em;border-radius:.5em .5em 1.25em 1.25em;box-shadow:0 -.3em .7em #22133c30}
& .pouch:before{position:absolute;content:"";inset:.35em;border:1px dashed #503267;border-radius:.3em .3em 1em 1em}
& i{font:1.55em Georgia}

}
@keyframes PocketBioDraw{from{transform:translateY(2em) rotate(-3deg);opacity:0}55%{transform:translateY(-.6em) rotate(1deg)}}
@keyframes PocketBioSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-pocketbio *,.fg-pocketbio *::before,.fg-pocketbio *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
