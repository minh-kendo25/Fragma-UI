import { useState } from "react"

const identity = { name: "Mika Ito", role: "Visual designer", photo: "" }
export default function PassportProfile({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo } = { ...identity, ...profile }

  const [n, set] = useState(0)
  const cities = ["HANOI", "TOKYO", "SEOUL"]

  return (
    <div className="fg-passportprofile">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="book">
          <div className="bio">
            <small>旅券 · PASSPORT</small>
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
            {role}
          </div>
          <button type="button" aria-label="Turn page and stamp" onClick={() => set(n + 1)}>
            <small>ENTRY / 0{(n % 3) + 1}</small>
            <span className="ink" key={n} aria-live="polite">
              <b>✈</b>
              {cities[n % 3]}
              <small>— 202{(n % 3) + 3} —</small>
            </span>
            {n > 0 && <span key={"stamp" + n} className="stamp" aria-hidden="true" />}
            <span className="action">Stamp ↗</span>
          </button>
          {n > 0 && (
            <div className="leaf" aria-hidden="true" key={n}>
              <div>
                {cities[(n - 1) % 3]}
                <br />✈
              </div>
              <div>
                旅券
                <br />✳
              </div>
            </div>
          )}
        </div>
      </section>
      <style>{`.fg-passportprofile{--paper:#fff1d7;--ink:#141417;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:PassportProfileSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{position:relative;width:28em;height:18em;font:540 min(3.33cqw,5.1cqh,32px)/1.22 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em;overflow-wrap:anywhere}
& button,& a{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
& :focus-visible{outline:.16em solid currentColor;outline-offset:.12em;box-shadow:0 0 0 .16em #888}
& small{font:700 .8em/1.2 monospace;letter-spacing:.06em}
& strong{display:block;font-weight:800;line-height:1.02;letter-spacing:-.055em}
& .face{display:block;aspect-ratio:1;overflow:hidden;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}

background:#213c33;color:#261f18;
& section{display:grid;place-items:center}
& .book{display:grid;grid-template-columns:1fr 1fr;width:27em;height:15em;position:relative;perspective:42em;border-radius:1em;background:linear-gradient(90deg,#fff2d7 41%,#e6cf9e 49.5%,#ba9e71 50%,#f9e7c4 53%,#fff3de 63%);box-shadow:0 .26em #c4a97e,0 .45em #e8d7b6,0 .8em 1.6em #0006}
& .bio,& button{display:flex;flex-direction:column;justify-content:space-evenly;padding:.6em 1.35em}
& .face{width:6.5em;border-radius:.35em;filter:sepia(.4)}
& strong{font-size:1.35em}
& button{align-items:center;position:relative;background:repeating-radial-gradient(ellipse at center,#765f300a 0 1px,transparent 1px 5px);border-radius:0 1em 1em 0}
& .ink{display:grid;justify-items:center;align-content:center;gap:.2em;width:6.8em;aspect-ratio:1;border:.24em double;border-radius:50%;rotate:-14deg;color:#ab321c;font:900 1.29em/1 monospace;animation:PassportProfileSeal calc(340ms / var(--fg-rate,1)) calc(575ms / var(--fg-rate,1)) ease-out backwards}
& .ink small{font-size:.68em}
& .action{font-weight:750}
& button:hover .action{color:#ab321c}
& .leaf{visibility:hidden;position:absolute;inset:0 0 0 50%;transform-origin:left;transform-style:preserve-3d;pointer-events:none;animation:PassportProfilePage calc(740ms / var(--fg-rate,1)) cubic-bezier(.32,.02,.14,1) both}
& .leaf div{position:absolute;inset:0;display:grid;place-content:center;text-align:center;backface-visibility:hidden;border-radius:0 1em 1em 0;background:linear-gradient(90deg,#ddc79e,#fff3de 30%,#e9d5af);color:#ac5037;font:bold 1.25em monospace;box-shadow:.18em .4em .9em #513b2633}
& .stamp{position:absolute;top:50%;left:50%;translate:-50% -50%;width:9em;aspect-ratio:1;border-radius:50%;pointer-events:none;opacity:0;background:radial-gradient(circle at 45% 38%,#fff1cc,#ac5b31 39%,#582116 70%);border:.32em solid #3e1d19;box-shadow:0 .34em #160e0c,0 .75em 1em #38150866;animation:PassportProfilePress calc(510ms / var(--fg-rate,1)) calc(456ms / var(--fg-rate,1)) ease-in both}
& .stamp:before{content:"";position:absolute;inset:26%;background:radial-gradient(circle at 36% 23%,#fff5db,#9b4727 26%,#4f1a10 67%,#38160c);border-radius:50%;box-shadow:0 .75em 1em #3b130eb3}
& .leaf div+div{transform:rotateY(180deg);color:#957958;border-radius:1em 0 0 1em}
& button:after{content:"";position:absolute;bottom:0;right:0;width:2em;height:2em;background:linear-gradient(135deg,#0001 48%,#dbc398 50%,#213c33 65%);border-radius:.45em}

}
@keyframes PassportProfilePress{0%{opacity:0;transform:translateY(-50%) scale(1.8)}22%{opacity:1}47%{opacity:1;transform:scale(1)}63%{opacity:1;transform:translateY(-4%) scale(1.06)}100%{opacity:0;transform:translateY(-70%) scale(1.3)}}@keyframes PassportProfilePage{0%{visibility:visible;transform:rotateY(0)}50%{transform:rotateY(-106deg) skewY(4deg)}88%{visibility:visible;opacity:1}100%{transform:rotateY(-180deg);opacity:0;visibility:hidden}}
@keyframes PassportProfileSeal{0%{opacity:0;transform:scale(2.2) rotate(15deg)}40%{opacity:1;transform:scale(.9)}65%{transform:scale(1.07)}}
@keyframes PassportProfileSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-passportprofile *,.fg-passportprofile *::before,.fg-passportprofile *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
