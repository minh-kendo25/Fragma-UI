import { useState } from "react"

export default function SavingsPots() {
  const [n, set] = useState(0)
  const goals = [
    ["Travel", 1460, 2000],
    ["Home", 2100, 5000],
    ["Study", 960, 1000],
  ] as const
  const [name, amount, target] = goals[n]
  const percent = Math.round((amount / target) * 100)
  return (
    <div className="fg-savingspots">
      <section aria-label="Savings goals" data-scene={n}>
        <svg
          key={name}
          aria-hidden="true"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <g className="sky">
            <circle
              cx="446"
              cy="125"
              r="107"
              fill="none"
              stroke="#ffffff65"
              strokeDasharray="2 6"
              strokeWidth="2"
            />
            <circle cx="446" cy="125" r="83" fill="#fff1ad" />
            {n === 2 && <circle cx="414" cy="96" r="84" fill="#454477" />}
            {Array.from({ length: 21 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 83) % 600}
                cy={(i * 43) % 166}
                r={i % 3 === 0 ? 2 : 1}
                fill="white"
                opacity=".7"
              />
            ))}
          </g>
          <g className="far">
            <path
              d="M0 211L124 179 210 205 322 151 359 161 424 121 523 180 610 94V410H0"
              fill="var(--far)"
            />
            {n === 0 ? (
              <>
                <path
                  fill="#315581"
                  d="M120 262L275 185 312 189 405 90 450 141 473 133 610 227V401H120"
                />
                <path
                  fill="#fff2dc"
                  d="M275 185L312 189 405 90 450 141 473 133 530 173 477 156 507 179 434 157 406 114 396 166 381 151 328 193 361 156 317 204Z"
                />
                <path
                  fill="#6788ae"
                  d="M405 90L381 151 328 193 361 156 317 204 377 185 372 212 402 158 420 181 406 114 396 166Z"
                />
                <path fill="#ffc59c" d="M405 90L450 141 473 133 530 173 469 141 444 147Z" />
              </>
            ) : n === 1 ? (
              <g transform="translate(345 85)">
                <path fill="#704634" d="M0 113L76 24 156 113V156H0Z" />
                <path
                  fill="#253938"
                  d="M76 24H148L235 113H156ZM-14 111L76 12 171 111H151L76 33 7 111Z"
                />
                <path fill="#ffdc81" d="M45 103H72V147H45ZM80 103H107V147H80ZM69 65H84V85H69Z" />
                <path
                  stroke="#fff9dc"
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity=".6"
                  fill="none"
                  d="M149 36Q134 20 158 7T163 -22"
                />
              </g>
            ) : (
              <g>
                {Array.from({ length: 10 }, (_, i) => (
                  <g
                    key={i}
                    transform={"translate(" + (263 + i * 37) + " " + (98 + ((i * 43) % 90)) + ")"}
                  >
                    <rect width="35" height="180" fill="#25234e" />
                    <path
                      stroke="#ffda8a"
                      strokeDasharray="6 9"
                      strokeWidth="7"
                      d="M9 8V107M24 28V97"
                    />
                  </g>
                ))}
                <path
                  fill="#f8c387"
                  d="M351 167Q395 150 442 183Q490 150 536 167V225Q484 211 442 235Q395 211 351 225Z"
                />
                <path
                  fill="#fff5dc"
                  d="M358 157Q400 141 442 182V227Q402 202 358 217ZM526 157Q484 141 445 182V227Q484 202 526 217Z"
                />
              </g>
            )}
          </g>
          <g className="near">
            <path
              fill="var(--ridge)"
              d="M-10 174L81 204 138 201 228 225 344 234 519 204 615 160V410H-10Z"
            />
            {Array.from({ length: 55 }, (_, i) => {
              const x = i * 12,
                h = 9 + ((i * 17) % 25) + Math.pow(Math.abs(x - 300) / 300, 4) * 64
              return (
                <path
                  key={i}
                  transform={
                    "translate(" +
                    x +
                    " " +
                    (240 - Math.abs(x - 300) * 0.13) +
                    ") scale(" +
                    h / 50 +
                    ")"
                  }
                  fill="var(--ridge)"
                  d="M0 -49L-9 -23H-6L-14 -8H-9L-18 6H18L9 -8H14L6 -23H9Z"
                />
              )
            })}
            <path fill="#070e2538" d="M0 219Q292 328 600 215V400H0Z" />
          </g>
          {n === 0 && (
            <g className="plane" transform="translate(321 54) rotate(-22)">
              <path fill="none" stroke="white" strokeWidth="2" d="M-78 -16Q-55 0 -16 0" />
              <path
                fill="#fff"
                d="M-18 -8L-11 -8 -6 -3H1L-8 -22H-1L14 -3H25Q36 1 25 4H13L-1 21H-7L1 4H-13Z"
              />
            </g>
          )}
        </svg>
        <div className="money" key={amount}>
          <span>SAVINGS · 0{n + 1}</span>
          <strong>${amount.toLocaleString("en-US")}</strong>
          <small>of ${target.toLocaleString("en-US")}</small>
        </div>
        <div className="progress">
          <output aria-label={name + " funded"}>{percent}%</output>
          <div className="track">
            <i key={n} style={{ transform: "scaleX(" + percent / 100 + ")" }} />
          </div>
        </div>
        <div className="tabs">
          {goals.map(([label], i) => (
            <button type="button" key={label} aria-pressed={i === n} onClick={() => set(i)}>
              {label}
            </button>
          ))}
        </div>
      </section>
      <style>{`.fg-savingspots{width:100%;height:100%;container-type:size;position:relative;isolation:isolate;background:#101c38;display:grid;place-items:center;overflow:hidden;
 & section{--far:#c77f7a;--ridge:#162f4b;background:linear-gradient(155deg,#351e4c 2%,#dc675e 32%,#ffb767 52%);width:min(100cqw,156cqh);height:min(100cqh,75cqw);overflow:hidden;position:relative;color:white;font:600 min(3.7cqw,5.77cqh)/1.2 var(--fg-sans,system-ui,sans-serif)}
 & section[data-scene="1"]{--far:#708979;--ridge:#0b3939;background:linear-gradient(150deg,#062c38,#55a399 35%,#ffdb99 55%)}
 & section[data-scene="2"]{--far:#826898;--ridge:#181739;background:linear-gradient(136deg,#16183b,#454477 53%,#ed947e)}
 & svg{position:absolute;inset:0;width:100%;height:100%}
 & section:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#1e122a66,transparent 58%)}
 & .money,& .tabs,& .progress{z-index:1}
 & .money{position:absolute;top:10%;left:6%;text-shadow:0 1px 6px #38182d55;animation:potRise .4s ease-out}
 & .money span{font:700 .84em monospace;letter-spacing:.12em}
 & strong{display:block;font:600 3.25em/1.14 var(--fg-serif,Georgia,serif);letter-spacing:-.06em}
 & small{font-size:1em}
 & .progress{position:absolute;left:6%;right:6%;bottom:32%;display:flex;align-items:center;gap:.9em}
 & output{font-weight:800;font-size:1.37em;letter-spacing:-.04em}
 & .track{flex:1;height:.42em;border-radius:2em;background:#ffffff42}
 & i{display:block;height:100%;background:var(--fg-accent,#ffe4a8);transform-origin:left;border-radius:2em;box-shadow:0 0 1em #ffd97570;transition:transform .64s cubic-bezier(.21,.78,.18,1)}
 & .tabs{position:absolute;bottom:7%;left:6%;right:6%;display:flex;border-radius:3em;padding:.3em;background:linear-gradient(#ffffff26,#ffffff10);box-shadow:inset 0 1px 1px #ffffff80,inset 0 -1px 1px #ffffff38,0 .35em .8em #06102544}
 & button{flex:1;cursor:pointer;border:0;border-radius:3em;background:transparent;color:white;font:inherit;min-height:2.62em;transition:background .2s,transform .2s}
 & button:hover{background:#ffffff22}
 & button[aria-pressed=true]{color:#121e36;background:#fffcf1;box-shadow:0 .2em .5em #10153155}
 & button:active{transform:scale(.94)}
 & button:focus-visible{outline:2px solid #ffad46;outline-offset:1px}
 & .sky{animation:potRise .56s ease-out}
 & .far{animation:potRise .42s ease-out}
 & .near{animation:potRise .28s ease-out}
 & .plane{animation:potFly 1s ease-out}
}
@keyframes potRise{from{translate:0 13%;opacity:.35}}
@keyframes potFly{from{translate:-24% 8%;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-savingspots *{animation:none!important;transition:none!important}}`}</style>
    </div>
  )
}
