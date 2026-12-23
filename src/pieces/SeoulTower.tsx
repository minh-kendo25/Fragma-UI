import { useState } from "react"
export default function SeoulTower({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-seoultower" data-night={night} data-rest={paused}>
      <div className="night" />
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        {night && (
          <g>
            {Array.from({ length: 36 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 317) % 600}
                cy={5 + ((i * i * 71) % 185)}
                r={1 + (i % 3) * 0.45}
                fill="white"
              />
            ))}
          </g>
        )}
        <circle
          className="disc"
          cx="157"
          cy="117"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#f99bb9"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#77588c" />
        <rect x="4" y="250" width="6" height="3" fill="#f99bb9" />
        <rect x="17" y="213" width="18" height="125" fill="#77588c" />
        <rect x="21" y="223" width="6" height="3" fill="#f99bb9" />
        <rect x="34" y="186" width="18" height="125" fill="#77588c" />
        <rect x="38" y="196" width="6" height="3" fill="#f99bb9" />
        <rect x="51" y="216" width="18" height="125" fill="#77588c" />
        <rect x="55" y="226" width="6" height="3" fill="#f99bb9" />
        <rect x="68" y="189" width="18" height="125" fill="#77588c" />
        <rect x="72" y="199" width="6" height="3" fill="#f99bb9" />
        <rect x="85" y="219" width="18" height="125" fill="#77588c" />
        <rect x="89" y="229" width="6" height="3" fill="#f99bb9" />
        <rect x="102" y="192" width="18" height="125" fill="#77588c" />
        <rect x="106" y="202" width="6" height="3" fill="#f99bb9" />
        <rect x="119" y="222" width="18" height="125" fill="#77588c" />
        <rect x="123" y="232" width="6" height="3" fill="#f99bb9" />
        <rect x="136" y="195" width="18" height="125" fill="#77588c" />
        <rect x="140" y="205" width="6" height="3" fill="#f99bb9" />
        <rect x="153" y="225" width="18" height="125" fill="#77588c" />
        <rect x="157" y="235" width="6" height="3" fill="#f99bb9" />
        <rect x="170" y="198" width="18" height="125" fill="#77588c" />
        <rect x="174" y="208" width="6" height="3" fill="#f99bb9" />
        <rect x="187" y="228" width="18" height="125" fill="#77588c" />
        <rect x="191" y="238" width="6" height="3" fill="#f99bb9" />
        <rect x="204" y="201" width="18" height="125" fill="#77588c" />
        <rect x="208" y="211" width="6" height="3" fill="#f99bb9" />
        <rect x="221" y="231" width="18" height="125" fill="#77588c" />
        <rect x="225" y="241" width="6" height="3" fill="#f99bb9" />
        <rect x="238" y="204" width="18" height="125" fill="#77588c" />
        <rect x="242" y="214" width="6" height="3" fill="#f99bb9" />
        <rect x="255" y="234" width="18" height="125" fill="#77588c" />
        <rect x="259" y="244" width="6" height="3" fill="#f99bb9" />
        <rect x="272" y="207" width="18" height="125" fill="#77588c" />
        <rect x="276" y="217" width="6" height="3" fill="#f99bb9" />
        <rect x="289" y="237" width="18" height="125" fill="#77588c" />
        <rect x="293" y="247" width="6" height="3" fill="#f99bb9" />
        <rect x="306" y="210" width="18" height="125" fill="#77588c" />
        <rect x="310" y="220" width="6" height="3" fill="#f99bb9" />
        <rect x="323" y="240" width="18" height="125" fill="#77588c" />
        <rect x="327" y="250" width="6" height="3" fill="#f99bb9" />
        <rect x="340" y="213" width="18" height="125" fill="#77588c" />
        <rect x="344" y="223" width="6" height="3" fill="#f99bb9" />
        <rect x="357" y="186" width="18" height="125" fill="#77588c" />
        <rect x="361" y="196" width="6" height="3" fill="#f99bb9" />
        <rect x="374" y="216" width="18" height="125" fill="#77588c" />
        <rect x="378" y="226" width="6" height="3" fill="#f99bb9" />
        <rect x="391" y="189" width="18" height="125" fill="#77588c" />
        <rect x="395" y="199" width="6" height="3" fill="#f99bb9" />
        <rect x="408" y="219" width="18" height="125" fill="#77588c" />
        <rect x="412" y="229" width="6" height="3" fill="#f99bb9" />
        <rect x="425" y="192" width="18" height="125" fill="#77588c" />
        <rect x="429" y="202" width="6" height="3" fill="#f99bb9" />
        <rect x="442" y="222" width="18" height="125" fill="#77588c" />
        <rect x="446" y="232" width="6" height="3" fill="#f99bb9" />
        <rect x="459" y="195" width="18" height="125" fill="#77588c" />
        <rect x="463" y="205" width="6" height="3" fill="#f99bb9" />
        <rect x="476" y="225" width="18" height="125" fill="#77588c" />
        <rect x="480" y="235" width="6" height="3" fill="#f99bb9" />
        <rect x="493" y="198" width="18" height="125" fill="#77588c" />
        <rect x="497" y="208" width="6" height="3" fill="#f99bb9" />
        <rect x="510" y="228" width="18" height="125" fill="#77588c" />
        <rect x="514" y="238" width="6" height="3" fill="#f99bb9" />
        <rect x="527" y="201" width="18" height="125" fill="#77588c" />
        <rect x="531" y="211" width="6" height="3" fill="#f99bb9" />
        <rect x="544" y="231" width="18" height="125" fill="#77588c" />
        <rect x="548" y="241" width="6" height="3" fill="#f99bb9" />
        <rect x="561" y="204" width="18" height="125" fill="#77588c" />
        <rect x="565" y="214" width="6" height="3" fill="#f99bb9" />
        <rect x="578" y="234" width="18" height="125" fill="#77588c" />
        <rect x="582" y="244" width="6" height="3" fill="#f99bb9" />
        <rect x="595" y="207" width="18" height="125" fill="#77588c" />
        <rect x="599" y="217" width="6" height="3" fill="#f99bb9" />
        <rect x="612" y="237" width="18" height="125" fill="#77588c" />
        <rect x="616" y="247" width="6" height="3" fill="#f99bb9" />
        <path fill="#1f2045" d="M0 332Q170 276 347 185L600 282V400H0" />
        <rect x="339" y="110" width="14" height="112" fill="#1f2045" />
        <rect x="319" y="91" width="54" height="25" fill="#1f2045" />
        <rect x="313" y="106" width="66" height="5" fill="#ffe59b" />
        <rect x="344" y="24" width="4" height="80" fill="#1f2045" />
        <rect x="338" y="67" width="16" height="6" fill="#1f2045" />
        <g className="drift">
          <circle cx="346" cy="24" r="7" fill="#ffe59b" />
          <circle cx="55" cy="61" r="2" fill="#f99bb9" />
          <circle cx="92" cy="98" r="2" fill="#f99bb9" />
          <circle cx="129" cy="135" r="2" fill="#f99bb9" />
          <circle cx="166" cy="61" r="2" fill="#f99bb9" />
          <circle cx="203" cy="98" r="2" fill="#f99bb9" />
          <circle cx="240" cy="135" r="2" fill="#f99bb9" />
          <circle cx="277" cy="61" r="2" fill="#f99bb9" />
          <circle cx="314" cy="98" r="2" fill="#f99bb9" />
          <circle cx="351" cy="135" r="2" fill="#f99bb9" />
          <circle cx="388" cy="61" r="2" fill="#f99bb9" />
          <circle cx="425" cy="98" r="2" fill="#f99bb9" />
          <circle cx="462" cy="135" r="2" fill="#f99bb9" />
          <circle cx="499" cy="61" r="2" fill="#f99bb9" />
          <circle cx="536" cy="98" r="2" fill="#f99bb9" />
        </g>
        <path fill="#1f2045" d="M0 400l16 -35 18 100Z" />
        <path fill="#1f2045" d="M25 400l16 -56 18 100Z" />
        <path fill="#1f2045" d="M50 400l16 -77 18 100Z" />
        <path fill="#1f2045" d="M75 400l16 -98 18 100Z" />
        <path fill="#1f2045" d="M100 400l16 -54 18 100Z" />
        <path fill="#1f2045" d="M125 400l16 -75 18 100Z" />
        <path fill="#1f2045" d="M150 400l16 -96 18 100Z" />
        <path fill="#1f2045" d="M175 400l16 -52 18 100Z" />
        <path fill="#1f2045" d="M200 400l16 -73 18 100Z" />
        <path fill="#1f2045" d="M225 400l16 -94 18 100Z" />
        <path fill="#1f2045" d="M250 400l16 -50 18 100Z" />
        <path fill="#1f2045" d="M275 400l16 -71 18 100Z" />
        <path fill="#1f2045" d="M300 400l16 -92 18 100Z" />
        <path fill="#1f2045" d="M325 400l16 -48 18 100Z" />
        <path fill="#1f2045" d="M350 400l16 -69 18 100Z" />
        <path fill="#1f2045" d="M375 400l16 -90 18 100Z" />
        <path fill="#1f2045" d="M400 400l16 -46 18 100Z" />
        <path fill="#1f2045" d="M425 400l16 -67 18 100Z" />
        <path fill="#1f2045" d="M450 400l16 -88 18 100Z" />
        <path fill="#1f2045" d="M475 400l16 -44 18 100Z" />
        <path fill="#1f2045" d="M500 400l16 -65 18 100Z" />
        <path fill="#1f2045" d="M525 400l16 -86 18 100Z" />
        <path fill="#1f2045" d="M550 400l16 -42 18 100Z" />
        <path fill="#1f2045" d="M575 400l16 -63 18 100Z" />
        <path fill="#1f2045" d="M600 400l16 -84 18 100Z" />
        <path fill="#1f2045" d="M625 400l16 -40 18 100Z" />
      </svg>
      <footer>
        <b>Seoul Tower</b>
        <span>South Korea</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Seoul Tower"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-seoultower{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#464897,#f99bb9 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-seoultower svg,.fg-seoultower .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-seoultower .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-seoultower[data-night=true] .night{opacity:1}
.fg-seoultower .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-seoultower[data-night=true] .disc{translate:0 -15px}
.fg-seoultower .drift{transform-origin:center;transform-box:fill-box;animation:SeoulTowerDrift 8s ease-in-out infinite alternate}
.fg-seoultower[data-rest=true] .drift{animation-play-state:paused}
.fg-seoultower button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-seoultower button:hover{background:#101325dd}
.fg-seoultower button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-seoultower footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-seoultower b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-seoultower span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes SeoulTowerDrift{to{transform:scale(.94)}}
@media(prefers-reduced-motion:reduce){.fg-seoultower *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
