import { useState } from "react"
const identity = { name: "Mika Ito", role: "Visual designer", photo: "" }
export default function BentoProfile({ profile }: { profile?: Record<string, string> } = {}) {
  const { name, role, photo } = { ...identity, ...profile }
  const [n, set] = useState(0)

  return (
    <div className="fg-bentoprofile">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          {[0, 1].map((side) => (
            <g key={side} transform={side ? "translate(600 400) rotate(180)" : undefined}>
              {Array.from({ length: 7 }, (_, i) => (
                <path
                  key={i}
                  transform={"translate(" + -16 * i + " " + 16 * i + ")"}
                  d="M-30 123H66L128 61H302L364 -1M-20 231L70 321H169L218 370H240a4 4 0 1 1 0 1"
                />
              ))}
              <path
                className="signal"
                d="M-30 123H66L128 61H302L364 -1 M-20 231L70 321H169L218 370H240"
              />
            </g>
          ))}
        </svg>
      </div>
      <section>
        <div className="bio">
          <small>✳ &nbsp; TOKYO / JP</small>
          <strong>
            Hello,
            <br />
            I’m {name}.
          </strong>
          <div className="fx" key={n}>
            {[role, "Open from May · UTC+9", "Forma / Identity"][n]}
          </div>
        </div>
        <button type="button" aria-label="Bio" onClick={() => set(0)}>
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
        </button>
        <button type="button" className="open" onClick={() => set(1)}>
          ● Available ↗
        </button>
        <button type="button" aria-label="Selected project" onClick={() => set(2)}>
          <span className="art" data-art={n}>
            <i />
            <i />
            <i />
          </span>
        </button>
      </section>
      <style>{`.fg-bentoprofile{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#bd95ff44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#bd95ff36}
& .scenery svg{width:100%;height:100%;transform:scaleY(1)}
& .signal{stroke:#bd95ff;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:BentoProfilePulse calc(6s / var(--fg-rate,1)) linear infinite}
& .scenery{color:#69efda40;background:radial-gradient(ellipse at 0 80%,#077d853b,transparent 60%),radial-gradient(ellipse at 97% 8%,#204edf38,transparent 55%)}
& .scenery .signal{stroke:#70edfa}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .fx{animation:BentoProfileReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .face{display:block;overflow:hidden;width:6em;aspect-ratio:1;border-radius:50%;flex:none}
& .face>*{display:block;width:100%;height:100%;object-fit:cover}
& .art{display:block;position:relative;overflow:hidden;background:#f95132;isolation:isolate}
& .art i{position:absolute;inset:10% 22%;background:repeating-radial-gradient(ellipse at center,#28192c 0 7%,#ffd19c 8% 13%);border-radius:50%;rotate:-31deg}
& .art i+i{translate:32% 18%;mix-blend-mode:difference}
& .art i:last-child{translate:-32% -18%}
& .art[data-art="1"]{background:#1425ac}
& .art[data-art="1"] i{background:linear-gradient(155deg,#fafaff,#65e0ff 32%,#170795 60%,#f16bca 90%);border-radius:70% 30%;mix-blend-mode:normal}
& .art[data-art="2"]{background:#ededc6}
& .art[data-art="2"] i{background:repeating-linear-gradient(90deg,#113d2c 0 6%,#bef93d 6% 10%);border-radius:0;rotate:33deg;mix-blend-mode:multiply}
& section{border:.4em solid var(--a);background:var(--a);border-radius:1.6em;padding:.1em;gap:.35em;grid-template-columns:1.7fr 1fr;grid-template-rows:7em 3em 6em}
& .bio,& button{background:#19191b;border-radius:1em;overflow:hidden}
& .bio{grid-row:1/4;display:flex;flex-direction:column;justify-content:space-between;padding:1em}
& strong{font-size:2.85em}
& .face,& .art{width:100%;height:100%;border-radius:0}
& .face svg{background:#ffc391}
& .open{text-align:center}
& .fx{color:#ffc9a2}
& .art[data-art="0"]{background:linear-gradient(#e34628,#ff9645);& i{background:linear-gradient(120deg,#ffe99d,#ffcf36);border-radius:50%;inset:10% 25%}
& i+i{background:#35304a;clip-path:polygon(0 65%,45% 15%,100% 83%,100% 100%,0 100%);inset:0;rotate:0deg;border-radius:0;mix-blend-mode:normal}
& i:last-child{background:#130e26;translate:0 35%}}
& button{animation:BentoProfileTiles calc(540ms / var(--fg-rate,1)) ease-out backwards}
& button.open{animation-delay:70ms}
& button:last-child{animation-delay:140ms}
& .bio strong{font-size:2.45em}
& .bio{overflow-wrap:anywhere}
}
@keyframes BentoProfileTiles{from{transform:translateX(18%) scale(.87);opacity:0}70%{transform:translateX(-2%) scale(1.02)}}
@keyframes BentoProfileReveal{from{opacity:.1;transform:translateY(.8em) rotate(-4deg)}70%{transform:translateY(-.1em)}}
@keyframes BentoProfilePulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-bentoprofile *, .fg-bentoprofile *::before, .fg-bentoprofile *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
