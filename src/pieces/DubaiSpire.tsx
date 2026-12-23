import { useState } from "react"
export default function DubaiSpire({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-dubaispire" data-night={night} data-rest={paused}>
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
          cx="149"
          cy="170"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#f37c84"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#523767" />
        <rect x="4" y="250" width="6" height="3" fill="#f37c84" />
        <rect x="17" y="213" width="18" height="125" fill="#523767" />
        <rect x="21" y="223" width="6" height="3" fill="#f37c84" />
        <rect x="34" y="186" width="18" height="125" fill="#523767" />
        <rect x="38" y="196" width="6" height="3" fill="#f37c84" />
        <rect x="51" y="216" width="18" height="125" fill="#523767" />
        <rect x="55" y="226" width="6" height="3" fill="#f37c84" />
        <rect x="68" y="189" width="18" height="125" fill="#523767" />
        <rect x="72" y="199" width="6" height="3" fill="#f37c84" />
        <rect x="85" y="219" width="18" height="125" fill="#523767" />
        <rect x="89" y="229" width="6" height="3" fill="#f37c84" />
        <rect x="102" y="192" width="18" height="125" fill="#523767" />
        <rect x="106" y="202" width="6" height="3" fill="#f37c84" />
        <rect x="119" y="222" width="18" height="125" fill="#523767" />
        <rect x="123" y="232" width="6" height="3" fill="#f37c84" />
        <rect x="136" y="195" width="18" height="125" fill="#523767" />
        <rect x="140" y="205" width="6" height="3" fill="#f37c84" />
        <rect x="153" y="225" width="18" height="125" fill="#523767" />
        <rect x="157" y="235" width="6" height="3" fill="#f37c84" />
        <rect x="170" y="198" width="18" height="125" fill="#523767" />
        <rect x="174" y="208" width="6" height="3" fill="#f37c84" />
        <rect x="187" y="228" width="18" height="125" fill="#523767" />
        <rect x="191" y="238" width="6" height="3" fill="#f37c84" />
        <rect x="204" y="201" width="18" height="125" fill="#523767" />
        <rect x="208" y="211" width="6" height="3" fill="#f37c84" />
        <rect x="221" y="231" width="18" height="125" fill="#523767" />
        <rect x="225" y="241" width="6" height="3" fill="#f37c84" />
        <rect x="238" y="204" width="18" height="125" fill="#523767" />
        <rect x="242" y="214" width="6" height="3" fill="#f37c84" />
        <rect x="255" y="234" width="18" height="125" fill="#523767" />
        <rect x="259" y="244" width="6" height="3" fill="#f37c84" />
        <rect x="272" y="207" width="18" height="125" fill="#523767" />
        <rect x="276" y="217" width="6" height="3" fill="#f37c84" />
        <rect x="289" y="237" width="18" height="125" fill="#523767" />
        <rect x="293" y="247" width="6" height="3" fill="#f37c84" />
        <rect x="306" y="210" width="18" height="125" fill="#523767" />
        <rect x="310" y="220" width="6" height="3" fill="#f37c84" />
        <rect x="323" y="240" width="18" height="125" fill="#523767" />
        <rect x="327" y="250" width="6" height="3" fill="#f37c84" />
        <rect x="340" y="213" width="18" height="125" fill="#523767" />
        <rect x="344" y="223" width="6" height="3" fill="#f37c84" />
        <rect x="357" y="186" width="18" height="125" fill="#523767" />
        <rect x="361" y="196" width="6" height="3" fill="#f37c84" />
        <rect x="374" y="216" width="18" height="125" fill="#523767" />
        <rect x="378" y="226" width="6" height="3" fill="#f37c84" />
        <rect x="391" y="189" width="18" height="125" fill="#523767" />
        <rect x="395" y="199" width="6" height="3" fill="#f37c84" />
        <rect x="408" y="219" width="18" height="125" fill="#523767" />
        <rect x="412" y="229" width="6" height="3" fill="#f37c84" />
        <rect x="425" y="192" width="18" height="125" fill="#523767" />
        <rect x="429" y="202" width="6" height="3" fill="#f37c84" />
        <rect x="442" y="222" width="18" height="125" fill="#523767" />
        <rect x="446" y="232" width="6" height="3" fill="#f37c84" />
        <rect x="459" y="195" width="18" height="125" fill="#523767" />
        <rect x="463" y="205" width="6" height="3" fill="#f37c84" />
        <rect x="476" y="225" width="18" height="125" fill="#523767" />
        <rect x="480" y="235" width="6" height="3" fill="#f37c84" />
        <rect x="493" y="198" width="18" height="125" fill="#523767" />
        <rect x="497" y="208" width="6" height="3" fill="#f37c84" />
        <rect x="510" y="228" width="18" height="125" fill="#523767" />
        <rect x="514" y="238" width="6" height="3" fill="#f37c84" />
        <rect x="527" y="201" width="18" height="125" fill="#523767" />
        <rect x="531" y="211" width="6" height="3" fill="#f37c84" />
        <rect x="544" y="231" width="18" height="125" fill="#523767" />
        <rect x="548" y="241" width="6" height="3" fill="#f37c84" />
        <rect x="561" y="204" width="18" height="125" fill="#523767" />
        <rect x="565" y="214" width="6" height="3" fill="#f37c84" />
        <rect x="578" y="234" width="18" height="125" fill="#523767" />
        <rect x="582" y="244" width="6" height="3" fill="#f37c84" />
        <rect x="595" y="207" width="18" height="125" fill="#523767" />
        <rect x="599" y="217" width="6" height="3" fill="#f37c84" />
        <rect x="612" y="237" width="18" height="125" fill="#523767" />
        <rect x="616" y="247" width="6" height="3" fill="#f37c84" />
        <rect x="37" y="180" width="27" height="167" fill="#181535" />
        <rect x="106" y="227" width="27" height="167" fill="#181535" />
        <rect x="175" y="202" width="27" height="167" fill="#181535" />
        <rect x="244" y="249" width="27" height="167" fill="#181535" />
        <rect x="313" y="224" width="27" height="167" fill="#181535" />
        <rect x="382" y="199" width="27" height="167" fill="#181535" />
        <rect x="451" y="246" width="27" height="167" fill="#181535" />
        <rect x="520" y="221" width="27" height="167" fill="#181535" />
        <rect x="589" y="196" width="27" height="167" fill="#181535" />
        <rect x="250" y="254" width="101" height="89" fill="#181535" />
        <rect x="257" y="227" width="89" height="89" fill="#181535" />
        <rect x="264" y="200" width="77" height="89" fill="#181535" />
        <rect x="271" y="173" width="65" height="89" fill="#181535" />
        <rect x="278" y="146" width="53" height="89" fill="#181535" />
        <rect x="285" y="119" width="41" height="89" fill="#181535" />
        <rect x="292" y="92" width="29" height="89" fill="#181535" />
        <rect x="299" y="65" width="17" height="89" fill="#181535" />
        <rect x="304" y="12" width="3" height="104" fill="#181535" />
        <rect x="263" y="278" width="61" height="2" fill="#ffb96d" />
        <rect x="263" y="270" width="59" height="2" fill="#ffb96d" />
        <rect x="263" y="262" width="57" height="2" fill="#ffb96d" />
        <rect x="263" y="254" width="55" height="2" fill="#ffb96d" />
        <rect x="270" y="246" width="53" height="2" fill="#ffb96d" />
        <rect x="270" y="238" width="51" height="2" fill="#ffb96d" />
        <rect x="270" y="230" width="49" height="2" fill="#ffb96d" />
        <rect x="270" y="222" width="47" height="2" fill="#ffb96d" />
        <rect x="277" y="214" width="45" height="2" fill="#ffb96d" />
        <rect x="277" y="206" width="43" height="2" fill="#ffb96d" />
        <rect x="277" y="198" width="41" height="2" fill="#ffb96d" />
        <rect x="277" y="190" width="39" height="2" fill="#ffb96d" />
        <rect x="284" y="182" width="37" height="2" fill="#ffb96d" />
        <rect x="284" y="174" width="35" height="2" fill="#ffb96d" />
        <rect x="284" y="166" width="33" height="2" fill="#ffb96d" />
        <rect x="284" y="158" width="31" height="2" fill="#ffb96d" />
        <rect x="291" y="150" width="29" height="2" fill="#ffb96d" />
        <rect x="291" y="142" width="27" height="2" fill="#ffb96d" />
        <rect x="291" y="134" width="25" height="2" fill="#ffb96d" />
        <rect x="291" y="126" width="23" height="2" fill="#ffb96d" />
        <rect x="298" y="118" width="21" height="2" fill="#ffb96d" />
        <rect x="298" y="110" width="19" height="2" fill="#ffb96d" />
        <rect x="298" y="102" width="17" height="2" fill="#ffb96d" />
        <rect x="298" y="94" width="15" height="2" fill="#ffb96d" />
        <rect x="305" y="86" width="13" height="2" fill="#ffb96d" />
        <rect x="0" y="307" width="600" height="93" fill="#523767" />
        <rect x="0" y="311" width="10" height="1.6" fill="#f37c84" />
        <rect x="83" y="328" width="17" height="1.6" fill="#181535" />
        <rect x="166" y="345" width="24" height="1.6" fill="#181535" />
        <rect x="249" y="362" width="31" height="1.6" fill="#181535" />
        <rect x="332" y="379" width="38" height="1.6" fill="#f37c84" />
        <rect x="415" y="396" width="45" height="1.6" fill="#181535" />
        <rect x="498" y="326" width="52" height="1.6" fill="#181535" />
        <rect x="581" y="343" width="59" height="1.6" fill="#181535" />
        <rect x="64" y="360" width="11" height="1.6" fill="#f37c84" />
        <rect x="147" y="377" width="18" height="1.6" fill="#181535" />
        <rect x="230" y="394" width="25" height="1.6" fill="#181535" />
        <rect x="313" y="324" width="32" height="1.6" fill="#181535" />
        <rect x="396" y="341" width="39" height="1.6" fill="#f37c84" />
        <rect x="479" y="358" width="46" height="1.6" fill="#181535" />
        <rect x="562" y="375" width="53" height="1.6" fill="#181535" />
        <rect x="45" y="392" width="60" height="1.6" fill="#181535" />
        <rect x="128" y="322" width="12" height="1.6" fill="#f37c84" />
        <rect x="211" y="339" width="19" height="1.6" fill="#181535" />
        <rect x="294" y="356" width="26" height="1.6" fill="#181535" />
        <rect x="377" y="373" width="33" height="1.6" fill="#181535" />
        <rect x="460" y="390" width="40" height="1.6" fill="#f37c84" />
        <rect x="543" y="320" width="47" height="1.6" fill="#181535" />
        <rect x="26" y="337" width="54" height="1.6" fill="#181535" />
        <rect x="109" y="354" width="61" height="1.6" fill="#181535" />
        <rect x="192" y="371" width="13" height="1.6" fill="#f37c84" />
        <rect x="275" y="388" width="20" height="1.6" fill="#181535" />
        <rect x="358" y="318" width="27" height="1.6" fill="#181535" />
        <rect x="441" y="335" width="34" height="1.6" fill="#181535" />
        <rect x="524" y="352" width="41" height="1.6" fill="#f37c84" />
        <rect x="7" y="369" width="48" height="1.6" fill="#181535" />
        <rect x="90" y="386" width="55" height="1.6" fill="#181535" />
        <g className="drift">
          <path fill="none" stroke="#f37c84" strokeWidth="2" d="M43 107l52 -21" />
          <circle cx="95" cy="86" r="3" fill="#f37c84" />
        </g>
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
.fg-dubaispire .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-dubaispire[data-night=true] .night{opacity:1}
.fg-dubaispire .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-dubaispire[data-night=true] .disc{translate:0 -15px}
.fg-dubaispire .drift{transform-origin:center;transform-box:fill-box;animation:DubaiSpireDrift 6s ease-in-out infinite alternate}
.fg-dubaispire[data-rest=true] .drift{animation-play-state:paused}
.fg-dubaispire button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-dubaispire button:hover{background:#101325dd}
.fg-dubaispire button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-dubaispire footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-dubaispire b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-dubaispire span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes DubaiSpireDrift{to{transform:translate(165px,-66px)}}
@media(prefers-reduced-motion:reduce){.fg-dubaispire *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
