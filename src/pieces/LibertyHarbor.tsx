import { useState } from "react"
export default function LibertyHarbor({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-libertyharbor" data-night={night} data-rest={paused}>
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
          <circle cx="299" cy="147" r={night ? 66 : 102} fill={night ? "#fff8dc" : "#fff0bc"} />
          <circle cx="299" cy="147" r="110" fill="none" stroke="#fff5ce" opacity=".52" />
        </g>
        <path
          fill="#fff2ce"
          opacity={night ? 0.12 : 0.56}
          d="M-30 126H68Q89 101 119 124L182 127H-30M397 165L449 162Q478 139 494 160L646 166Z"
        />
        <path
          fill={night ? "#393963" : "#bc7771"}
          d="M-500 244H10V223H32V199H42V190H58V233H71V206H101V223H126V212H141V230H157V183H177V232H190V222H203V202H220V239H369V215H403V197H422V229H436V209H460V178H478V218H494V205H522V234H542V194H553V182H566V219H1100V280H-500Z"
        />
        <path
          fill="#355766"
          d="M-500 249H15V229H47V244H58V219H84V254H102L107 166L112 143L116 166L124 251H136V233H146V214H171V261H188V241H230V254H365V244H396V227H412V251H440V212H451V202H458L461 167L464 202H472V212H484V244H504V228H537V255H553V216H577V248H1100V275H-500Z"
        />
        <path
          d="M111 170V224M456 218V235M466 218V243M153 218V228M513 232V246M563 223V250"
          stroke="#ffd19c"
          strokeDasharray="2 4"
          strokeWidth="4"
        />
        <path fill={night ? "#174059" : "#55818a"} d="M-500 266H1100V400H-500Z" />
        <path
          fill="none"
          stroke="#ffdbac"
          opacity=".72"
          strokeWidth="2"
          d="M-90 267H146M175 267H403M430 267H762M67 280H175M403 281H487M196 293H214M50 305H96M462 310H574M498 317H543M80 320H154M412 298H473"
        />
        <path fill="#163443" d="M428 294H485L475 300H438Z" />
        <path fill="#fff3cc" d="M456 290V249L434 290ZM459 291V261L477 291Z" />
        <g fill="#123747">
          <path d="M138 335L190 323L220 318V306H245L250 269H242V261H351V269H344L349 306H372V318L452 335Z" />
          <path fill="#427179" d="M249 270H313L316 306H246ZM228 311H310V318H228Z" />
          <path d="M255 276H307V281H255ZM257 286H263V302H257ZM269 286H275V302H269ZM281 286H287V302H281ZM293 286H299V302H293Z" />
          <path fill="#efb47e" d="M242 261H313V265H242Z" />
          {/* Seven rays, copper diadem and hair */}
          <path d="M282 110L242 104L281 104L252 82L287 99L272 66L294 95L299 55L303 96L326 66L310 101L346 83L316 106L356 105L314 113Q316 125 323 130L315 143H277L282 122Z" />
          <path fill="#71b4a4" d="M282 108Q298 94 315 108L314 113Q299 103 282 113Z" />
          <path
            stroke="#163e4a"
            strokeWidth="4"
            strokeDasharray="3 3"
            d="M285 109Q299 100 313 109"
          />
          <path d="M289 121L286 133L267 128L247 102L229 60L218 62L232 110L245 147L266 170L260 210L253 227L256 233L247 261H343L336 227L327 200L349 192L343 153L332 140L306 133L305 121Z" />
          <path fill="#8ec6ab" d="M286 114Q295 109 307 113L303 126L296 131L288 126Z" />
          <path fill="#356666" d="M296 112L294 121L298 121L297 125L303 124L307 113Z" />
          {/* Torch collar and raised hand */}
          <path d="M220 82L216 56L208 47H234L227 56L228 82ZM205 43H237V48H205Z" />
          <path
            fill="#91c8ad"
            d="M210 48H224L221 54H216ZM218 63L226 60L227 69L222 73L236 111L229 101Z"
          />
          <circle cx="223" cy="37" r="26" fill="#ffc865" opacity={night ? 0.26 : 0.1} />
          <circle cx="223" cy="37" r="15" fill="#fff4b4" opacity={night ? 0.27 : 0.11} />
          <g className="drift">
            <path
              fill="#ff803d"
              d="M213 43C201 32 218 27 223 10Q232 21 228 30L235 24Q239 35 228 43Z"
            />
            <path fill="#fff3a5" d="M217 43Q213 39 224 26Q221 35 227 35L224 43Z" />
          </g>
          {/* Drapery, tablet and fingers */}
          <path
            fill="#478782"
            d="M236 112L247 106L266 130L292 140L322 139L284 174L267 206L256 221L268 166L250 135ZM267 206L315 159L308 183L281 206L268 249L254 259ZM310 206L322 200L337 256L321 244Z"
          />
          <path
            fill="#94cdb4"
            d="M231 108L241 101L260 124L246 116L258 143L243 121ZM262 131L291 142L273 146L271 170ZM274 178L284 153L319 139ZM265 204L309 168L286 193ZM259 255L275 214L269 242ZM278 257L293 211L289 247ZM325 151L330 143L340 156Z"
          />
          <path
            fill="#102e40"
            stroke="#6ab0a3"
            strokeWidth="3"
            d="M313 165L342 150L356 184L325 200Z"
          />
          <path fill="#8dc7ae" d="M347 171L355 168L358 181L346 193L330 193L344 185Z" />
        </g>
      </svg>
      <footer>
        <b>Liberty Harbor</b>
        <span>United States</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Liberty Harbor"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-libertyharbor{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#ed986e,#faddae 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-libertyharbor svg,.fg-libertyharbor .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-libertyharbor svg{left:50%;width:max(100%,400cqh);transform:translateX(-50%)}
.fg-libertyharbor .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-libertyharbor[data-night=true] .night{opacity:1}
.fg-libertyharbor .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-libertyharbor[data-night=true] .disc{translate:0 -15px}
.fg-libertyharbor .drift{transform-origin:center bottom;transform-box:fill-box;animation:LibertyHarborDrift calc(1.15s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-libertyharbor[data-rest=true] .drift{animation-play-state:paused}
.fg-libertyharbor button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-libertyharbor button:hover{background:#101325dd}
.fg-libertyharbor button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-libertyharbor footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);display:flex;flex-wrap:wrap;align-items:baseline;gap:.3em 1em;font-size:min(3.15cqw,5cqh)}
.fg-libertyharbor b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-libertyharbor span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes LibertyHarborDrift{to{transform:scale(.9,1.13) skewX(-7deg)}}
@media(prefers-reduced-motion:reduce){.fg-libertyharbor *{transition:none!important;animation:none!important}}
.fg-libertyharbor footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-libertyharbor footer span{font-size:.75em}
.fg-libertyharbor button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-libertyharbor footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
