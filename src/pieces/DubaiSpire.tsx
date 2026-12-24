import { useState } from "react"
export default function DubaiSpire({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-dubaispire" data-night={night} data-rest={paused}>
      <div className="night" />
      <svg aria-hidden="true" viewBox="-500 0 1600 400" preserveAspectRatio="none">
        {night &&
          Array.from({ length: 88 }, (_, i) => (
            <circle
              key={i}
              cx={-500 + ((i * 317) % 1600)}
              cy={5 + ((i * i * 71) % 185)}
              r={0.6 + (i % 3) * 0.42}
              fill="white"
              opacity=".78"
            />
          ))}
        <g className="disc">
          <circle cx="200" cy="169" r={night ? 35 : 79} fill={night ? "#ffeed6" : "#ffb579"} />
          {!night && (
            <path
              fill="#f37c84"
              d="M121 174H279L278 178H122ZM125 194H275L273 201H128ZM134 213H266L259 222H141Z"
            />
          )}
        </g>
        <path
          fill={night ? "#2b2a56" : "#884568"}
          d="M-500 241H17V205H43V234H62V190H84V216H93V180H110V211H119V194H137V244H155V222H181V206H201V229H217V178H226V166H232V178H239V239H370V201H402V233H415V185H430V220H462V178H484V218H510V193H524V215H549V191H558V160H563V191H577V223H1100V292H-500Z"
        />
        <g fill="#352353">
          <path d="M-500 260H26V184L50 164V260H73V228H96V260H115V242H145V166L159 142L173 166V266H194V243H216V264H239V214L251 199L262 214V267H377V220H396V262H430V163Q436 156 454 130V260H480V236H520V182H539V261H566V234H590V264H1100V293H-500Z" />
          <path
            fill="#ef968b"
            d="M146 166L159 142L155 166V255H146ZM431 164L452 135L439 173V258H431ZM27 185L49 166L33 188V256H27Z"
          />
          <path
            stroke="#ffc191"
            strokeWidth="3"
            strokeDasharray="2 5"
            d="M165 173V247M246 221V257M252 221V257M445 173V244M527 192V242M533 192V242M41 191V260M203 250V261"
          />
        </g>
        {/* Staggered setbacks and a continuous core down to the waterfront. */}
        <path
          fill="#191637"
          d="M263 288V259H269V207H277V171H284V122H292V95H298V67H304L306 13L308 68V81H313V111H320V141H326V187H334V225H340V257H351V288Z"
        />
        <path
          fill="#845180"
          d="M269 207L276 204V257H269ZM277 171L284 168V258H277ZM284 122L292 119V258H284ZM292 95L298 92V258H292ZM298 67L304 65V258H298Z"
        />
        <path
          fill="#ffbe83"
          d="M305 19L306 15V66H305ZM298 67H301V249H298ZM291 95H293V251H291ZM283 122H285V260H283ZM276 171H278V260H276ZM268 207H270V260H268Z"
        />
        {[81, 111, 141, 187, 225].map((top, i) => (
          <path
            key={top}
            d={`M${309 + i * 7} ${top}V266`}
            stroke={night ? "#ffe2ae" : "#d77980"}
            strokeWidth="4"
            strokeDasharray="1.5 4"
          />
        ))}
        <path
          fill="#191637"
          d="M-500 279H15V263H55V243H83V278H112V253H127V278H174V262H221V278H249V260H287V248H322V267H356V253H369V262H410V276H454V252L478 229V277H493V265H548V280H1100V301H-500Z"
        />
        <path
          d="M-100 287H740M2 291H604"
          stroke="#ffd69c"
          strokeDasharray="4 5 2 11"
          strokeWidth="2"
        />
        <path fill={night ? "#171935" : "#453062"} d="M-500 298H1100V400H-500Z" />
        <path
          fill="#17132d"
          opacity=".6"
          d="M92 298H195L171 304H186L153 352L133 316H118L147 308ZM232 298H374L335 310L347 319L320 325L311 379L282 343L288 313ZM403 298H489L446 344L423 319L437 313Z"
        />
        <path
          fill="none"
          stroke="#ffc798"
          strokeWidth="3"
          opacity=".65"
          d="M267 311h69m-53 9h47m-61 9h58m-38 10h21m-30 7h35"
        />
        <g className="drift" fill="none" stroke="#ffbf8e" strokeWidth="2" strokeLinecap="round">
          <path d="M121 302H234M176 307H212M149 314H193M274 303H327M292 309H313M283 314H302M298 322H316M292 330H309M300 339H305M424 302H461M429 308H445M438 317H449M65 323H95M502 311H551" />
        </g>
        <path
          stroke="#f58592"
          opacity=".65"
          d="M39 312H136M184 324H232M321 306H433M450 322H517M353 330H398M106 334H182M11 306H46"
        />
        <path fill="#ffe3b7" d="M305 58L306 48L307 58L316 59L307 60L306 70L305 60L296 59Z" />
      </svg>
      <footer>
        <b>Dubai Spire</b>
        <span>United Arab Emirates</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Dubai Spire"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-dubaispire{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#302060,#f37c84 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-dubaispire svg,.fg-dubaispire .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-dubaispire svg{left:50%;width:max(100%,400cqh);transform:translateX(-50%)}
.fg-dubaispire .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-dubaispire[data-night=true] .night{opacity:1}
.fg-dubaispire .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-dubaispire[data-night=true] .disc{translate:0 -15px}
.fg-dubaispire .drift{transform-origin:center;transform-box:fill-box;animation:DubaiSpireDrift calc(2.6s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-dubaispire[data-rest=true] .drift{animation-play-state:paused}
.fg-dubaispire button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-dubaispire button:hover{background:#101325dd}
.fg-dubaispire button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-dubaispire footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);display:flex;flex-wrap:wrap;align-items:baseline;gap:.3em 1em;font-size:min(3.15cqw,5cqh)}
.fg-dubaispire b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-dubaispire span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes DubaiSpireDrift{to{transform:scaleX(1.045) translateX(2px)}}
@media(prefers-reduced-motion:reduce){.fg-dubaispire *{transition:none!important;animation:none!important}}
.fg-dubaispire footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-dubaispire footer span{font-size:.75em}
.fg-dubaispire button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-dubaispire footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
