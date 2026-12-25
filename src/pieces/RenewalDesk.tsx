import { useState } from "react"
export default function RenewalDesk() {
  const records = ["Olive · $79/mo", "Fern · $29/mo", "Glow · $99/mo"]
  const [strike, stamp] = useState(0)
  const [index, next] = useState(0)
  const [answers, set] = useState<string[]>([])
  return (
    <div className="fg-renewaldesk">
      <section>
        <header>
          <strong>Renewals</strong>
          <small>
            {index + 1} / {records.length}
          </small>
        </header>
        <div
          key={index + "-" + strike}
          className="ticket"
          data-strike={strike > 0}
          aria-live="polite"
        >
          <small>{records[index].split(" · ")[0]}</small>
          <strong>{records[index].split(" · ")[1]}</strong>
          <div className="stub">
            <span className="seal" data-decision={answers[index]}>
              {answers[index] || "Pending"}
            </span>
            {strike > 0 && (
              <span className="press" aria-hidden="true">
                <i className="platen" /><i className="socket" /><i className="grip" />
              </span>
            )}
          </div>
        </div>
        <div className="row">
          {["Extend", "End"].map((x) => (
            <button
              type="button"
              aria-pressed={answers[index] === x}
              key={x}
              onClick={() => {
                const a = answers.slice()
                a[index] = x
                set(a)
                stamp((v) => v + 1)
              }}
            >
              {x}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              stamp(0)
              next((index + 1) % records.length)
            }}
          >
            Next →
          </button>
        </div>
      </section>
      <style>{`.fg-renewaldesk{width:100%;height:100%;container-type:size;isolation:isolate;display:grid;place-items:center;overflow:hidden;position:relative;color:#401a4f;background:#ffe1ec;--accent:var(--fg-accent,#62248e);--tile:#fff6fa;--ink:#ffffff;
& *{box-sizing:border-box}
& section{font:540 min(3.93cqw,5.85cqh,29px)/1.3 var(--fg-sans,system-ui,sans-serif);width:22em;max-height:16em;overflow:visible;padding:.35em;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
& header,& .row{display:flex;align-items:center;justify-content:space-between;gap:.45em}
& header{margin-bottom:.7em}
& strong{font-size:1.44em;line-height:1.12;letter-spacing:-.05em;}
& small{font-size:.79em;letter-spacing:.025em;font-weight:650}
& button{font:inherit;color:inherit;background:var(--tile);border:0;padding:.48em .68em;min-height:2.12em;min-width:0;border-radius:1.4em;}
& button{cursor:pointer;font-weight:650;transition:transform calc(140ms / var(--fg-rate,1)),background-color calc(200ms / var(--fg-rate,1))}
& button:hover{transform:translateY(-.09em);box-shadow:inset 0 0 0 1px currentColor}
& button:active{transform:scale(.95)}
& button:disabled{opacity:.5;cursor:default}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
& .on,& button[aria-pressed=true]{background:var(--accent);color:var(--ink)}
& .row button{flex:1;padding-inline:.3em}
& .ticket{--impact:calc(740ms / var(--fg-rate,1));display:grid;grid-template-columns:minmax(0,1fr) 34%;align-items:center;row-gap:.28em;padding:1.4em 0;position:relative;margin-bottom:.85em;border-radius:1.2em;color:white;background:linear-gradient(115deg,#471962,#7a33a1);box-shadow:0 .3em .8em #0002;}
& .ticket small{padding-left:1.1em;font-weight:700;letter-spacing:.08em}
& .ticket strong{grid-area:2/1;padding-left:.47em;font-size:1.8em;font-family:inherit;font-weight:500}
& .stub{position:absolute;inset:0 0 0 66%;display:grid;place-items:center}
& .stub:before{content:"";position:absolute;inset:0 auto 0 0;border-left:1px dashed #fff9}
& .seal{display:grid;place-items:center;position:relative;width:7.35em;height:2.72em;font:750 .8em/1 var(--fg-sans,system-ui,sans-serif);color:#f9eaff;border:.12em dashed;border-radius:.42em}
& .seal[data-decision]{font-weight:900;letter-spacing:.045em;text-transform:uppercase;color:#92ffda;border:.16em solid}
& .seal[data-decision]:before{position:absolute;content:"";inset:.13em;border:1px solid;border-radius:.15em;opacity:.62}
& .seal[data-decision="End"]{color:#ffc4bd}
& .press{position:absolute;inset:0;margin:auto;width:6em;height:2.35em;pointer-events:none;opacity:0;transform-origin:center;animation:RenewalDeskPress var(--impact) both}
& .press i{position:absolute;display:block;left:50%;translate:-50% 0}
& .platen{width:100%;height:100%;top:0;background:#201b1e;border-radius:.43em;box-shadow:0 .11em .19em #1b090963}
& .platen:before,& .platen:after{content:"";position:absolute;inset:0;border-radius:inherit}
& .platen:before{transform:translateY(-.23em);background:linear-gradient(90deg,#573111,#f3b35c 5%,#ffe7aa 9%,#a45d1d 21%,#f7c77d 72%,#784311 95%,#bd8345)}
& .platen:after{transform:translateY(-.52em);background:radial-gradient(ellipse at 55% 61%,#0f0c11 12%,transparent 58%),linear-gradient(157deg,#616267,#28282d 45%,#121215);box-shadow:inset 0 .09em .07em #ffffff80,inset .09em 0 .1em #ffffff40,inset -.12em -.14em .15em #0008,0 .23em #121116}
& .socket{width:2.56em;height:1.04em;bottom:1.22em;border-radius:50%;background:radial-gradient(ellipse,#784415 49%,#ffdf9e 55%,#95591f 69%);box-shadow:0 .16em #744017,.13em .26em .25em #0009}
& .grip{bottom:1.67em;width:2.18em;height:2.18em;border-radius:50% 50% 43% 43% / 0 0 16% 16%;background:linear-gradient(90deg,#33110b,#873021 12%,#cf6343 26%,#992e1e 47%,#4b150e 82%,#842c18);clip-path:polygon(0 0,100% 0,87% 30%,79% 60%,84% 80%,100% 96%,100% 100%,0 100%,0 96%,16% 80%,21% 60%,13% 30%)}
& .press:after{content:"";position:absolute;bottom:2.97em;width:3.04em;height:2.46em;left:50%;translate:-50% 0;border-radius:49% 49% 46% 46%;background:radial-gradient(ellipse at 30% 18%,#fff4dd 0%,#ffcc9c99 5%,transparent 15%),radial-gradient(ellipse at 36% 27%,#f88b5d 0%,#c44022 33%,#811908 53%,#3b100b 74%,#6b2117 90%);box-shadow:inset 0 .09em .11em #ffdb9c99,inset .05em -.1em .08em #521308,.04em .16em .1em #3c0e09a6}
& .stub:after{content:"";position:absolute;inset:0;margin:auto;width:6em;height:2.35em;pointer-events:none;background:radial-gradient(closest-side,#25141399,transparent);opacity:0}
& .ticket[data-strike=true] .stub:after{animation:RenewalDeskShadow var(--impact) both}
& .ticket[data-strike=true]{animation:RenewalDeskImpact var(--impact) linear}
& .ticket[data-strike=true] .seal{animation:RenewalDeskInk var(--impact) linear}
}
@keyframes RenewalDeskPress{
0%{opacity:0;transform:perspective(20em) translateY(-3em) rotateX(-24deg) scale(1.2)}
20%{opacity:1;transform:perspective(20em) translateY(-1.65em) rotateX(-13deg) scale(1.1);animation-timing-function:cubic-bezier(.52,.02,.91,.46)}
40%,53%{opacity:1;transform:perspective(20em) translateY(0) rotateX(0) scale(1)}
68%{opacity:1;transform:perspective(20em) translateY(-1.25em) rotateX(-12deg) scale(1.06)}
100%{opacity:0;transform:perspective(20em) translateY(-4em) rotateX(-24deg) scale(1.2)}}
@keyframes RenewalDeskShadow{0%,100%{opacity:0;transform:scale(1.8)}35%,56%{opacity:.48;transform:scale(1.2)}}
@keyframes RenewalDeskInk{0%,41%{opacity:0}42%{opacity:1}}
@keyframes RenewalDeskImpact{0%,39%,68%{translate:0 0}42%{translate:0 .15em}49%{translate:0 -.06em}56%{translate:0 .025em}}
@media(prefers-reduced-motion:reduce){.fg-renewaldesk *,.fg-renewaldesk *::before,.fg-renewaldesk *::after{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
