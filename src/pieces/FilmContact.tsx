import { useState } from "react"
export default function FilmContact() {
  const [n, set] = useState(0)
  const projects = ["Forma", "Tidal", "Index"]
  return (
    <div className="fg-filmcontact">
      <div className="scenery" aria-hidden="true">
        <i />
      </div>
      <section>
        <div className="row">
          <div>
            <small>35 MM / 0{n + 1}</small>
            <strong>{projects[n]}</strong>
          </div>
          <div className="fx" key={n}>
            <span className="art" data-art={n}>
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
        <div className="film">
          {projects.map((p, i) => (
            <button
              type="button"
              aria-label={p}
              key={p}
              onClick={() => set(i)}
              aria-pressed={i === n}
            >
              <span className="art" data-art={i}>
                <i />
                <i />
                <i />
              </span>
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-filmcontact{--paper:#482922;--ink:#fff1d7;--a:var(--fg-accent,#ffda43);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(ellipse at 8% 2%,#ffdb9b48,transparent 50%),radial-gradient(ellipse at 94% 96%,#4c305526,transparent 52%)}
& .scenery i{display:block;position:absolute;inset:-20%;background:repeating-linear-gradient(144deg,transparent 0 5cqw,#503a4214 6cqw 9cqw,#fff6dc29 10cqw 12cqw);mask-image:linear-gradient(95deg,#000,transparent 57%,#0008);animation:FilmContactSun calc(11s / var(--fg-rate,1)) ease-in-out infinite alternate}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:FilmContactReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .art{display:block;position:relative;overflow:hidden;background:#f95132;isolation:isolate}
& .art i{position:absolute;inset:10% 22%;background:repeating-radial-gradient(ellipse at center,#28192c 0 7%,#ffd19c 8% 13%);border-radius:50%;rotate:-31deg}
& .art i+i{translate:32% 18%;mix-blend-mode:difference}
& .art i:last-child{translate:-32% -18%}
& .art[data-art="1"]{background:#1425ac}
& .art[data-art="1"] i{background:linear-gradient(155deg,#fafaff,#65e0ff 32%,#170795 60%,#f16bca 90%);border-radius:70% 30%;mix-blend-mode:normal}
& .art[data-art="2"]{background:#ededc6}
& .art[data-art="2"] i{background:repeating-linear-gradient(90deg,#113d2c 0 6%,#bef93d 6% 10%);border-radius:0;rotate:33deg;mix-blend-mode:multiply}
& .row .art{width:14em;height:10em;border:.4em solid white}
& .film{display:flex;gap:.6em;background:#110e0b;border-block:.45em dashed #fde6bb;padding:.5em}
& button{flex:1;filter:grayscale(1)}
& button[aria-pressed=true]{filter:none;outline:2px solid var(--a)}
& button .art{height:3.2em}
& .art[data-art="0"]{background:linear-gradient(#e34628,#ff9645);& i{background:linear-gradient(120deg,#ffe99d,#ffcf36);border-radius:50%;inset:10% 25%}
& i+i{background:#35304a;clip-path:polygon(0 65%,45% 15%,100% 83%,100% 100%,0 100%);inset:0;rotate:0deg;border-radius:0;mix-blend-mode:normal}
& i:last-child{background:#130e26;translate:0 35%}}
}
@keyframes FilmContactReveal{from{filter:brightness(3) grayscale(1);opacity:.2;transform:rotate(5deg)}}
@keyframes FilmContactSun{to{transform:translate3d(6%,7%,0)}}
@media(prefers-reduced-motion:reduce){.fg-filmcontact *, .fg-filmcontact *::before, .fg-filmcontact *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
